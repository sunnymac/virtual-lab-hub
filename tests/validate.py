"""Static and inherited checks. Run from the project root."""
from pathlib import Path as P
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import subprocess as sp,json,sys
from functools import lru_cache
from posixpath import normpath

@lru_cache(None)
def children(directory):
 return {child.name for child in directory.iterdir()}

def exact_file(path):
 # Linux and Pages distinguish filename case even on a Windows checkout.
 path=normpath(path.as_posix())
 if path.startswith('/') or '..' in path.split('/'):return False
 folder=P('.')
 for part in P(path).parts:
  if not folder.is_dir() or part not in children(folder):return False
  folder=folder/part
 return folder.is_file() or (folder.is_dir() and 'index.html' in children(folder))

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
   if not exact_file(p):errors.append((str(f),a[k]))
errors=[];pages=list(P('labs').glob('*/*.html'))+[P(s) for s in ['index.html','dashboard/index.html','search/index.html','faculty/index.html','404.html']]
for f in pages:
 marks=set();Check().feed(f.read_text(encoding='utf-8'))
 if len(marks)!=2:errors.append((str(f),'missing title or favicon'))
print(len(pages),'HTML files',len(errors),'problems',errors[:10])
catalog=json.loads(P('assets/catalog.js').read_text(encoding='utf-8').split('=',1)[1].strip().rstrip(';'))
enabled=[x['id'] for x in json.loads(P('config/laboratories.json').read_text(encoding='utf-8')) if x['enabled']]
assert sorted(x['id'] for x in catalog)==sorted(set(enabled)) and len(enabled)==len(catalog)
for lab in catalog:
 directory=P('labs')/lab['id']
 assert lab==json.loads((directory/'lab.json').read_text(encoding='utf-8')),lab['id']
 for item in lab['items']:
  assert exact_file(directory/(item['path'].split('#')[0] or 'index.html')),item
print(len(catalog),'enabled labs,',sum(len(x['items']) for x in catalog),'catalogue entries')
for f in [*P('.').rglob('*.js'),*P('.').rglob('*.mjs')]:
 if not {'node_modules','.os-work'}.intersection(f.parts):sp.run(['node','--check',str(f)],check=True)
for f in sorted(P('labs').glob('*/tests/*.js')):
 sp.run(['node','tests/'+f.name],cwd=f.parents[1],check=True)
sp.run([sys.executable,'labs/python-programming/tests/verify.py'],check=True)
for k,v in json.loads(P('config/legacy-routes.json').read_text(encoding='utf-8')).items():
 assert exact_file(P(v.split('#')[0])),(k,v)
assert not errors
