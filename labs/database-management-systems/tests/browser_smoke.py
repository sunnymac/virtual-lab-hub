"""Optional UI smoke test with Playwright. Direct navigation may be blocked in restricted sandboxes."""
from playwright.sync_api import sync_playwright
from pathlib import Path
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text().replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(root/'assets/style.css').read_text()+'</style>')
for f in ['data.js','sim.js','app.js']:
    html=html.replace(f'<script src="assets/{f}"></script>','<script>'+(root/'assets'/f).read_text()+'</script>')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=None if Path(p.chromium.executable_path).exists() else '/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1400,'height':1000});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    # Block CDN to verify offline fallback. No live SQL engine is mocked.
    page.route('https://cdnjs.cloudflare.com/**',lambda route:route.abort())
    page.set_content(html);page.wait_for_selector('h1');routes=page.evaluate('DBMS_DATA.lessons.map(l=>"p/"+l.n).concat(Object.keys(DBMS_SIM.config).map(k=>"v/"+k),["home","practicals","playground","experiments","resources"])')
    for route in routes:
        page.evaluate('(r)=>location.hash=r',route);page.wait_for_timeout(70)
        assert page.locator('h1').count()==1,route
        if page.locator('#next-step').count():
            page.locator('#next-step').evaluate('(e)=>e.click()');assert page.locator('#step-counter').inner_text().startswith('2 /'),route
            page.locator('#prev-step').evaluate('(e)=>e.click()');assert page.locator('#step-counter').inner_text().startswith('1 /'),route
        if route.startswith('p/'):
            page.locator('#preview-sql').evaluate('(e)=>e.click()');assert 'Verified SQLite output' in page.locator('#sql-result').inner_text(),route
            page.locator('input[name=q0]').first.evaluate('(e)=>e.checked=true');page.locator('#grade-quiz').evaluate('(e)=>e.click()');assert '/ 3' in page.locator('#quiz-score').inner_text(),route
    page.evaluate('location.hash="home"');page.wait_for_timeout(100)
    if __import__('os').environ.get('DBMS_PREVIEW_DIR'):
        page.screenshot(path=str(Path(__import__('os').environ['DBMS_PREVIEW_DIR'])/'dbms-home-preview.png'))
        page.evaluate('location.hash="p/7"');page.wait_for_timeout(200);page.locator('#preview-sql').evaluate('(e)=>e.click()');page.locator('#sql').screenshot(path=str(Path(__import__('os').environ['DBMS_PREVIEW_DIR'])/'dbms-workbench-preview.png'))
    assert not errors,errors
    print(f'PASS: {len(routes)} in-memory UI routes, previews, quiz and step navigation; no page errors. Live CDN engine not tested.')
    b.close()
