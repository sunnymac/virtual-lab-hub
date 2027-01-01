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
def run_lab(source, inputs, tracing, dataset='', plots=False):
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
    scope = {'__name__':'__main__', 'dataset_csv':dataset}
    graphs = []
    error = ''
    try:
        builtins.input = lab_input
        with redirect_stdout(out), redirect_stderr(err):
            if tracing: sys.settrace(tracer)
            exec(compile(source, '<student>', 'exec'), scope)
            if plots and 'matplotlib.pyplot' in sys.modules:
                import matplotlib.pyplot as plt, base64
                for num in plt.get_fignums()[:3]:
                    buf = io.BytesIO()
                    plt.figure(num).savefig(buf, format='png', dpi=85)
                    if buf.tell() > 1500000:
                        raise ValueError('Reduce figure size to fit 1.5 MB.')
                    graphs.append(base64.b64encode(buf.getvalue()).decode())
    except BaseException:
        error = traceback.format_exc(limit=6)
    finally:
        if plots and 'matplotlib.pyplot' in sys.modules:
            sys.modules['matplotlib.pyplot'].close('all')
        sys.settrace(None)
        builtins.input = old_input
    return json.dumps({'output':out.getvalue(), 'stderr':err.getvalue(), 'error':error,'graphs':graphs,'frames':frames,'truncated':count>limit})
`;

self.onmessage = async ({data}) => {
  try {
    const status = text => self.postMessage({type:'status', text});
    if (!engine) {
      status('Loading Pyodide 0.27.6 from jsDelivr…');
      importScripts(CDN+'pyodide.js');
      const options = {indexURL:CDN};
      if (data.science) {
        options.jsglobals = Object.create(null);
        options.env = {MPLBACKEND:'Agg'};
      }
      engine=await loadPyodide(options);
      engine.runPython(bootstrap);
    }
    if (data.science) {
      // Only resolve imports from the pinned distribution.
      status('Checking package imports…');
      await engine.loadPackagesFromImports(data.code,{messageCallback:status});
    }
    self.postMessage({type:'running'});
    const g=engine.globals;
    g.set('lab_source',data.code);
    g.set('lab_input_text',data.stdin);
    g.set('lab_tracing',!!data.trace);
    g.set('lab_dataset',data.csv||'');
    g.set('lab_plots',!!data.science);
    const result=engine.runPython('run_lab(lab_source, lab_input_text, lab_tracing, lab_dataset, lab_plots)');
    self.postMessage({type:'result',...JSON.parse(result)});
  } catch(e) { self.postMessage({type:'failure',error:String(e)}); }
};
