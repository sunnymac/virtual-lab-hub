"""Run in a clean checkout. The parent directory serves the GitHub Pages project path."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server,threading,functools,json,time,sys
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
root=Path.cwd()
handler=functools.partial(Quiet,directory=str(root.parent))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:%d/%s/'%(server.server_port,root.name)
labs=json.loads(Path('assets/catalog.js').read_text().split('=',1)[1].strip().rstrip(';'))
report=Path('evidence');report.mkdir(exist_ok=True)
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
  for l in labs:
   d='labs/'+l['id']+'/'
   check(d,l['id'],True)
   for i,x in enumerate(l['items']):
    check(d+x['path'],l['id']+'-lesson',i==0,True)
    if i==0 and page.locator('#vh-save').count():
     page.click('#vh-save',timeout=4000);page.click('#vh-done',timeout=4000)
     page.click('#vh-color',timeout=4000)
     page.screenshot(path=report/(l['id']+'-dark.jpg'),quality=75)
     page.reload(wait_until='domcontentloaded')
     assert page.locator('#vh-save').get_attribute('aria-pressed')=='true'
     assert page.locator('#vh-done').get_attribute('aria-pressed')=='true'
     page.click('#vh-color',timeout=4000)
   print(l['id'],len(errors),'cumulative issues',flush=True)
  page.goto(base+'dashboard/')
  assert page.locator('summary').first.inner_text().startswith('Bookmarks (12)')
 finally:
  (report/'checks.json').write_text(json.dumps(dict(results=results,errors=errors),indent=1))
  print(len(results),'checks',len(errors),'issues',errors[:24])
  b.close()
server.shutdown()
if errors:sys.exit(1)
