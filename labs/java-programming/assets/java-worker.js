/* Real Java compilation/execution through self-hosted java-web. */
self.onmessage=async({data})=>{
  try{
    postMessage({type:'status',text:'Loading browser JDK (first run downloads runtime files from this website)…'});
    const base=new URL('../',self.location.href);
    importScripts(new URL('runtime/java-web.js',base).href);
    await cheerpjInit({runtime:new URL('runtime/',base).href,maxHeap:'256m'});
    postMessage({type:'status',text:'Compiling and executing Java…'});
    const lib=await cheerpjRunLibrary('/app'+new URL('runner/lab-runner.jar',base).pathname);
    const Bridge=await lib.LabRunner;
    const names=Object.keys(data.files);
    const result=String(await Bridge.run(names,names.map(n=>data.files[n]),data.stdin,data.args));
    const cut=result.indexOf('\n');
    if(cut<0)throw Error('Unexpected response from browser JVM');
    postMessage({type:'result',result:{status:result.slice(0,cut),output:result.slice(cut+1),engine:'Browser JVM · java-web'}});
  }catch(e){postMessage({type:'error',text:String(e?.message||e)});}
};
