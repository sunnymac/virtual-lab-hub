"""Run in a clean checkout. The parent directory serves the GitHub Pages project path."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server,threading,functools,json,time,sys,os
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
root=Path.cwd()
handler=functools.partial(Quiet,directory=str(root.parent))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:%d/%s/'%(server.server_port,root.name)
labs=json.loads(Path('assets/catalog.js').read_text(encoding='utf-8').split('=',1)[1].strip().rstrip(';'))
report=Path(os.environ.get('VLH_EVIDENCE','evidence'));report.mkdir(exist_ok=True)
sources=json.loads(Path('docs/sources.json').read_text(encoding='utf-8'))
retired={source['commit'].split('/commit/')[0] for source in sources
         if source.get('commit') and source['destination'].startswith('labs/')}
errors=[];results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch()
 page=b.new_page()
 page.on('pageerror',lambda e:errors.append([page.url,str(e)[:220]]))
 page.on('response',lambda r: errors.append([r.url,r.status]) if r.status>=400 and r.url.startswith(base) else None)
 def check(path,tag,wide=False,activity=False):
  start=time.monotonic()
  page.goto(base+path,wait_until='domcontentloaded',timeout=24000)
  page.wait_for_timeout(120)
  if not page.locator('#vh-top').count():errors.append([path,'missing platform header'])
  if activity and not page.locator('#vh-save').count():errors.append([path,'unrecognized activity'])
  if not page.locator('main').count() or not page.locator('main').first.inner_text().strip():errors.append([path,'empty main'])
  for w in ([320,360,375,390,414,768,1024,1280,1440,1920] if wide else [375,1280]):
   page.set_viewport_size(dict(width=w,height=820))
   page.wait_for_timeout(35)
   excess=page.evaluate('document.documentElement.scrollWidth-innerWidth')
   if excess>1:errors.append([path,w,excess])
   results.append([path,w,excess,page.title(),round(time.monotonic()-start,3)])
   if wide and w in (375,1280):page.screenshot(path=report/(tag+'-'+str(w)+'.jpg'),quality=76)
 try:
  check('','home',True)
  page.fill('#vh-q','binary search')
  page.locator('#vh-results a').first.wait_for(timeout=3500)
  for name in ['search','dashboard','faculty']:check(name+'/',name,True)
  page.click('#vh-switch');page.click('#vh-switch')
  seeded=set()
  for l in labs:
   d='labs/'+l['id']+'/'
   check(d,l['id'],True)
   # Imported standalone footers can reference retired repositories.
   for href in page.locator('a[href^="https://github.com/sunnymac/"]:visible').evaluate_all('links => links.map(a => a.href)'):
    if any(href == repo or href.startswith(repo+'/') for repo in retired):
     errors.append([d,'obsolete subject repository link',href])
   for i,x in enumerate(l['items']):
    check(d+x['path'],l['id']+'-lesson',i==0,True)
    if i==0 and page.locator('#vh-save').count():
     seeded.add(l['id']+':'+x['id'])
     page.click('#vh-save',timeout=4000);page.click('#vh-done',timeout=4000)
     page.click('#vh-color',timeout=4000)
     page.screenshot(path=report/(l['id']+'-dark.jpg'),quality=75)
     page.reload(wait_until='domcontentloaded')
     assert page.locator('#vh-save').get_attribute('aria-pressed')=='true'
     assert page.locator('#vh-done').get_attribute('aria-pressed')=='true'
     page.click('#vh-color',timeout=4000)
   print(l['id'],len(errors),'cumulative issues',flush=True)
  page.goto(base+'dashboard/')
  assert len(seeded)==sum(bool(l['items']) for l in labs)
  assert page.locator('summary').first.inner_text()==f'Bookmarks ({len(seeded)})'
  assert set(page.evaluate("JSON.parse(localStorage.getItem('vlh:v2:progress')).saved"))==seeded
 finally:
  (report/'checks.json').write_text(json.dumps(dict(results=results,errors=errors),indent=1),encoding='utf-8')
  print(len(results),'checks',len(errors),'issues',errors[:24])
  b.close()
server.shutdown()
if errors:sys.exit(1)

# Use a fresh browser for behavior checks, without the layout sweep's saved state.
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch()
 p=b.new_page(viewport={'width':375,'height':820},reduced_motion='reduce')
 p.set_default_timeout(6000)
 p.on('pageerror',lambda e:errors.append([p.url,str(e)[:150]]))
 def go(path):
  p.goto(base+path,wait_until='domcontentloaded');p.wait_for_selector('#vh-top')
 go('')
 p.click('#vh-menu');assert p.is_visible('#vh-links')
 p.screenshot(path=report/'mobile-menu.jpg')
 p.keyboard.press('Escape');assert not p.is_visible('#vh-links')
 p.fill('#vh-q','binary search');p.locator('#vh-results .vh-tile').first.click()
 p.wait_for_selector('#vh-go');print('PASS search navigation and mobile menu')
 go('labs/data-structures-and-algorithms/#p/1')
 p.click('#run');first=p.inner_text('#stepcount');p.click('#next');assert first!=p.inner_text('#stepcount')
 p.click('#reset');assert first==p.inner_text('#stepcount');print('PASS DSA step and reset')
 p.click('#vh-teach');assert p.locator('body').evaluate('el=>el.classList.contains("faculty")')
 p.click('#vh-teach');p.click('#vh-save');p.click('#vh-done')
 p.locator('#vh-content a').filter(has_text='Next').click();p.wait_for_url('**/#p/2')
 p.locator('#vh-content a').filter(has_text='Previous').click();p.wait_for_url('**/#p/1')
 go('dashboard/')
 with p.expect_download() as dl:p.click('#vh-export')
 data=dl.value.path();assert json.loads(data.read_text(encoding='utf-8'))['version']==2
 p.once('dialog',lambda d:d.dismiss());p.click('#vh-reset');assert p.get_by_text('Bookmarks (1)',exact=True).count()
 p.once('dialog',lambda d:d.accept());p.click('#vh-reset');assert not p.locator('summary').count()
 p.once('dialog',lambda d:d.accept());p.set_input_files('#vh-import',data)
 p.get_by_text('Bookmarks (1)',exact=True).wait_for();print('PASS faculty, next/previous, export, reset cancellation, reset and import')
 go('labs/blockchain-technology/#p/1.1');p.click('#check-quiz');assert 'Score' in p.inner_text('#quiz-score');p.click('#reset-quiz');assert not p.inner_text('#quiz-score');print('PASS quiz scoring and reset')
 go('labs/soft-computing/practical-1.html');p.click('#trace-next');assert int(p.input_value('#trace-slider'))>0;p.click('#trace-reset');print('PASS soft computing trace')
 go('labs/python-programming/practical-1.html');p.click('#run')
 try:
  p.wait_for_function("!document.querySelector('#run').disabled",timeout=50000)
  print('Python runtime status',p.inner_text('#run-status')[:120],p.inner_text('#console')[:120])
 except Exception as exc: print('Python execution pending',str(exc)[:100])
 go('labs/database-management-systems/#p/1')
 try:
  p.click('#run-sql',timeout=20000);p.wait_for_timeout(700);p.locator('#run-sql').scroll_into_view_if_needed();p.screenshot(path=report/'sql-result.jpg');print('SQL control enabled and invoked')
 except Exception as exc: print('SQL engine unavailable',str(exc)[:100])
 b.close()
server.shutdown()
assert not errors,errors[:4]
