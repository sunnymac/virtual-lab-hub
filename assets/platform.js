(()=>{
'use strict';
const base=new URL('../',document.currentScript.src), url=s=>new URL(s,base).href;
const repo='https://github.com/sunnymac/virtual-lab-hub', author='<a href="https://github.com/sunnymac" target="_blank" rel="noopener noreferrer">Sanjay Makwana</a>';
const labs=window.VLH_CATALOG, byId=id=>document.getElementById(id), body=document.body, root=document.documentElement;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subject=l=>'labs/'+l.id+'/', current=labs.find(l=>location.pathname.startsWith(new URL(subject(l),base).pathname));
const all=labs.flatMap(l=>l.items.map(x=>Object.assign(x,{lab:l,key:l.id+':'+x.id,href:url(subject(l)+x.path)})));
const index=new Map(all.map(x=>[x.key,x]));
let temporary=false;
function read(k,d){try{let s=localStorage.getItem(k);if(s===null)return d;try{return JSON.parse(s)}catch{return s}}catch{temporary=true;return d}}
function save(k,x){try{localStorage.setItem(k,JSON.stringify(x))}catch{temporary=true;if(byId('vh-warning'))byId('vh-warning').hidden=false}}
const pk='vlh:v2:preferences',sk='vlh:v2:progress', media=matchMedia('(prefers-color-scheme:dark)');
const prefs={theme:'system',large:false,faculty:false,reduce:false,...read(pk,{theme:read('vlh-theme','system')})};
const empty=()=>({version:2,done:[],saved:[],recent:[],visited:[],migrated:[]});
function valid(s){
 if(!s||s.version!==2)return false;
 return ['done','saved','recent','visited','migrated'].every(k=>Array.isArray(s[k])&&s[k].length<=all.length&&new Set(s[k]).size===s[k].length&&s[k].every(v=>index.has(v)));
}
let state=read(sk,null);if(!valid(state))state=empty();
function store(){save(sk,state)}
function legacy(x){
 const n=x.id,get=k=>read(k,{}),has=(k,v)=>{const a=read(k,[]);return Array.isArray(a)&&a.includes(v)};
 switch(x.lab.mark){
 case 'C':return read(n==='1'?'fop01:completed':'fop:done:'+n,false)===true;
 case 'C++':return get('cpplab:completed')?.[n];
 case 'Jv':return get('jvl:done')?.[n];
 case 'Py':return has('pylab:completed',Number(n));
 case 'CS':return has('cyberlab-progress-v1','practical:'+(Number(n)-1));
 case 'DB':return get('dbms-lab-v1')?.done?.[n];
 case 'DS':return get('dsa-lab-v1')?.completed?.[n];
 case 'DW':return get('workshop-lab-v1')?.done?.[n];
 case 'AI':return read(n==='1'?'sc2-complete':'sc3-complete-'+n,'')==='yes';
 case 'AD':return get('android-lab-pilot-v1-progress'+(n==='1'?'':'-'+n))?.complete;
 case 'BC':return has('bclab:completed',n);
 case 'IoT':{let p=get('iotlab:progress')?.[n];return !!(p?.learn&&p.sim&&p.quiz)}
 }
}
function set(k,id,on){state[k]=state[k].filter(y=>y!==id);if(on)state[k].unshift(id)}
for(let x of all)if(!state.migrated.includes(x.key)){if(legacy(x))set('done',x.key,true);state.migrated.push(x.key)}
store();
const link=(p,s)=>'<a href="'+url(p)+'">'+s+'</a>';
function shell(){
 if(byId('vh-top'))return;
 body.insertAdjacentHTML('afterbegin',`<div id="vh-top" class="vh"><a class="vh-skip" href="#vh-content">Skip to content</a><div class="vh-row">
 <a class="vh-logo" href="${base}"><img src="${url('logo.svg')}" width="36" height="36" alt="">Virtual Lab Hub</a>
 <button id="vh-menu" aria-controls="vh-links" aria-expanded="false">Menu</button>
 <div id="vh-links" role="navigation" aria-label="Platform">${link('#directory','All labs')}${link('search/','Search')}${link('dashboard/','Dashboard')}${link('faculty/','Faculty Mode')}<a href="${repo}">GitHub</a><button id="vh-color"></button></div></div>
 <div id="vh-warning" role="status" ${temporary?'':'hidden'}>Storage unavailable. Changes may be lost when you leave this page.</div></div>`);
 byId('vh-menu').onclick=e=>{let on=byId('vh-links').classList.toggle('vh-open');e.target.setAttribute('aria-expanded',on)};
 byId('vh-color').onclick=()=>{prefs.theme=dark()?'light':'dark';apply();if(body.dataset.hub==='dashboard')dashboard()};
 const target=document.querySelector('main')||body;
 const bar=document.createElement('div');bar.id='vh-content';bar.tabIndex=-1;bar.className='vh';
 const h=body.querySelector('header');if(h)h.after(bar);else target.before(bar);
 body.insertAdjacentHTML('beforeend',`<div id="vh-foot" class="vh" role="contentinfo"><div class="vh-row"><span>Virtual Lab Hub · ${author}</span>${link('#directory','All labs')}<a href="${repo}">Star on GitHub</a><a href="${repo}/blob/main/CONTRIBUTING.md">Contribute</a><a href="${repo}/issues">Report an issue</a><a href="${repo}/blob/main/LICENSE">Licenses</a></div></div>`);
}
function dark(){return prefs.theme==='dark'||(prefs.theme==='system'&&media.matches)}
function apply(){
 const d=dark(),f=!!prefs.faculty;
 const nativeTheme=byId('theme'), faculty=document.querySelector('header #faculty,header #present,header #mode');
 if(current&&nativeTheme&&(root.dataset.theme==='dark'||body.classList.contains('dark'))!==d)nativeTheme.click();
 if(current&&faculty&&(body.classList.contains('faculty')||root.classList.contains('faculty')||body.classList.contains('presentation'))!==f)faculty.click();
 root.dataset.theme=d?'dark':'light';body.classList.toggle('dark',d);
 root.classList.toggle('vh-big',!!prefs.large||f);root.classList.toggle('vh-reduce',!!prefs.reduce);
 byId('vh-color').textContent=d?'Light mode':'Dark mode';
 if(faculty)faculty.hidden=true;
 save(pk,prefs);
}
const action=(id,label,on)=>`<button id="${id}" aria-pressed="${on}">${label}</button>`;
const count=l=>l.items.filter(x=>!x.extra).length;
function route(){
 const name=location.pathname.split('/').pop(), hash=location.hash;
 if(!current)return;
 let path=name&&name!=='index.html'?name:hash;
 if(current.mark==='C'&&path.startsWith('#')&&!['#home','#practical-directory'].includes(path))path='#practical-1';
 if(current.mark==='CS'&&hash.startsWith('#practical/'))path='practical-'+hash.split('/')[1]+'.html';
 if(current.mark==='BC')path=path.replace('#s/','#p/');
 return current.items.find(x=>x.path===path);
}
function lesson(remember=true){
 if(!current)return;
 const x=route(),l=current,bar=byId('vh-content'),i=l.items.indexOf(x);
 const home=!x&&['','#home','#practical-directory'].includes(location.hash);
 body.classList.toggle('vlh-home-page',home);
 if(byId('vlh-community'))byId('vlh-community').hidden=!home;
 const heading=x?x.title:document.querySelector('main h1')?.textContent||'';
 document.title=(heading&&heading!==l.title?heading.trim()+' | ':'')+l.title+' | Virtual Lab Hub';
 if(remember&&x){set('recent',x.key,true);state.recent.length=Math.min(12,state.recent.length);set('visited',x.key,true);store()}
 const saved=state.saved.includes(x?.key),done=state.done.includes(x?.key);
 const adj=(j,label)=>l.items[j]?`<a href="${l.items[j].href}">${label}</a>`:'';
 bar.innerHTML=`<div class="vh-row">${link(subject(l),esc(l.title))}<select id="vh-go" aria-label="Choose an activity"><option value="">Choose an activity</option>${l.items.map(y=>`<option value="${y.key}" ${y===x?'selected':''}>${esc(y.id+' · '+y.title)}</option>`).join('')}</select>${x?adj(i-1,'← Previous')+adj(i+1,'Next →')+action('vh-save',saved?'Bookmarked':'Bookmark',saved)+action('vh-done',done?'Completed ✓':'Mark complete',done):''}${action('vh-teach','Faculty Mode '+(prefs.faculty?'on':'off'),prefs.faculty)}</div>`;
 byId('vh-go').onchange=e=>{let y=index.get(e.target.value);if(y)location.assign(y.href)};
 byId('vh-teach').onclick=()=>{prefs.faculty=!prefs.faculty;apply();lesson(false);byId('vh-teach').focus()};
 if(!x)return;
 for(let [id,k,on] of [['vh-save','saved',saved],['vh-done','done',done]])byId(id).onclick=()=>{set(k,x.key,!on);store();lesson(false);byId(id).focus()};
}
const tile=x=>`<a class="vh-tile" href="${x.href}"><small>${esc(x.lab.title)} · ${x.extra?'Extra ':''}${esc(x.id)}</small><strong>${esc(x.title)}</strong><span>${esc(x.description)}</span></a>`;
const grid=items=>'<div class="vh-grid">'+items.join('')+'</div>';
const list=ids=>grid(ids.map(id=>tile(index.get(id))));
const resume=()=>state.recent.length?`<p class="vh-resume">Continue learning · <a href="${index.get(state.recent[0]).href}">${esc(index.get(state.recent[0]).lab.title+' — '+index.get(state.recent[0]).title)} →</a></p>`:'';
function cards(ls,progress=false){return grid(ls.map(l=>{
 const done=l.items.filter(x=>!x.extra&&state.done.includes(x.key)).length;
 return `<a class="vh-tile" href="${url(subject(l))}"><img width="42" height="42" alt="" src="${url('assets/icons/'+l.id+'.svg')}"><small>${esc(l.category)}</small><strong>${esc(l.title)}</strong><span>${esc(l.description)}</span>${progress?`<progress aria-label="${esc(l.title)}" max="${count(l)}" value="${done}"></progress>`:''}<b>${progress?done+' / ':''}${count(l)} activities ${l.items.length>count(l)?' + '+(l.items.length-count(l))+' extras':''} →</b></a>`
}))}
function directory(panel){
 const cats=[...new Set(labs.map(l=>l.category))];
 panel.innerHTML=resume()+`<h1>Search the labs</h1><form id="vh-search"><input type="search" id="vh-q" aria-label="Search subjects and activities" placeholder="Try binary search, SQL joins or fuzzy logic"><select aria-label="Category" id="vh-cat"><option value="">All categories</option>${cats.map(c=>'<option>'+esc(c)+'</option>').join('')}</select><button>Search</button></form><p id="vh-count" role="status"></p><div id="vh-results"></div>`;
 if(body.dataset.hub==='home')panel.querySelector('h1').outerHTML='<h2>Choose your subject</h2>';
 const q=byId('vh-q'),cat=byId('vh-cat');q.value=new URLSearchParams(location.search).get('q')||'';
 function update(){
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9+]+/g,' ').trim(),terms=norm(q.value).split(' ').filter(Boolean).map(s=>s.length>4?s.replace(/s$/,''):s);
  const match=s=>terms.every(t=>norm(s).includes(t)), available=labs.filter(l=>!cat.value||cat.value===l.category);
  const title=l=>l.title+' '+l.mark+' '+l.id+' '+({'DS':'DSA','DB':'DBMS SQL','AD':'Android','AI':'Soft computing'}[l.mark]||'');
  const ls=available.filter(l=>match(title(l)+' '+l.description));
  const items=terms.length?all.filter(x=>available.includes(x.lab)&&match(title(x.lab)+' '+x.title+' '+x.keywords+' '+x.description)):[];
  byId('vh-count').textContent=ls.length+items.length?ls.length+' labs'+(terms.length?' · '+items.length+' activities':''):'No matches. Try a shorter term or change the category.';
  byId('vh-results').innerHTML=cards(ls)+(items.length?'<h2>Activities</h2>'+grid(items.map(tile)):'');
 }
 q.oninput=cat.onchange=update;byId('vh-search').onsubmit=e=>{e.preventDefault();history.replaceState(null,'','?q='+encodeURIComponent(q.value)+'#directory');update()};update();
}
function dashboard(){
 const panel=byId('directory'),primary=all.filter(x=>!x.extra);
 const group=(title,ids)=>ids.length?`<details><summary>${title} (${ids.length})</summary>${list(ids)}</details>`:'';
 panel.innerHTML=`<h1>Student Dashboard</h1><p>Progress stays in this browser. Export a copy to move it to another device. Subject quiz scores and code drafts stay in their original labs.</p>
 ${resume()||'<p>Open an activity to start your learning history.</p>'}
 <h2>${primary.filter(x=>state.done.includes(x.key)).length} of ${primary.length} primary activities complete</h2>
 ${group('Bookmarks',state.saved)}${group('Recently opened',state.recent)}${group('In progress',state.visited.filter(id=>!state.done.includes(id)))}${group('Completed',state.done)}
 <h2>Your labs</h2>${cards(labs,true)}<h2>Display preferences</h2>
 <div class="vh-row"><label>Theme <select id="vh-choice">${['system','light','dark'].map(v=>'<option '+(prefs.theme===v?'selected':'')+'>'+v+'</option>').join('')}</select></label>
 <label><input type="checkbox" id="vh-large" ${prefs.large?'checked':''}> Larger text</label><label><input type="checkbox" id="vh-reduce" ${prefs.reduce?'checked':''}> Reduce motion</label><button id="vh-default">Restore display defaults</button></div>
 <h2>Progress file</h2><div class="vh-row"><button id="vh-export">Export JSON</button><label>Import JSON <input type="file" id="vh-import" accept=".json"></label><button id="vh-reset">Reset hub progress</button></div><p id="vh-message" role="status"></p>`;
 byId('vh-choice').onchange=e=>{prefs.theme=e.target.value;apply()};
 for(const k of ['large','reduce'])byId('vh-'+k).onchange=e=>{prefs[k]=e.target.checked;apply()};
 byId('vh-default').onclick=()=>{Object.assign(prefs,{theme:'system',large:false,reduce:false,faculty:false});apply();dashboard()};
 byId('vh-export').onclick=()=>{let a=document.createElement('a');a.download='hub-progress.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 byId('vh-import').onchange=async e=>{try{
  const file=e.target.files[0];if(!file)return;if(file.size>1000000)throw Error();
  const s=JSON.parse(await file.text());if(!valid(s))throw Error();
  if(confirm('Merge this file into your hub progress?')){for(let k of ['saved','done','visited','recent'])state[k]=[...new Set([...s[k],...state[k]])];state.recent=state.recent.slice(0,12);store();dashboard()}
 }catch{byId('vh-message').textContent='Invalid progress file. Your data has not changed.'}};
 byId('vh-reset').onclick=()=>{if(confirm('Clear hub activity, completion and bookmarks? Original subject records will remain.')){state={...empty(),migrated:all.map(x=>x.key)};store();dashboard()}};
}
function teaching(){
 byId('directory').innerHTML='<h1>Faculty Mode</h1><p>Use larger text for classroom demonstrations. Labs with teaching controls also activate their own demonstration mode. This is a presentation preference and provides no access restrictions.</p>'+action('vh-switch',prefs.faculty?'Turn Faculty Mode off':'Turn Faculty Mode on',prefs.faculty)+'<h2>Choose a lab</h2>'+cards(labs);
 byId('vh-switch').onclick=()=>{prefs.faculty=!prefs.faculty;apply();teaching();byId('vh-switch').focus()};
}
function credit(){
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walk.nextNode()){
  const t=walk.currentNode;
  if(/Sanjay Makw(?:a)?na/i.test(t.data)&&!t.parentElement.closest('script,style,textarea,pre,code,button,option,a,svg'))nodes.push(t);
 }
 for(const t of nodes){
  const fragments=t.data.split(/Sanjay Makw(?:a)?na/ig),frag=document.createDocumentFragment();
  fragments.forEach((v,i)=>{if(i){const a=document.createElement('a');a.href='https://github.com/sunnymac';a.textContent='Sanjay Makwana';frag.append(a)}frag.append(v)});
  t.replaceWith(frag);
 }
}
function start(){
 if(current)body.classList.add("vh-lab");
 shell();apply();lesson();credit();
 let panel=byId('directory');
 if(!current&&panel){panel.classList.add('vh');if(body.dataset.hub==='dashboard')dashboard();else if(body.dataset.hub==='faculty')teaching();else if(body.dataset.hub!=='404.html')directory(panel)}
 document.addEventListener('click',e=>{
  if(e.target.closest('.vh'))return;
  const x=route();if(!x)return;
  const before=!!legacy(x);
  setTimeout(()=>{const after=!!legacy(x);if(before!==after){set('done',x.key,after);store();lesson(false)}},60);
 },true);
 addEventListener('hashchange',()=>{if(current){shell();apply();lesson();credit()}});
 media.addEventListener('change',apply);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&byId('vh-links').classList.contains('vh-open')){byId('vh-menu').click();byId('vh-menu').focus()}});
 document.querySelector('.vh-skip').onclick=e=>{e.preventDefault();byId('vh-content').focus();byId('vh-content').scrollIntoView()};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

// Give keyboard users access to scrollable examples after each subject render.
(()=>{
 function focusExamples(){
  for(const el of document.querySelectorAll('main pre:not([tabindex])')){
   if(el.closest('[aria-hidden="true"], [hidden]'))continue;
   if(el.scrollWidth>el.clientWidth||el.scrollHeight>el.clientHeight||el.closest('.hero-code'))el.tabIndex=0;
  }
 }
 const scan=()=>requestAnimationFrame(focusExamples);
 scan();
 for(const event of ['load','hashchange','resize'])addEventListener(event,scan);
})();
