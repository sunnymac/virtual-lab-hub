from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parents[1]
lessons=json.loads((root/'assets/data.js').read_text().removeprefix('window.LESSONS = ').rstrip().rstrip(';'))
html=(root/'index.html').read_text().replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(root/'assets/style.css').read_text()+'</style>')
for f in ['engine.js','data.js','sim.js','runner-source.js','app.js']:
    html=html.replace(f'<script src="assets/{f}"></script>','<script>'+(root/'assets'/f).read_text()+'</script>')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1400,'height':1000});errors=[];page.set_default_timeout(2500);page.on('pageerror',lambda e:errors.append(str(e)))
    # Secure origin without live network: intercept one navigation and serve the actual site files.
    # If browser routing is restricted by the environment, fall back to in-memory HTML.
    mode='in-memory';page.set_content(html);page.wait_for_selector('h1')
    def go(r):
        page.evaluate('(r)=>location.hash=r',r);page.wait_for_timeout(35);assert page.locator('h1').count()==1,r
    def act(a):page.locator(f'#sim [data-act={a}]').evaluate('(e)=>e.click()');page.wait_for_timeout(20)
    def fill(id,v):page.locator('#f-'+id).evaluate('(e,v)=>e.value=v',str(v))
    for r in ['home','practicals','playground','resources']:go(r)
    for x in lessons:
        print('Route',x['id'],flush=True)
        go('s/'+x['id']);assert page.locator('.sim-display').inner_text(),x['id'];assert page.locator('.sim-inputs button').count()>0,x['id']
        if x['tool']!='sign':
            if x['tool']=='kyc':fill('role','Verifier')
            page.locator('.sim-inputs button').first.evaluate('(e)=>e.click()');page.wait_for_timeout(45);assert 'Operation rejected:' not in page.locator('.statusline').inner_text(),(x['id'],page.locator('.statusline').inner_text())
        if x['module']<6:
            go('p/'+x['id']);assert page.locator('.question').count()==4,x['id'];page.locator('input[name=q0]').first.evaluate('(e)=>e.checked=true');page.locator('#check-quiz').evaluate('(e)=>e.click()');assert '/ 4' in page.locator('#quiz-score').inner_text()
    go('p/1.2');act('tamper');assert page.locator('.sim-display .invalid').count()==2;act('repair');assert page.locator('.sim-display .valid').count()==3;act('prev');assert page.locator('.sim-display .invalid').count()==2;act('next');assert page.locator('.sim-display .valid').count()==3
    go('p/1.5');fill('amount',80);act('submit');fill('amount',30);act('submit');assert 'Insufficient' in page.locator('.statusline').inner_text();act('confirm');assert '80' in page.locator('.sim-display').inner_text()
    go('p/4.6');act('deploy');fill('value',42);act('set');act('get');assert '42' in page.locator('.statusline').inner_text();fill('value',-1);act('set');assert 'rejected' in page.locator('.statusline').inner_text()
    go('p/4.8');act('deploy');act('set');act('length');assert '1' in page.locator('.statusline').inner_text();fill('index',1);act('get');assert 'rejected' in page.locator('.statusline').inner_text()
    go('s/X12');act('prepare');act('accept');fill('ballot',2);fill('value','B');act('prepare');assert 'Prepared value: A' in page.locator('.statusline').inner_text()
    go('s/X4');act('build');act('verify');assert 'true' in page.locator('.statusline').inner_text();fill('proof','X');act('verify');assert 'false' in page.locator('.statusline').inner_text()
    go('s/X19');act('release');assert 'rejected' in page.locator('.statusline').inner_text()
    go('p/1.1');fill('difficulty',1);act('mine');page.wait_for_timeout(100);assert 'Valid nonce found' in page.locator('.statusline').inner_text()
    page.locator('#mode').evaluate('(e)=>e.click()');assert page.locator('body').evaluate('(e)=>e.classList.contains("faculty")');page.locator('#mode').evaluate('(e)=>e.click()');page.locator('#theme').evaluate('(e)=>e.click()');assert page.locator('body').evaluate('(e)=>e.classList.contains("dark")');page.locator('#theme').evaluate('(e)=>e.click()')
    page.locator('#run-code').evaluate('(e)=>e.click()');page.wait_for_timeout(350);print('Worker:',page.locator('#code-output').inner_text()[-200:]);assert 'Finished.' in page.locator('#code-output').inner_text()
    page.locator('#complete').evaluate('(e)=>e.click()');assert page.locator('#complete').inner_text()=='Mark incomplete'
    # quiz option alignment in both themes and two viewport widths
    for width in [1400,390]:
        page.set_viewport_size({'width':width,'height':900})
        for theme in [False,True]:
            if page.locator('body').evaluate('(e)=>e.classList.contains("dark")')!=theme:page.locator('#theme').evaluate('(e)=>e.click()')
            box=page.locator('.option').first;radio=box.locator('input').bounding_box();label=box.locator('span').bounding_box();assert abs(label['x']-(radio['x']+radio['width']))<30,(width,theme)
    if os.environ.get('PREVIEW_DIR'):
        dst=Path(os.environ['PREVIEW_DIR']);page.set_viewport_size({'width':1400,'height':1000});
        if page.locator('body').evaluate('(e)=>e.classList.contains("dark")'):page.locator('#theme').evaluate('(e)=>e.click()')
        go('home');page.screenshot(path=str(dst/'blockchain-home-preview.png'));go('p/1.2');page.add_style_tag(content='header{position:static}');page.locator('#simulation').screenshot(path=str(dst/'blockchain-simulation-preview.png'))
    assert not errors,errors
    print('PASS 74 in-memory UI routes, default actions (except secure-context signatures), chain/tamper, ledger, contracts, Merkle, Paxos, trade, mining, JS worker, quiz layouts and mode/theme tests.')
    b.close()
