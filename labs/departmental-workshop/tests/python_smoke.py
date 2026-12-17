"""Run each bundled Python program with its three sample input sets."""
import json, pathlib, subprocess, tempfile, sys
r=pathlib.Path(__file__).resolve().parents[1]
ls=json.loads((r/'assets/data.js').read_text().split('=',1)[1].strip().rstrip(';'))
count=0
for l in ls:
    p=r/'programs'/f'practical-{l["n"]:02}.py'
    assert p.read_text()==l['code']
    compile(p.read_text(),str(p),'exec')
    for label,inputs,out in [['Default',l['inputs'],l['output']],*l['examples']]:
        with tempfile.TemporaryDirectory() as t:
            x=subprocess.run([sys.executable,str(p)],input=inputs+'\n',text=True,capture_output=True,cwd=t,timeout=5)
            assert x.returncode==0,(p,label,x.stderr)
            assert x.stdout==out,(p,label,x.stdout,out)
            count+=1
print(f'PASS: 8 Python programs, {count} sample executions and exact output matches.')
