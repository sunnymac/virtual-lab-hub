/* Virtual Lab Hub — privacy-friendly visit analytics. No credentials required. */
(()=>{
  'use strict';
  if(window.__vlhAnalyticsLoaded) return;
  window.__vlhAnalyticsLoaded=true;
  const host='https://sunnymac.goatcounter.com';
  const repo=location.pathname.split('/')[1];
  const root='/'+repo+'/';
  const isHub=repo==='virtual-lab-hub';
  if(location.hostname!=='sunnymac.github.io'||!repo) return;
  const rules={
    'Cpp_Programming_Virtual_Lab': /^(?:(?:experiment|visual|project)\/[0-9]+|learn|labs|play|practice|debug|projects|exam|progress|resources)$/,
    'data-structures-and-algorithms-virtual-lab': /^(?:p\/[0-9]+|v\/[a-zA-Z0-9_-]+|practicals|concepts|visualizers|playground|resources|faculty)$/,
    'database-management-systems-virtual-lab': /^(?:p\/[0-9]+|[a-z]\/[a-zA-Z0-9_-]+|practicals|experiments|playground|resources)$/,
    'Cyber_Security_Virtual_Lab': /^(?:practical\/[0-9]+|practicals|resources|about)$/,
    'blockchain-technology-virtual-lab': /^(?:(?:p|s)\/[a-zA-Z0-9_-]+|practicals|resources|playground)$/,
    'internet-of-things-virtual-lab': /^(?:p(?:[1-9]|10)|m[1-6]|workbench|practicals|projects)$/
  };
  const fopSections=/^(?:practical-1|aim|concepts|algorithm|example|code|simulation|playground|mistakes|quiz|viva|finish)$/;
  function path(){
    const raw=location.pathname;
    // Strip query parameters, normalize index.html; do not send arbitrary anchor text.
    if(raw!==root && raw!==root+'index.html' && raw!==root.slice(0,-1)) return raw.replace(/\/index\.html$/, '/');
    const h=location.hash.slice(1).split('?')[0];
    if(repo==='Fundamentals_of_Programming_Virtual_Lab' && fopSections.test(h)) return root+'practical-1';
    if(rules[repo] && rules[repo].test(h)) return root+h;
    return root;
  }
  const privacy=()=>navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl===true;
  let last='', timer=0, display, cache=new Map();
  function text(label){const s=document.createElement('span');s.textContent=label;return s;}
  function getCount(key,node){
    if(cache.has(key)){node.textContent=cache.get(key);return;}
    if(privacy()){node.textContent='Not shown';return;}
    fetch(host+'/counter/'+encodeURIComponent(key)+'.json',{credentials:'omit',referrerPolicy:'no-referrer'})
      .then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()})
      .then(d=>{if(!['number','string'].includes(typeof d.count)||!/^[\d\s,.\u00a0\u202f]+$/.test(String(d.count)))throw Error('Invalid count');const v=typeof d.count==='number'?d.count.toLocaleString('en-IN'):d.count;cache.set(key,v);node.textContent=v;})
      .catch(()=>{node.textContent='Not available yet';});
  }
  function show(){
    if(path()!==root){if(display)display.hidden=true;return;}
    if(!display||!display.isConnected){
      const footer=document.querySelector('footer.vlh-footer')||document.querySelector('footer');
      if(!footer)return;
      display=document.createElement('div');display.className='vlh-analytics';
      const style=document.createElement('style');style.textContent='.vlh-analytics{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.5rem 1.4rem;padding:.85rem 1rem;margin:.6rem auto 0;border-top:1px solid currentColor;font-size:.85rem;line-height:1.5;text-align:center}.vlh-analytics[hidden]{display:none!important}.vlh-analytics strong{font-weight:700;font-variant-numeric:tabular-nums}.vlh-analytics a{color:inherit;text-decoration:underline}.vlh-analytics-note{flex-basis:100%;font-size:.76rem;opacity:.85}';
      if(!document.getElementById('vlh-analytics-css')){style.id='vlh-analytics-css';document.head.append(style);}
      const add=(label,key)=>{const group=text(label+': ');const n=document.createElement('strong');n.textContent='Loading…';group.append(n);display.append(group);getCount(key,n);};
      add(isHub?'Hub homepage visits':'Lab homepage visits',root);
      if(isHub)add('Recorded visits across all tracked pages','TOTAL');
      const note=document.createElement('div');note.className='vlh-analytics-note';note.append('Counts are approximate and may be delayed. Privacy-friendly analytics by ');const a=document.createElement('a');a.href='https://www.goatcounter.com/help/privacy';a.textContent='GoatCounter';a.target='_blank';a.rel='noopener noreferrer';note.append(a,'.');display.append(note);footer.append(display);
    }
    display.hidden=false;
  }
  function track(){
    show();
    const p=path();
    if(privacy()||p===last||!window.goatcounter||typeof window.goatcounter.count!=='function')return;
    last=p;
    window.goatcounter.count({path:p,title:document.title,referrer:''});
  }
  function schedule(){clearTimeout(timer);timer=setTimeout(track,120);}
  function init(){
    show();
    window.addEventListener('hashchange',schedule);
    window.addEventListener('popstate',schedule);
    if(privacy())return;
    const tag=document.createElement('script');tag.async=true;
    tag.src='https://gc.zgo.at/count.js';tag.dataset.goatcounter=host+'/count';
    tag.dataset.goatcounterSettings=JSON.stringify({no_onload:true});
    tag.addEventListener('load',schedule);document.head.append(tag);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
