from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=None if Path(p.chromium.executable_path).exists() else '/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':1280,'height':900}); errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); html=html.replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(root/'assets/style.css').read_text()+'</style>');
 for f in ['data.js','engine.js','app.js']: html=html.replace('<script src="assets/'+f+'"></script>','<script>'+(root/'assets'/f).read_text()+'</script>');
 page.set_content(html);assert page.locator('nav a[href="#projects"]').count()==0;assert 'Mini-project' not in page.locator('#app').inner_text();routes=page.evaluate('LESSONS.map(l=>"p/"+l.n).concat(EXT.map(x=>"v/"+x[0]),["practicals","concepts","visualizers","playground","faculty","resources"])')
 for route in routes:
  page.evaluate('(r)=>location.hash=r',route);page.wait_for_timeout(60)
  if page.locator('#simerror').count():
   assert not page.locator('#simerror').inner_text(),(route,page.locator('#simerror').inner_text());page.locator('#seek').evaluate('(e)=>{e.value=e.max;e.dispatchEvent(new Event("input"))}');assert page.locator('#message').inner_text(),route
  assert page.locator('h1').count()==1,route
  assert page.locator('a[href*="faculty-worksheet"], a[href^="#project"]').count()==0,route
 page.evaluate('location.hash="p/1"');page.wait_for_timeout(150);page.locator('#sim').scroll_into_view_if_needed();page.locator('input[name=q0]').first.check();page.locator('#grade').click();assert '1/3' in page.locator('#score').inner_text();page.locator('#complete').click();assert page.locator('#completion').inner_text()=='Completed';page.evaluate('location.hash="home"');page.wait_for_timeout(100);page.evaluate('location.hash="p/1"');page.wait_for_timeout(100);assert page.locator('#completion').inner_text()=='Completed';page.evaluate('location.hash="p/15"');page.wait_for_timeout(150);page.locator('#benchrun').click();page.wait_for_selector('#benchresults tbody tr');assert page.locator('#benchresults tbody tr').count()==25;print('Routes:',len(routes),'Errors:',errors);assert not errors
 b.close()
