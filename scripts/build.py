"""Refresh the site, subject icons and shared search data. Run from the repository root."""
from pathlib import Path as P
import json,html,re
url='https://sunnymac.github.io/virtual-lab-hub/'
esc=html.escape
labs=[]
for entry in json.loads(P('config/laboratories.json').read_text(encoding='utf-8')):
 if not entry['enabled']:continue
 slug=entry['id']
 assert re.fullmatch('[a-z0-9-]+',slug) and slug not in [l['id'] for l in labs]
 d=P('labs')/slug
 lab=json.loads((d/'lab.json').read_text(encoding='utf-8'))
 assert slug==lab['id'] and (d/'index.html').exists()
 labs.append(lab)
 icon=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#102b4e"/><text x="24" y="31" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#86e3d5" font-weight="bold">{esc(lab["mark"])}</text></svg>'
 P('assets/icons/'+slug+'.svg').write_text(icon,encoding='utf-8')
 seen=set()
 for x in lab['items']:
  assert x['id'] not in seen and x['title'] and re.fullmatch(r'[A-Za-z0-9._-]+',x['id'])
  seen.add(x['id'])
  assert re.fullmatch(r'(?:[a-zA-Z0-9_-]+\.html|#[a-zA-Z0-9./_-]+)',x['path'])
  assert (d/(x['path'].split('#')[0] or 'index.html')).exists()
 for page in d.glob('*.html'):
  original=s=page.read_text(encoding='utf-8')
  item=next((i for i in lab['items'] if i['path']==page.name),None)
  title=esc((item['title']+' | ' if item else '')+lab['title']+' | Virtual Lab Hub')
  canon=url+'labs/'+slug+'/'+('' if page.name=='index.html' else page.name)
  s=re.sub(r'<title>.*?</title>|<meta (?:property="og:.*?"|name="description")[^>]*>|<link rel="canonical"[^>]*>','',s,flags=re.I)
  s=s.replace('</head>',f'<title>{title}</title><link rel="canonical" href="{canon}"><meta name="description" content="{esc((item or lab)["description"])}"><meta property="og:title" content="{title}"><meta property="og:url" content="{canon}"><meta property="og:image" content="{url}social.png"></head>')
  if s!=original:page.write_text(s,encoding='utf-8')
labs.sort(key=lambda l:l['title'])
P('assets/catalog.js').write_text('window.VLH_CATALOG='+json.dumps(labs,ensure_ascii=False)+';\n',encoding='utf-8')
for page,name in [('','Virtual Lab Hub'),('search','Search'),('dashboard','Student Dashboard'),('faculty','Faculty Mode'),('404.html','Page unavailable')]:
 prefix='../' if page else './'
 if page=='404.html':prefix='/virtual-lab-hub/'
 path=P(page) if page=='404.html' else P(page)/'index.html'
 path.parent.mkdir(exist_ok=True)
 title=name+' | '+('Virtual Lab Hub' if page else 'Sanjay Makwana')
 intro=P('templates/hero.html').read_text(encoding='utf-8') if not page else ''
 if page=='404.html':intro='<h1>Page unavailable</h1><a href="/virtual-lab-hub/">Find your lab</a>'
 fallback=''.join(f'<li><a href="{prefix}labs/{l["id"]}/">{esc(l["title"])}</a></li>' for l in labs)
 path.write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title>
<meta name="description" content="{name} for interactive engineering practicals, programming and simulations."><meta property="og:title" content="{title}"><meta property="og:image" content="{url}social.png"><link rel="canonical" href="{url}{page+('/' if page and page!='404.html' else '')}">
<link rel="icon" href="{prefix}logo.svg"><link rel="stylesheet" href="{prefix}style.css"><link rel="stylesheet" href="{prefix}assets/platform.css">
<script defer src="{prefix}assets/catalog.js"></script><script defer src="{prefix}assets/platform.js"></script><script defer data-vlh-analytics src="{prefix}assets/analytics.js"></script></head>
<body data-hub="{page or 'home'}"><main id="top">{intro}<div class="wrap" id="directory"><ul>{fallback}</ul></div></main></body></html>''',encoding='utf-8')
print(len(labs),'subjects',sum(len(l['items']) for l in labs),'activities')
