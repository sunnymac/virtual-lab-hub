"""Generate a review-only tree OUTSIDE the public project. Never pushes files."""
from pathlib import Path
import json,html
from urllib.parse import urlsplit
out=Path('../redirect-review')
mapping=json.loads(Path('config/legacy-routes.json').read_text(encoding='utf-8'))
# A directory and its explicit index URL use the same redirect document.
# Preserve the exact destination in the map for each form of the bookmark.
explicit_indexes={urlsplit(old).path.lstrip('/') for old,new in mapping.items()
                  if urlsplit(old).path.endswith('/index.html') and new.split('#')[0].endswith('/index.html')}
seen={}
for old,new in mapping.items():
 u=urlsplit(old); file=u.path.lstrip('/')
 if file.endswith('/'):file+='index.html'
 dest='https://sunnymac.github.io/virtual-lab-hub/'+new.split('#')[0].removesuffix('index.html')
 assert u.hostname=='sunnymac.github.io' and '/virtual-lab-hub/' not in old and (file not in seen or seen[file]==dest)
 assert Path(new.split('#')[0]).exists()
 seen[file]=dest
 p=out/file;p.parent.mkdir(exist_ok=True,parents=True)
 index="if(location.pathname.endsWith('/index.html'))a.pathname+='index.html';" if file in explicit_indexes else ''
 p.write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Activity moved | Virtual Lab Hub</title><link rel="canonical" href="{html.escape(dest)}"></head><body><a id="target" href="{html.escape(dest)}">Continue to the new lab</a><script>const a=document.getElementById("target");{index}a.search=location.search;a.hash=location.hash;location.replace(a.href)</script></body></html>''',encoding='utf-8')
print(len(mapping),'mapped URLs',len(seen),'redirect files')
