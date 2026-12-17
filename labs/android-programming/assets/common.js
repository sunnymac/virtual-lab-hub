'use strict';
const STORE='android-lab-pilot-v1';
const storage={read(k,d){try{return JSON.parse(localStorage.getItem(STORE+'-'+k))??d}catch{return d}},write(k,v){try{localStorage.setItem(STORE+'-'+k,JSON.stringify(v));return true}catch{return false}}};
const $=id=>document.getElementById(id);
const names=['Hello World using string resources','Android Activity Lifecycle','Button Click Events (three methods)','Arithmetic Operations','Custom Toast & Dialog Box','Explicit Intent','Implicit Intent','UI Controls','SQLite Database','SMS Sending','Plotting a Location on Google Maps','GPS Tracking','Student ListView with Database Helper','Custom ListView with Images and Text','AsyncTask and modern background tasks','SharedPreferences','Session Management using SharedPreferences','Student CRUD using Fragment and Database Helper','Playing Audio','Playing Video','WebView','URLConnection and Web Services','Notifications'];
function prefs(){document.body.classList.toggle('dark',storage.read('dark',false));document.body.classList.toggle('faculty',storage.read('faculty',false));$('theme').textContent=document.body.classList.contains('dark')?'Light mode':'Dark mode';$('faculty').textContent=document.body.classList.contains('faculty')?'Exit faculty mode':'Faculty mode'}
$('theme').onclick=()=>{storage.write('dark',!document.body.classList.contains('dark'));prefs()};$('faculty').onclick=()=>{storage.write('faculty',!document.body.classList.contains('faculty'));prefs()};prefs();

function lessonProgress(n){return storage.read(n===1?'progress':'progress-'+n,{})}
if($('directory')){const render=()=>{const q=$('search').value.trim().toLowerCase();$('directory').replaceChildren();names.forEach((n,i)=>{if(!(`${i+1} ${String(i+1).padStart(2,'0')} ${n}`).toLowerCase().includes(q))return;const a=document.createElement('article');a.className='available';const t=document.createElement('span');t.className='tag';t.textContent='PRACTICAL '+String(i+1).padStart(2,'0');const h=document.createElement('h3');h.textContent=n;const p=document.createElement('p');p.textContent=lessonProgress(i+1).complete?'Completed · revisit anytime.':'Interactive simulation, source code and self-assessment.';const l=document.createElement('a');l.className='btn primary';l.href='practical-'+(i+1)+'.html';l.textContent='Open lesson →';a.append(t,h,p,l);$('directory').append(a)});if(!$('directory').children.length)$('directory').textContent='No matching practicals.'};$('search').oninput=render;render();$('completion').textContent=names.filter((_,i)=>lessonProgress(i+1).complete).length+' / 23'}

/* Virtual Lab Hub analytics loader (also used on standalone practicals). */
;(()=>{
  if(location.hostname!=='sunnymac.github.io'||window.__vlhAnalyticsLoaded||document.querySelector('script[data-vlh-analytics]'))return;
  const tag=document.createElement('script');tag.dataset.vlhAnalytics='';tag.defer=true;
  tag.src='/'+location.pathname.split('/')[1]+'/vlh-analytics.js';document.head.append(tag);
})();
