"""Optional offline SQLite backend. Python 3 standard library only. Localhost only."""
from http.server import SimpleHTTPRequestHandler, HTTPServer
from pathlib import Path
import sqlite3, json, os, re, time, webbrowser
ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
SEED=(ROOT/'sql/sqlite-setup.sql').read_text()
SESSIONS={}
def split_sql(s):
    buf=''
    for ch in s:
        buf+=ch
        if ch==';' and sqlite3.complete_statement(buf):
            if buf.strip(): yield buf.strip()
            buf=''
    if buf.strip(): yield buf.strip()
def new_db():
    db=sqlite3.connect(':memory:',isolation_level=None)
    db.executescript(SEED)
    db.set_authorizer(lambda action,a,b,c,d: sqlite3.SQLITE_DENY if action in (sqlite3.SQLITE_ATTACH,sqlite3.SQLITE_DETACH) or (action==sqlite3.SQLITE_FUNCTION and (b or '').lower()=='load_extension') else sqlite3.SQLITE_OK)
    return db
def schema(db):
    return db.execute("SELECT name,type FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name").fetchall()
def run(db,sql):
    results=[]; deadline=time.monotonic()+3
    db.set_progress_handler(lambda: int(time.monotonic()>deadline),10000)
    try:
        for s in split_sql(sql):
            try:
                c=db.execute(s)
                if c.description:
                    rows=c.fetchmany(1001); truncated=len(rows)>1000
                    results.append({'columns':[x[0] for x in c.description],'values':rows[:1000]})
                    if truncated: results.append({'message':'Output limited to 1000 rows per statement.'})
                else: results.append({'message':f'Statement completed; {max(c.rowcount,0)} row(s) affected (DDL reports 0).'})
            except sqlite3.Error as e:
                results.append({'error':str(e)+' (Earlier successful statements may have taken effect.)'}); break
    finally: db.set_progress_handler(None,0)
    return {'results':results,'schema':schema(db)}
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-store');super().end_headers()
    def send_json(self,data,status=200):
        body=json.dumps(data,default=lambda v: v.hex() if isinstance(v,bytes) else str(v)).encode();self.send_response(status);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
    def do_GET(self):
        if self.path=='/api/health':return self.send_json({'engine':'sqlite-local'})
        return super().do_GET()
    def do_POST(self):
        if self.path!='/api/sql':return self.send_json({'error':'Not found'},404)
        # Do not expose this teaching server to the network. Reject cross-origin requests.
        if self.headers.get('Origin') not in (None,'http://127.0.0.1:8765','http://localhost:8765'):return self.send_json({'error':'Origin denied'},403)
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<=100000:raise ValueError('Invalid request size')
            obj=json.loads(self.rfile.read(size));sid=obj['sid'];action=obj['action']
            if not isinstance(sid,str) or not re.fullmatch(r'[A-Za-z0-9-]{1,80}',sid):raise ValueError('Invalid session ID')
            if action=='close':
                if sid in SESSIONS:SESSIONS.pop(sid).close()
                return self.send_json({'results':[],'schema':[]})
            if action=='reset' or sid not in SESSIONS:
                if sid in SESSIONS:SESSIONS.pop(sid).close()
                if len(SESSIONS)>=64:SESSIONS.pop(next(iter(SESSIONS))).close()
                SESSIONS[sid]=new_db()
            db=SESSIONS[sid]
            if action=='reset':return self.send_json({'results':[],'schema':schema(db)})
            if action!='run':raise ValueError('Invalid action')
            return self.send_json(run(db,str(obj.get('sql',''))))
        except Exception as e:return self.send_json({'results':[{'error':str(e)}],'schema':[]},400)
if __name__=='__main__':
    print('DBMS Virtual Lab: http://127.0.0.1:8765 (Ctrl+C to stop)',flush=True)
    HTTPServer(('127.0.0.1',8765),Handler).serve_forever()
