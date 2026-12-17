"""Local-only Java lab launcher. Run only your own trusted Java source."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from tempfile import TemporaryDirectory
import json, os, re, secrets, shutil, subprocess, threading, time, webbrowser
ROOT=Path(__file__).resolve().parent
TOKEN=secrets.token_urlsafe(32)
LOCK=threading.Lock(); JOBS={}; CANCELLED=set(); SLOT=threading.BoundedSemaphore(2)
MAX_OUT=100000

def process(job,cmd,cwd,stdin,timeout):
    with LOCK:
        if job in CANCELLED: return -1,'Execution stopped.', 'Stopped'
        p=subprocess.Popen(cmd,cwd=cwd,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
        JOBS[job]=p
    chunks=[]; size=0; truncated=False
    def drain():
        nonlocal size,truncated
        while True:
            buf=p.stdout.read(4096)
            if not buf: break
            keep=max(0,MAX_OUT-size); chunks.append(buf[:keep]) if keep else None
            size+=min(keep,len(buf)); truncated|=len(buf)>keep
    def feed():
        try: p.stdin.write(stdin.encode('utf-8')); p.stdin.close()
        except (BrokenPipeError,OSError): pass
    reader=threading.Thread(target=drain,daemon=True);reader.start();threading.Thread(target=feed,daemon=True).start()
    status=''
    try: p.wait(timeout=timeout)
    except subprocess.TimeoutExpired: p.kill();p.wait();status='Timed out'
    reader.join(timeout=2)
    with LOCK:
        JOBS.pop(job,None)
        if job in CANCELLED: status='Stopped'
    out=b''.join(chunks).decode('utf-8',errors='replace')+('\n[Output truncated]' if truncated else '')
    return p.returncode,out,status

def run_java(data):
    job=data['job'];files=data['files'];stdin=data.get('stdin','');args=data.get('args',[])
    if not isinstance(job,str) or not re.fullmatch(r'[0-9a-zA-Z.\-]{1,100}',job): raise ValueError('Invalid job')
    if not isinstance(files,dict) or 'Main.java' not in files or len(files)>25: raise ValueError('Main.java required; maximum 25 source files')
    if not isinstance(stdin,str) or not isinstance(args,list) or not all(isinstance(x,str) and '\x00' not in x for x in args):raise ValueError('Invalid stdin or arguments')
    for name,source in files.items():
        if not re.fullmatch(r'(?:[A-Za-z_$][A-Za-z0-9_$]*/)*[A-Za-z_$][A-Za-z0-9_$]*\.java',name) or not isinstance(source,str):raise ValueError('Invalid source file')
    if not SLOT.acquire(blocking=False):raise ValueError('Two runs are already active')
    try:
        with TemporaryDirectory(prefix='java-lab-') as d:
            root=Path(d);classes=root/'classes';classes.mkdir()
            for name,src in files.items():
                f=root/name;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(src,encoding='utf-8')
            rc,out,state=process(job,['javac','-encoding','UTF-8','-proc:none','-d',str(classes),*files],root,'',20)
            if state or rc: return dict(engine='Local JDK',status=state or 'Compilation failed',output=out)
            rc,output,state=process(job,['java','-Xmx128m','-cp',str(classes),'Main',*args],root,stdin,10)
            created=[]
            for f in root.iterdir():
                if f.is_file() and f.name not in files:
                    with f.open('rb') as handle: raw=handle.read(4097)
                    created.append({'name':f.name,'preview':raw[:4096].decode('utf-8',errors='replace') if b'\x00' not in raw else '[binary file]','truncated':len(raw)>4096})
            return dict(engine='Local JDK',status=state or ('Process finished successfully' if rc==0 else f'Runtime error (exit {rc})'),output=out+output,files=created)
    finally:
        with LOCK:CANCELLED.discard(job);JOBS.pop(job,None)
        SLOT.release()

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
    def allowed(self):return self.headers.get('Host')==f'127.0.0.1:{self.server.server_port}'
    def respond(self,data,code=200):
        body=json.dumps(data).encode();self.send_response(code);self.send_header('Content-Type','application/json');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
    def do_GET(self):
        if not self.allowed():return self.send_error(403)
        if self.path=='/api/session':return self.respond(dict(engine='local-jdk',token=TOKEN))
        super().do_GET()
    def do_HEAD(self):
        if not self.allowed():return self.send_error(403)
        super().do_HEAD()
    def do_POST(self):
        if not self.allowed() or self.headers.get('Origin')!=f'http://127.0.0.1:{self.server.server_port}' or self.headers.get('X-Lab-Token')!=TOKEN:return self.send_error(403)
        try:
            n=int(self.headers.get('Content-Length','0'))
            if not 0<n<=300000:raise ValueError('Request too large or empty')
            data=json.loads(self.rfile.read(n))
            if self.path=='/api/run':return self.respond(run_java(data))
            if self.path=='/api/stop':
                job=data['job']
                with LOCK:
                    if len(CANCELLED)>1000:CANCELLED.clear()
                    CANCELLED.add(job);p=JOBS.get(job)
                    if p and p.poll() is None:p.kill()
                return self.respond({'stopped':True})
            return self.send_error(404)
        except (ValueError,KeyError,TypeError,OSError) as e:
            try:self.respond({'error':str(e)},400)
            except (BrokenPipeError,ConnectionResetError):pass

def main():
    if not shutil.which('java') or not shutil.which('javac'):raise SystemExit('Install JDK 17 or later and add java/javac to PATH.')
    server=ThreadingHTTPServer(('127.0.0.1',8765),Handler);url='http://127.0.0.1:8765/'
    print('Java lab: '+url+'\nLocal trusted code only. Press Ctrl+C to stop.',flush=True)
    if '--no-browser' not in __import__('sys').argv: threading.Timer(.5,lambda:webbrowser.open(url)).start()
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
if __name__=='__main__':main()
