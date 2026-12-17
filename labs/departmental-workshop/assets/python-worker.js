// Each run uses a new Web Worker and temporary Python namespace/filesystem.
// Pyodide is downloaded only when a learner explicitly runs Python.
self.onmessage=async e=>{
  try{
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
    const py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'});
    postMessage({type:'ready'});
    let lines=e.data.stdin===''?[]:e.data.stdin.replace(/\r\n/g,'\n').split('\n');
    // Input is provided as lines. Do not echo fictional passwords into results.
    py.setStdin({stdin:()=>lines.length?lines.shift():null});
    let outputSize=0;
    const emit=(type,s)=>{s=String(s);outputSize+=s.length;if(outputSize>50000)throw Error('Output limit exceeded');postMessage({type,text:s});};
    py.setStdout({batched:s=>emit('stdout',s)});py.setStderr({batched:s=>emit('stderr',s)});
    await py.runPythonAsync(e.data.code);
    let file=null;try{file=py.FS.readFile('books.txt',{encoding:'utf8'});if(file.length>100000)file=null;}catch{}
    postMessage({type:'done',file});
  }catch(err){postMessage({type:'error',text:String(err)});}
};
