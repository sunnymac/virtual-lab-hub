#!/usr/bin/env python3
# Regenerate hub registry script and all lab documentation. No network changes.
from pathlib import Path
import json
HUB=Path(__file__).resolve().parents[1]
OUT=HUB.parent/'02-existing-lab-updates'
HOME='https://sunnymac.github.io/virtual-lab-hub/'
PROFILE='https://github.com/sunnymac'
COFFEE='https://buymeacoffee.com/sunnymac'
LINKEDIN='https://www.linkedin.com/in/sunny-mac/'
SCHOLAR='https://scholar.google.com/citations?user=707e2FUAAAAJ&hl=en'
ORCID='https://orcid.org/0009-0005-1584-6257'
labs=json.loads((HUB/'labs.json').read_text(encoding='utf-8'))
assert len({l['repo'] for l in labs})==len(labs), 'Duplicate repositories'
(HUB/'labs.js').write_text('/* Generated from labs.json by tools/generate.py. */\nwindow.LABS = '+json.dumps(labs,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
def directory(current=None):
    return '\n'.join(['| Virtual lab | Live lab | Source code |','|---|---|---|']+[f"| {l['title']}{' (this lab)' if l['repo']==current else ''} | [Launch]({l['live']}) | [GitHub]({l['source']}) |" for l in labs])
def funding(p):
    (p/'.github').mkdir(parents=True,exist_ok=True)
    (p/'.github'/'FUNDING.yml').write_text('buy_me_a_coffee: sunnymac\n',encoding='utf-8')
def citation(p,title,url):
    (p/'CITATION.cff').write_text(f'cff-version: 1.2.0\nmessage: "If you use this educational software, please cite it."\ntitle: "{title}"\ntype: software\nauthors:\n  - family-names: Makwana\n    given-names: Sanjay\n    orcid: "{ORCID}"\nrepository-code: "{url}"\n',encoding='utf-8')
template=(HUB/'README-template.md').read_text(encoding='utf-8')
for l in labs:
    p=OUT/l['repo'];p.mkdir(parents=True,exist_ok=True)
    values={'TITLE':l['title'],'REPO':l['repo'],'DESCRIPTION':l['description'],'LIVE':l['live'],'SOURCE':l['source'],'DIRECTORY':directory(l['repo']),'HUB':HOME,'PROFILE':PROFILE,'COFFEE':COFFEE,'LINKEDIN':LINKEDIN,'SCHOLAR':SCHOLAR,'ORCID':ORCID}
    readme=template
    for k,v in values.items():readme=readme.replace('{{'+k+'}}',v)
    assert '{{' not in readme
    (p/'README.md').write_text(readme,encoding='utf-8');funding(p);citation(p,l['title']+' Virtual Lab',l['source'])
    (p/'KEEP-EXISTING-CONTENT.md').write_text('Before replacing README.md, copy the old practical list, screenshots, dependencies and any other subject-specific details into the new README. Keep the existing license, code, assets and workflows untouched. Merge FUNDING.yml if one already exists; retain existing citation details if more complete.\n',encoding='utf-8')
funding(HUB);citation(HUB,'Virtual Lab Hub',PROFILE+'/virtual-lab-hub')
(HUB/'README.md').write_text(f'''<div align="center">

![Virtual Lab Hub](social.png)

# Virtual Lab Hub

**Learn · Experiment · Visualize · Practice**

[![Launch Hub](https://img.shields.io/badge/Launch-Virtual_Lab_Hub-087d76?style=for-the-badge)]({HOME})
[![Buy Me a Coffee](https://img.shields.io/badge/Support-Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee)]({COFFEE})

[![Stars](https://img.shields.io/github/stars/sunnymac/virtual-lab-hub?style=flat-square)]({PROFILE}/virtual-lab-hub/stargazers)
[![Forks](https://img.shields.io/github/forks/sunnymac/virtual-lab-hub?style=flat-square)]({PROFILE}/virtual-lab-hub/forks)
[![Last commit](https://img.shields.io/github/last-commit/sunnymac/virtual-lab-hub?style=flat-square)]({PROFILE}/virtual-lab-hub/commits)

</div>

## About

Virtual Lab Hub connects subject-wise virtual laboratories for engineering students, educators and independent learners. Created and maintained by **Sanjay Makwana**. Access is free and financial contributions are voluntary.

## Explore all virtual labs

{directory()}

## Features

Search by subject or topic, filter by category, switch light/dark mode, launch labs or browse source code. Each lab maintains its own practicals and functionality.

## Run locally

Open `index.html` in a modern browser or run `python -m http.server 8000` and open `http://localhost:8000/`.

## Add another lab

Edit `labs.json`, run `python tools/generate.py`, review the generated documentation and upload changed files. The generator writes the sibling `02-existing-lab-updates` directory; it never pushes to GitHub.

## Contributing

[Report an issue or request a new lab]({PROFILE}/virtual-lab-hub/issues/new). Pull requests are welcome.

## License

See individual repository licenses for reuse terms. The hub is free to access; the maintainer should select and publish a license for its original source code before granting redistribution rights.

## Creator and academic credit

**Sanjay Makwana** — Educator, Researcher and Creator of Virtual Lab Hub.

[GitHub]({PROFILE}) · [LinkedIn]({LINKEDIN}) · [Google Scholar]({SCHOLAR}) · [ORCID]({ORCID})

Suggested citation: Makwana, S. (n.d.). *Virtual Lab Hub* [Educational software]. GitHub. {PROFILE}/virtual-lab-hub

## Support

[Star this project]({PROFILE}/virtual-lab-hub), share it with students and educators, contribute improvements or [buy me a coffee]({COFFEE}). Support is appreciated, never required.
''',encoding='utf-8')
