(()=>{
 if(location.hostname!=='sunnymac.github.io'||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.__vlhAnalyticsLoaded)return;
 window.__vlhAnalyticsLoaded=true;
 const script=document.createElement('script');
 script.src='https://gc.zgo.at/count.js';
 script.dataset.goatcounter='https://sunnymac.goatcounter.com/count';
 script.dataset.goatcounterSettings=JSON.stringify({no_onload:true});
 let last;
 function record(){
  const path=location.pathname.replace(/index\.html$/,'');
  const lab=window.VLH_CATALOG?.find(l=>path.includes('/labs/'+l.id+'/'));
  const hash=lab?.items.some(x=>x.path===location.hash)?location.hash.slice(1):'';
  const key=path+hash;
  if(key!==last&&window.goatcounter?.count){last=key;window.goatcounter.count({path:key,title:document.title,referrer:''})}
 }
 script.onload=record;addEventListener('hashchange',record);document.head.append(script);
})();
