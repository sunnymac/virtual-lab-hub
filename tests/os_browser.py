"""Playwright checks of actual OS pages and editor at Pages and root paths. Optional --firefox."""
from pathlib import Path
import sys
import threading
import time
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path('scripts').resolve()))
from preview import Preview, ThreadingHTTPServer


class Quiet(Preview):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
threading.Thread(target=server.serve_forever, daemon=True).start()
root = 'http://127.0.0.1:%d/' % server.server_port
base = root+'virtual-lab-hub/'
subject = 'labs/operating-system/'
errors = []
with sync_playwright() as pw:
    browser = (pw.firefox if '--firefox' in sys.argv else pw.chromium).launch()
    p = browser.new_page(reduced_motion='reduce')
    p.set_default_timeout(6500)
    p.on('pageerror', lambda e: errors.append((p.url, str(e))))
    p.on('response', lambda r: errors.append((r.url, r.status)) if r.url.startswith(root) and r.status >= 400 else None)
    p.on('requestfailed', lambda r: errors.append((r.url,r.failure)) if r.url.startswith(root) else None)
    sample_requests = []
    p.on('request', lambda r: sample_requests.append(r.url.split('/')[-1])
         if r.url.startswith(base+subject+'samples/') else None)
    p.on('console', lambda m: errors.append((p.url, m.text[:180])) if m.type=='error' else None)
    p.add_init_script("window.addEventListener('unhandledrejection',e=>console.error(String(e.reason)))")
    p.goto(base)
    assert p.locator('#directory a[href$="/operating-system/"]').count()==1
    p.fill('#vh-q','SRTF')
    p.locator('#vh-results a[href*="operating-system/practical-8"]').first.click()
    p.wait_for_selector('#vh-save')
    # The shared toolbar can become interactive before a direct lesson finishes
    # importing its simulation and reading the starter. Check both before leaving.
    p.wait_for_selector('#frame h3')
    p.wait_for_function("document.querySelector('#source').value.includes('int main')")
    p.click('#vh-save')
    p.click('#vh-done')
    p.click('#vh-teach')
    assert p.locator('html.vh-big').count()
    p.click('#vh-teach')
    p.goto(base+'dashboard/')
    assert p.locator('a[href*="operating-system/practical-8"]').count()
    p.goto(base+subject)
    assert p.locator('#cards a').count()==15 and '1 of 15' in p.inner_text('main')
    p.fill('#filter','srtf')
    assert p.locator('#cards a').count()==1
    p.goto(root+subject)
    assert p.locator('#cards a').count()==15

    def wait_for_starter(name):
        source = (Path(subject)/'samples'/name).read_text(encoding='utf-8')
        p.wait_for_function("""([name,source]) =>
            document.querySelector('#filename').value === name &&
            document.querySelector('#source').value === source""", arg=[name,source])

    for i in range(1,16):
        sample_requests.clear()
        p.goto(base+subject+f'practical-{i}.html')
        assert p.evaluate("new Set([...document.querySelectorAll('[id]')].map(e=>e.id)).size===document.querySelectorAll('[id]').length"),i
        p.wait_for_selector('#experiment')
        assert p.locator('#guide .task').count()==2 and p.locator('#viva details').count()==5
        p.focus('#view-guide')
        p.keyboard.press('Enter')
        assert p.is_visible('#guide')
        # Match visible content with the selected lesson, including every disclosure.
        p.evaluate("""async i=>{
          const {lessons}=await import('./content.mjs')
          const lesson=lessons[i-1], guide=document.querySelector('#guide')
          for(const k of [0,1,2,5,6,7,14]){
            if(!guide.textContent.includes(lesson[k])) throw Error('Missing lesson block '+k)
          }
          for(const [j,task] of [...guide.querySelectorAll('.task')].entries()){
            const offset=8+3*j
            if(!task.innerText.includes(lesson[offset])) throw Error('Missing task')
            const parts=task.querySelectorAll('details')
            if(parts.length!==2) throw Error('Expected hint and solution')
            parts.forEach((part,k)=>{
              const summary=part.querySelector('summary')
              summary.click()
              if(!part.open||!part.innerText.includes(lesson[offset+k+1])) throw Error('Missing task help')
              summary.click()
            })
          }
        }""",i)
        p.click('#view-viva')
        p.locator('#viva summary').first.click()
        assert p.locator('#viva details[open]').count()==1
        p.evaluate("""async i=>{
          const {vivas}=await import('./content.mjs')
          document.querySelectorAll('#viva details').forEach((entry,j)=>{
            const [q,a]=vivas[i-1][j], summary=entry.querySelector('summary')
            if(!entry.open) summary.click()
            if(summary.textContent!==q||!entry.innerText.includes(a)) throw Error('Viva '+(j+1))
            summary.click()
          })
        }""",i)
        p.click('#view-quiz')
        # Select by the displayed answer, independently of option order and radio values.
        p.evaluate("""async i=>{
          const {questions}=await import('./content.mjs')
          const bank=questions[i-1]
          for(let j=0;j<10;j++){
            const [q,right]=bank[j]
            if(document.querySelector('#quiz legend').textContent!==q) throw Error('Question '+(j+1))
            const options=[...document.querySelectorAll('#quiz fieldset label')]
            if(options.length!==3) throw Error('Missing choices')
            options.find(option=>option.textContent===right).click()
            if(j<9) document.querySelector('#next-q').click()
          }
          document.querySelector('#submit').click()
          for(let j=0;j<10;j++){
            const feedback=document.querySelector('#feedback').innerText
            if(!feedback.includes('10/10 · Correct')||feedback.length<35||
               !feedback.includes(bank[j][1])||!feedback.includes(bank[j][4])) throw Error(feedback)
            document.querySelector('#next-q').click()
          }
        }""",i)
        p.click('#submit')
        p.check('#quiz input[value="2"]')
        p.click('#submit')
        assert '0/10 · Incorrect' in p.inner_text('#feedback')
        p.click('#reset-q')
        assert not p.inner_text('#feedback')
        if i<15:
            p.click('#view-workspace')
            p.wait_for_function("document.querySelector('#source').value.length>25")
            assert not p.evaluate("performance.getEntriesByType('resource').some(x=>x.name.includes('/runtime/'))")
            initial_source=p.input_value('#source')
            initial_name=p.input_value('#filename')
            p.fill('#source','edit')
            p.once('dialog',lambda d:d.accept())
            p.click('#starter')
            assert p.input_value('#source')==initial_source
        for dark in (False,True):
            if dark:p.evaluate("document.querySelector('#vh-color').click()")
            for width in (320,360,375,390,414,768,1024,1280,1440,1920):
                p.set_viewport_size(dict(width=width,height=820))
                excess=p.evaluate("""()=>{
                  const over=[]
                  for(const tab of document.querySelectorAll('.views button')){
                    tab.click()
                    if(document.documentElement.scrollWidth>innerWidth+1)over.push(tab.id)
                  }
                  document.querySelector('#view-experiment').click()
                  return over
                }""")
                assert not excess, (i,dark,width,excess)
        p.evaluate("document.querySelector('#vh-color').click()")
        p.set_viewport_size(dict(width=1280,height=800))
        if i==15:
            p.fill('#copies','0')
            assert 'Choose' in p.inner_text('#stack')
            p.fill('#copies','4')
            p.select_option('#arch',index=1)
            assert '4 guest' in p.inner_text('#stack')
            assert p.is_disabled('#d2')
            for j in [0,1,2,3,4,5,2,6,5,7,8,9]:
                p.click('#d'+str(j))
            assert 'No image' in p.inner_text('#dstate')
        else:
            if i==7:
                assert '2.67' in p.text_content('#guide')
                sjf=p.locator('#comparison tbody tr').filter(has_text='SJF')
                assert sjf.locator('td').all_text_contents()==['SJF','2.67','5.33','2.67']
                p.click('#add')
                assert p.locator('.job').count()==4
                p.locator('.job button').last.click()
                assert p.locator('.job').count()==3
                p.select_option('#speed',index=2)
                p.click('#play')
                p.wait_for_function("!document.querySelector('#position').textContent.startsWith('Step 1 ')")
                p.click('#pause')
                p.click('#reset')
            if i==11:
                assert 'Physical 43' in p.text_content('#translation')
                p.select_option('#preset',index=1)
                assert '10 faults' in p.text_content('#result')
                p.click('#reset')
            p.click('#step')
            assert 'Step 2' in p.inner_text('#position'),i
            p.click('#back')
            p.select_option('#speed',index=3)
            p.click('#play')
            p.click('#pause')
            p.click('#reset')
            assert 'Step 1' in p.inner_text('#position')
            if 7<=i<=14:
                expected={7:5,8:8,9:8,10:1,11:9,12:640,13:331,14:299}
                p.fill('#guess','-1')
                p.click('#check-guess')
                assert 'Try again' in p.inner_text('#evaluation')
                p.fill('#guess',str(expected[i]))
                p.click('#check-guess')
                assert 'Correct' in p.inner_text('#evaluation')
            selector='#exercise' if i<7 else '#policy'
            count=p.locator(selector+' option').count()
            assert count==[0,1,4,4,4,5,5,2,2,3,3,2,2,2,2][i]
            starters=[initial_name]
            if i<=6:
                examples=p.evaluate("async n=>(await import('./shell.mjs')).examples[n]",i)
                starters=[name+('.c' if i==6 else '.sh') for name in examples]
                assert len(starters)==count and initial_name==starters[0]
            for j in range(count):
                p.select_option(selector,index=j)
                assert p.inner_text('#frame') and not p.is_disabled('#code'),(i,j,p.inner_text('#position'))
                if i<=6:wait_for_starter(starters[j])
                if p.is_enabled('#step'):p.click('#step')
            p.click('#reset')
            before=p.inner_text('#result')+p.inner_text('#frame')
            if i==1:
                p.check('#bit02')
                assert '740' in p.inner_text('#mode')
                p.fill('#match','')
            elif i==6:
                p.select_option('#exercise',index=1)
                p.fill('#a','0')
            elif i==4:
                p.select_option('#exercise',index=2)
                p.fill('#ext','.txt')
            elif i==5:
                p.select_option('#exercise',index=2)
                p.fill('#amount','-1')
            else:
                target='#a' if i<4 else '#job02' if i<=9 else '#blocks' if i==10 else '#frames' if i==11 else '#head'
                p.fill(target,'')
            assert p.is_disabled('#play'),(i,p.inner_text('#position'))
            p.click('#reset')
            if i==1:p.fill('#match','sand')
            elif i in [2,3]:p.fill('#a','7')
            elif i==4:p.fill('#second',p.input_value('#content'))
            elif i==5:p.fill('#content','a')
            elif i==6:p.select_option('#sync',index=1)
            elif i<=9:p.fill('#job02','9')
            elif i==10:p.fill('#blocks','1 2')
            elif i==11:p.fill('#frames','4')
            else:p.fill('#head','3')
            assert before!=p.inner_text('#result')+p.inner_text('#frame'),i
            # The simulation updates before the editor. Verify reset before navigating away.
            wait_for_starter(initial_name)
            assert sample_requests==starters,(i,sample_requests,starters)
        print('PASS page',i,flush=True)

    def ready():
        p.wait_for_selector('#tree .file',timeout=100000)
        tree=p.inner_text('#tree')
        assert 'notes.txt' in tree and '/work' in p.inner_text('#cwd'), (p.inner_text('#cwd'),tree)
        print('PASS Linux start', p.url, flush=True)

    def terminal(s):
        try:
            p.wait_for_function("s=>document.querySelector('#terminal').innerText.includes(s)",arg=s,timeout=30000)
        except Exception:
            print(p.inner_text('#status'),p.inner_text('#terminal')[-500:])
            raise

    p.goto(root+subject+'practical-2.html#workspace')
    p.click('#boot')
    ready()
    p.fill('#source','echo "calculation=$((12 * 13))"')
    p.click('#run')
    terminal('calculation=156')
    p.click('#clear')
    p.fill('#source','echo "Enter a number"; read x; echo "user=$((x+3))"')
    p.fill('#stdin','')
    p.click('#run')
    terminal('Enter a number')
    p.keyboard.type('18')
    p.keyboard.press('Enter')
    terminal('user=21')
    p.fill('#source','echo "Going to sleep"; sleep 30')
    p.click('#run')
    terminal('Going to sleep')
    p.click('#interrupt')
    p.wait_for_function("document.querySelector('#terminal .xterm-rows').textContent.trim().endsWith('lab:~$')", timeout=8000)
    p.keyboard.type('echo $((123+456))')
    p.keyboard.press('Enter')
    terminal('579')
    p.set_input_files('#upload',dict(name='trial.txt',mimeType='text/plain',buffer=b'file data'))
    p.click('button[aria-label="Edit trial.txt"]',timeout=15000)
    p.wait_for_function("document.querySelector('#source').value==='file data'")
    p.once('dialog',lambda d:d.accept('updated.txt'))
    p.click('button[aria-label="Rename trial.txt"]')
    p.wait_for_selector('button[aria-label="Edit updated.txt"]')
    with p.expect_download() as dl:p.click('button[aria-label="Download updated.txt"]')
    assert dl.value.path().read_bytes()==b'file data'
    with p.expect_download(timeout=30000) as archive:p.click('#export')
    assert 'updated.txt' in archive.value.path().read_text(encoding='utf-8')
    p.once('dialog',lambda d:d.dismiss())
    p.click('button[aria-label="Delete updated.txt"]')
    assert p.locator('button[aria-label="Edit updated.txt"]').count()
    p.once('dialog',lambda d:d.accept())
    p.click('button[aria-label="Delete updated.txt"]')
    p.wait_for_selector('button[aria-label="Edit updated.txt"]',state='detached')
    p.once('dialog',lambda d:d.accept('testdir'))
    p.click('#mkdir')
    p.wait_for_selector('button[aria-label="Rename testdir"]')
    p.once('dialog',lambda d:d.accept())
    p.click('#restart')
    ready()
    assert 'testdir' not in p.inner_text('#tree')
    p.set_viewport_size(dict(width=375,height=800))
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    p.set_viewport_size(dict(width=1280,height=800))
    p.fill('#filename','edited.c')
    p.fill('#source','#include <stdio.h>\nint main(void){printf("native=%d\\n",9*31);return 0;}')
    p.click('#both')
    terminal('native=279')
    p.fill('#source','int main( {')
    p.click('#compile')
    terminal('error:')
    p.once('dialog',lambda d:d.accept())
    p.click('#stop')
    assert p.is_enabled('#boot') and not p.inner_text('#tree')

    # Compare an edited directory against a native guest script, including a hidden file.
    p.goto(base+subject+'practical-5.html')
    p.select_option('#exercise',index=3)
    p.uncheck('#include1')
    assert '2 files' in p.inner_text('#result')
    p.uncheck('#include0')
    p.uncheck('#include2')
    assert '0 files' in p.inner_text('#result')
    p.check('#include1')
    p.click('#view-workspace')
    p.click('#boot')
    ready()
    p.click('#view-experiment')
    p.once('dialog',lambda d:d.accept())
    p.click('#fixtures')
    p.wait_for_function("document.querySelector('#status').textContent.includes('Samples updated')",timeout=30000)
    assert 'samples/.green' in p.inner_text('#tree') and 'samples/a.txt' not in p.inner_text('#tree')
    p.click('#run')
    terminal('1 file')
    p.once('dialog',lambda d:d.accept())
    p.click('#stop')

    # Actual native process identifiers must reach the serial record view.
    p.goto(base+subject+'practical-6.html')
    p.select_option('#exercise',index=1)
    p.click('#view-workspace')
    p.click('#boot')
    ready()
    p.click('#both')
    p.wait_for_function("document.querySelectorAll('#observed tbody tr').length===3 && !document.querySelector('#observed').innerText.includes('Awaiting')",timeout=30000)
    observed=p.locator('#observed tbody tr').all_inner_texts()
    records=[line.split('\t') for line in observed]
    assert len({row[0] for row in records})==1 and len({row[1] for row in records})==3
    assert all('Collected · 0' in row[2] for row in records)
    p.once('dialog',lambda d:d.accept())
    p.click('#stop')
    browser.close()
server.shutdown()
assert not errors,errors[:8]
print('PASS editor, interruption, guest files, restart and compile errors')

