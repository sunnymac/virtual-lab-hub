from pathlib import Path as P
import re,json,sys
slug,title=sys.argv[1:]
assert re.fullmatch('[a-z][a-z0-9-]*',slug) and title.strip()
from html import escape
d=P('labs')/slug
d.mkdir()
lab=dict(id=slug,title=title,description='Explore arithmetic by changing the input.',category='Programming',mark=slug[:2].upper(),items=[dict(id='1',title='Double an integer',description='Compare an integer and its double.',path='double.html',keywords='arithmetic multiply',extra=False)])
(d/'lab.json').write_text(json.dumps(lab,indent=2),encoding='utf-8')
s=P('templates/activity.html').read_text(encoding='utf-8').replace('SLUG',slug)
(d/'double.html').write_text(s.replace('TITLE','Double an integer'),encoding='utf-8')
(d/'index.html').write_text(s.split('<h1>')[0]+'<h1>'+escape(title)+'</h1><a href="double.html">Double an integer</a></main></body></html>',encoding='utf-8')
p=P('config/laboratories.json')
p.write_text(json.dumps(json.loads(p.read_text(encoding='utf-8'))+[dict(id=slug,enabled=True)],indent=2),encoding='utf-8')
