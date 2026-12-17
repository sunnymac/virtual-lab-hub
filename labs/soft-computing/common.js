(function(){const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};window.labStore={get,set};let theme=get('sc2-theme')==='dark'?'dark':'light';const apply=()=>{document.documentElement.dataset.theme=theme;const b=document.getElementById('theme');if(b)b.textContent=theme==='dark'?'Light mode':'Dark mode'};apply();document.getElementById('theme')?.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';set('sc2-theme',theme);apply()});})();

/* Virtual Lab Hub analytics loader (also used on standalone practicals). */
;(()=>{
  if(location.hostname!=='sunnymac.github.io'||window.__vlhAnalyticsLoaded||document.querySelector('script[data-vlh-analytics]'))return;
  const tag=document.createElement('script');tag.dataset.vlhAnalytics='';tag.defer=true;
  tag.src='/'+location.pathname.split('/')[1]+'/vlh-analytics.js';document.head.append(tag);
})();
