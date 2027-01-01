"""Verify the sample outputs and the Python-side trace engine using native CPython."""
from pathlib import Path
import json, subprocess, sys, tempfile
from contextlib import chdir
root = Path(__file__).resolve().parents[1]
fixtures = json.loads((root/'tests/fixtures.json').read_text(encoding='utf-8'))
worker = (root/'assets/worker.js').read_text(encoding='utf-8')
bootstrap = worker.split('const bootstrap = String.raw`', 1)[1].split('`;', 1)[0]
namespace = {}
exec(bootstrap, namespace)
with tempfile.TemporaryDirectory() as temp, chdir(temp):
    for case in fixtures:
        path = root/'programs'/case['file']
        run = subprocess.run([sys.executable, str(path)],input=case['stdin']+'\n',text=True,capture_output=True,timeout=10)
        assert run.returncode == 0, (case['file'], run.stderr)
        assert run.stdout.rstrip('\n') == case['output'], case['file']
        traced = json.loads(namespace['run_lab'](path.read_text(encoding='utf-8'), case['stdin'], True))
        assert not traced['error'], (case['file'], traced['error'])
        assert traced['output'].rstrip('\n') == case['output'], (case['file'], traced['output'])
        assert traced['frames'], case['file']
print(f'PASS: {len(fixtures)} sample programs and their Python-side traces.')
