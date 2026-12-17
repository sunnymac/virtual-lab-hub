"""Static and inherited checks. Run from the project root."""
from pathlib import Path as P
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import subprocess as sp,json,sys
class Check(HTMLParser):
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='title' or tag=='link' and a.get('rel')=='icon':marks.add(tag)
  for k in ('src','href','poster'):
   if not a.get(k):continue
   u=urlsplit(a[k])
   if u.scheme or u.netloc or not u.path:continue
   path=unquote(u.path)
   p=P(path.removeprefix('/virtual-lab-hub/')) if path.startswith('/') else f.parent/path
   if not p.exists():errors.append((str(f),a[k]))
errors=[];pages=list(P('labs').glob('*/*.html'))+[P(s) for s in ['index.html','dashboard/index.html','search/index.html','faculty/index.html','404.html']]
for f in pages:
 marks=set();Check().feed(f.read_text())
 if len(marks)!=2:errors.append((str(f),'missing title or favicon'))
print(len(pages),'HTML files',len(errors),'problems',errors[:10])
for f in P('.').rglob('*.js'):
 if 'node_modules' not in f.parts:sp.run(['node','--check',str(f)],check=True)
for f in sorted(P('labs').glob('*/tests/*.js')):
 sp.run(['node','tests/'+f.name],cwd=f.parents[1],check=True)
sp.run([sys.executable,'labs/python-programming/tests/verify.py'],check=True)
for k,v in json.loads(P('config/legacy-routes.json').read_text()).items():
 assert P(v.split('#')[0]).exists(),(k,v)
assert not errors
