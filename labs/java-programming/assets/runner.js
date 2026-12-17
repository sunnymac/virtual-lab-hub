(()=>{'use strict';
const base=new URL('./',document.baseURI);
function start(data,onStatus){
 let worker=null,controller=new AbortController(),timer=null,finished=false,session=null,job=globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random(),rejectRun;
 const local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)&&location.protocol.startsWith('http');
 function cleanup(){clearTimeout(timer);worker?.terminate();controller.abort();}
 const promise=new Promise(async(resolve,reject)=>{rejectRun=reject;
  const end=(err,value)=>{if(finished)return;finished=true;cleanup();err?reject(err):resolve(value);};
  try{
   if(location.protocol==='file:')throw Error('Opening index.html directly supports lessons only. To run Java, launch start-lab.bat (Windows) or python local_server.py. Alternatively deploy with GitHub Actions as described in README.');
   if(local){try{let r=await fetch(new URL('api/session',base),{signal:controller.signal,cache:'no-store'});if(r.ok){let v=await r.json();if(v.engine==='local-jdk')session=v.token;}}catch(e){if(finished)return;}}
   if(finished)return;
   if(session){onStatus('Compiling and running with your local JDK…');timer=setTimeout(()=>{cancelLocal();end(Error('Local execution timed out.'));},45000);let r=await fetch(new URL('api/run',base),{method:'POST',headers:{'Content-Type':'application/json','X-Lab-Token':session},body:JSON.stringify({...data,job}),signal:controller.signal});let v=await r.json();if(!r.ok)throw Error(v.error||'Local compiler request failed');end(null,v);return;}
   let check=await fetch(new URL('runtime/java-web.js',base),{method:'HEAD',signal:controller.signal});if(!check.ok||check.headers.get('content-type')?.includes('text/html'))throw Error('The browser JVM is not installed. Deploy via the included GitHub Actions workflow (Settings → Pages → GitHub Actions), or use the local JDK launcher.');
   if(finished)return;worker=new Worker(new URL('assets/java-worker.js',base));timer=setTimeout(()=>end(Error('Browser Java execution timed out (120 seconds).')),120000);
   worker.onmessage=({data:m})=>{if(m.type==='status')onStatus(m.text);if(m.type==='result')end(null,m.result);if(m.type==='error')end(Error(m.text));};worker.onerror=e=>end(Error(e.message||'Browser JVM worker failed.'));worker.postMessage(data);
  }catch(e){end(e);}
 });
 function cancelLocal(){if(session)fetch(new URL('api/stop',base),{method:'POST',headers:{'Content-Type':'application/json','X-Lab-Token':session},body:JSON.stringify({job}),keepalive:true}).catch(()=>{});}
 return {promise,stop(){if(finished)return;finished=true;cancelLocal();cleanup();rejectRun(Error('Stopped'));}};
}
window.JavaLabRunner={start};
})();
