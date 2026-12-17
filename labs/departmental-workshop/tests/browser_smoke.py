"""Optional Playwright test of the UI; does not pretend to run Pyodide."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text().replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(root/'assets/style.css').read_text()+'</style>')
for f in ['data.js','sim.js','app.js']:
    html=html.replace(f'<script src="assets/{f}"></script>','<script>'+(root/'assets'/f).read_text()+'</script>')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=None if Path(p.chromium.executable_path).exists() else '/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1400,'height':1000});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html);page.wait_for_selector('h1');routes=['home','practicals','playground','resources']+[f'p/{n}' for n in range(1,9)]+[f's/{n}' for n in range(1,9)]
    for route in routes:
        page.evaluate('(r)=>location.hash=r',route);page.wait_for_timeout(80);assert page.locator('h1').count()==1,route
        if route.startswith(('p/','s/')):
            assert page.locator('#trace-view > h3').count()==1,route
            page.locator('#next-step').evaluate('(e)=>e.click()');assert page.locator('#step-counter').inner_text().startswith('2 /'),route
            page.locator('#prev-step').evaluate('(e)=>e.click()');assert page.locator('#step-counter').inner_text().startswith('1 /'),route
        if route.startswith('p/'):
            page.locator('#preview-code').evaluate('(e)=>e.click()');assert 'Verified sample output' in page.locator('#python-state').inner_text()
            page.locator('input[name=q0]').first.evaluate('(e)=>e.checked=true');page.locator('#check-quiz').evaluate('(e)=>e.click()');assert '/ 4' in page.locator('#quiz-score').inner_text()
            page.locator('#example-select').select_option('1');page.locator('#preview-code').evaluate('(e)=>e.click()');assert page.locator('#output').inner_text()
    page.evaluate('location.hash="p/3"');page.wait_for_timeout(100);page.locator('[data-action=add]').evaluate('(e)=>e.click()');page.locator('[data-action=search]').evaluate('(e)=>e.click()');page.locator('#next-step').evaluate('(e)=>e.click()');assert 'Compare' in page.locator('#trace-view > h3').inner_text()
    page.evaluate('location.hash="p/5"');page.wait_for_timeout(100);page.locator('[data-action=add]').evaluate('(e)=>e.click()');page.locator('[data-action=show]').evaluate('(e)=>e.click()');assert 'Python Basics' in page.locator('#trace-view').inner_text()
    page.evaluate('location.hash="p/1"');page.wait_for_timeout(100);page.locator('#mode').evaluate('(e)=>e.click()');assert page.locator('body').evaluate('(e)=>e.classList.contains("faculty")');page.locator('#mode').evaluate('(e)=>e.click()');page.locator('#theme').evaluate('(e)=>e.click()');assert page.locator('body').evaluate('(e)=>e.classList.contains("dark")');page.locator('#theme').evaluate('(e)=>e.click()');page.locator('#complete').evaluate('(e)=>e.click()');assert page.locator('#complete').inner_text()=='Mark incomplete'
    page.evaluate('location.hash="playground"');page.wait_for_timeout(100);page.locator('#load-practical').select_option('6');assert 'to_celsius' in page.locator('#code-input').input_value()
    page.evaluate('location.hash="home"');page.wait_for_timeout(100)
    if os.environ.get('WORKSHOP_PREVIEW_DIR'):
        path=Path(os.environ['WORKSHOP_PREVIEW_DIR']);page.screenshot(path=str(path/'workshop-home-preview.png'));page.evaluate('location.hash="p/1"');page.wait_for_timeout(150);page.add_style_tag(content='header{position:static}');page.locator('#simulation').screenshot(path=str(path/'workshop-simulation-preview.png'))
    assert not errors,errors
    print(f'PASS: {len(routes)} in-memory UI routes, step controls, quizzes, input switching, stateful actions, themes, faculty mode, progress and playground. No page errors. Live Pyodide not tested.')
    b.close()
