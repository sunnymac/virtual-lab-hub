/* CPython in a disposable worker. No server or API key. */
const CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.6/full/';
let engine;
const bootstrap = String.raw`
import sys, json, io, traceback, reprlib, builtins
from contextlib import redirect_stdout, redirect_stderr
class LimitedOutput(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > 60000:
            raise RuntimeError('Output limit exceeded (60,000 characters).')
        return super().write(s)
def run_lab(source, inputs, tracing):
    frames = []
    limit = 800
    count = 0
    formatter = reprlib.Repr()
    formatter.maxlist = 30
    formatter.maxtuple = 30
    formatter.maxdict = 20
    formatter.maxstring = 250
    formatter.maxother = 250
    def safe_repr(value):
        try:
            if type(value) in (int, float, bool, str, list, tuple, dict, set, type(None), range):
                return formatter.repr(value)
            if type(value).__module__ == '__main__' and hasattr(value, '__dict__'):
                return type(value).__name__ + '(' + formatter.repr(vars(value)) + ')'
            return '<' + type(value).__name__ + '>'
        except Exception:
            return '<unavailable>'
    def tracer(frame, event, arg):
        nonlocal count
        if frame.f_code.co_filename != '<student>':
            return None
        if event in ('line', 'return', 'exception'):
            count += 1
            if len(frames) < limit:
                data = {k: safe_repr(v) for k,v in list(frame.f_locals.items())[:32] if not k.startswith('__') and not callable(v) and type(v).__name__ != 'module'}
                frames.append({'line': frame.f_lineno, 'event':event, 'function':frame.f_code.co_name, 'vars':data})
        return tracer
    out, err = LimitedOutput(), LimitedOutput()
    old_input = builtins.input
    lines = iter(inputs.split('\n'))
    def lab_input(prompt=''):
        if prompt:
            print(prompt, end='')
        try: return next(lines)
        except StopIteration: raise EOFError('No more input lines. Add values in Standard input.')
    scope = {'__name__':'__main__'}
    error = ''
    try:
        builtins.input = lab_input
        with redirect_stdout(out), redirect_stderr(err):
            if tracing: sys.settrace(tracer)
            exec(compile(source, '<student>', 'exec'), scope)
    except BaseException:
        error = traceback.format_exc(limit=6)
    finally:
        sys.settrace(None)
        builtins.input = old_input
    return json.dumps({'output':out.getvalue(), 'stderr':err.getvalue(), 'error':error,'frames':frames,'truncated':count>limit})
`;
self.onmessage = async ({data}) => {
  try {
    if (!engine) {self.postMessage({type:'status',text:'Loading Python runtime from CDN…'});importScripts(CDN+'pyodide.js');engine=await loadPyodide({indexURL:CDN});engine.runPython(bootstrap);}
    self.postMessage({type:'running'});
    engine.globals.set('lab_source',data.code);engine.globals.set('lab_input_text',data.stdin);engine.globals.set('lab_tracing',data.trace);
    const result=engine.runPython('run_lab(lab_source, lab_input_text, lab_tracing)');
    self.postMessage({type:'result',...JSON.parse(result)});
  } catch(e) { self.postMessage({type:'failure',error:String(e)}); }
};
