"""Regression checks for quiz sizing, answer visibility and feedback."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text().replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(root/'assets/style.css').read_text()+'</style>')
for f in ['data.js','sim.js','app.js']:
    html=html.replace(f'<script src="assets/{f}"></script>','<script>'+(root/'assets'/f).read_text()+'</script>')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=None if Path(p.chromium.executable_path).exists() else '/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page();page.set_content(html);page.add_style_tag(content="html{scroll-behavior:auto} header{position:static}")
    for width in [1366,390]:
        page.set_viewport_size({'width':width,'height':900})
        for dark in [False,True]:
            if page.locator('body').evaluate('(e)=>e.classList.contains("dark")')!=dark: page.locator('#theme').evaluate('(e)=>e.click()')
            for n in range(1,9):
                page.evaluate('(n)=>location.hash="p/"+n',n);page.wait_for_function('document.querySelectorAll(".quiz .question").length===4');page.wait_for_timeout(35)
                assert page.locator('.quiz .faculty-only:visible').count()==0
                assert page.evaluate("""()=>[...document.querySelectorAll('.quiz-option')].every(el=>{const a=el.querySelector('input').getBoundingClientRect(),t=el.querySelector('span').getBoundingClientRect(),r=el.getBoundingClientRect();return a.width>=16&&a.width<=20&&t.x-a.right>=8&&t.x-a.right<=16&&t.right<=r.right+1})"""),(n,width,dark)
                page.locator('#check-quiz').evaluate('(e)=>e.click()');assert 'Not answered.' in page.locator('#feedback0').inner_text()
                page.locator('input[name=q0]').first.evaluate('(e)=>e.click()');page.locator('#check-quiz').evaluate('(e)=>e.click()');assert ' / 4' in page.locator('#quiz-score').inner_text()
                page.locator('#mode').evaluate('(e)=>e.click()');assert page.locator('.quiz .faculty-only:visible').count()==4
                assert page.locator('#mode').inner_text()=='Faculty Mode: On'
                page.locator('#mode').evaluate('(e)=>e.click()');assert page.locator('.quiz .faculty-only:visible').count()==0
                if n==2 and width==1366 and not dark and os.environ.get('QUIZ_PREVIEW'):
                    page.evaluate('location.hash="p/1"');page.wait_for_timeout(80);page.evaluate('location.hash="p/2"');page.wait_for_timeout(80);page.mouse.move(0,0);page.locator('#quiz').screenshot(path=os.environ['QUIZ_PREVIEW'])
    print('PASS: 32 practical/viewport/theme combinations; radio sizing, alignment, submission and Faculty Mode visibility.')
    b.close()
