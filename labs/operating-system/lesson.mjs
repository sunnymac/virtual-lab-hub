import {$,esc,field,button,select,detail,flow,table} from './ui.mjs'
import {workspace} from './workspace.mjs'
import {algorithm} from './algorithms.mjs'
import {shell,names} from './shell.mjs'
import {docker} from './docker.mjs'
import {guide,quiz,commands} from './study.mjs'
import {walkthrough} from './walkthrough.mjs'
const lab=window.VLH_CATALOG.find(l=>l.id==='operating-system')
const n=Number(document.body.dataset.number)
const groups=['Linux fundamentals','Shell programming','Process management','CPU scheduling','Memory management','Disk and I/O management','Virtualization']
const category=i=>groups[[1,5,6,9,11,14,15].findIndex(end=>i<=end)]
function home(){
  document.querySelector('.intro-os').insertAdjacentHTML('beforeend',
    '<div class="os-stack" aria-label="Operating system layers"><span>Shell</span><span>C program</span><b>Linux kernel</b><span>CPU</span><span>Memory</span></div>')
  let done=[]
  try{done=JSON.parse(localStorage.getItem('vlh:v2:progress')).done}catch{}
  const complete=item=>done?.includes('operating-system:'+item.id)
  const total=lab.items.length,finished=lab.items.filter(complete).length
  $('lab').innerHTML=`<section class="panel welcome"><div><h2>Begin with the terminal</h2><p>Learn to work with files, write scripts and follow a process through Linux. Use the same data to compare scheduling policies and explain why their results differ.</p>
  <div class="bar"><a class="primary" href="practical-1.html#workspace">Open Linux workspace →</a><a href="practical-1.html">Start practical 1</a></div></div>
  <div><strong>${finished} of ${total} practicals complete</strong><progress max="${total}" value="${finished}" aria-label="Practical progress"></progress>
  ${detail('Getting started','<ol><li>Choose a practical and change a sample value. Step once, predict the next state, then play.</li><li>Open Linux workspace for real execution. Start Linux, wait for the prompt and type pwd. Edit the starter and choose Run or Compile and Run.</li><li>Export files before leaving. Use Guide for worked answers, then try Quiz and Viva. Mark complete when ready. Progress stays in this browser.</li></ol>')}</div></section>
  <div class="bar"><h2>Practicals</h2>${field('filter','Find a practical','','search')}${select('category','Topic',['All topics',...groups])}</div>
  <div id="cards" class="vh vh-grid"></div>`
  function update(){
    $('cards').innerHTML=lab.items.filter(x=>
      (!$('category').selectedIndex||category(+x.id)===$('category').value)&&
      [x.title,x.description,x.keywords].join(' ').toLowerCase().includes($('filter').value.toLowerCase().trim()))
      .map(x=>`<a class="vh-tile" href="${x.path}"><small>${x.id.padStart(2,'0')} · ${category(+x.id)}</small><strong>${esc(x.title)}</strong><span>${esc(x.description)}</span><b>${complete(x)?'✓ Complete':+x.id<5?'Beginner':+x.id<12?'Intermediate':'Applied'} →</b></a>`).join('')||'<p>No match. Try a shorter term.</p>'
  }
  $('filter').oninput=$('category').onchange=update;update()
}
function lesson(){
  const tabs={experiment:n===15?'Docker Simulation':'Simulation',...(n<15?{workspace:'Linux workspace'}:{}),guide:'Lab guide',quiz:'Quiz',viva:'Viva'}
  $('lab').innerHTML=`<nav class="bar views" aria-label="Practical sections">${Object.entries(tabs).map(([id,title])=>`<button aria-controls="${id}" id="view-${id}">${title}</button>`).join('')}</nav>`+
    Object.keys(tabs).map(id=>`<section class="panel" id="${id}" hidden></section>`).join('')
  let pause=()=>{},studio
  function view(id){
    for(const key of Object.keys(tabs)){
      $(key).hidden=key!==id
      $('view-'+key).setAttribute('aria-pressed',key===id)
    }
    if(id!=='experiment')pause()
    if(id==='workspace')studio?.paint()
  }
  for(const id in tabs)$('view-'+id).onclick=()=>view(id)
  guide(n)
  quiz(n)
  if(n===15)docker($('experiment'))
  else{
    studio=workspace($('workspace'))
    $('status').insertAdjacentHTML('beforebegin',walkthrough(n))
    const early=n<=6
    $('experiment').innerHTML=`<div class="bar"><h2>${early?'Guided model':'Algorithm workbench'}</h2>
    ${early?select('exercise','Sub-experiment',names(n)):''}${button('code','Open '+(n<6?'shell':'C')+' editor →')}</div>
    <div id="hint"></div><div class="workbench"><div id="inputs"></div><div>
    <div class="bar controls">${button('play','Start',true)}${button('back','Previous step')}${button('step','Step')}${button('pause','Pause')}${button('reset','Reset')}${select('speed','Speed',['1×','2×','4×','0.5×'])}</div>
    <output id="position" aria-live="polite"></output><div id="frame"></div></div></div>
    <div id="prediction"></div><div id="result"></div><div id="comparison"></div>`
    if(n===1)commands(s=>{view('workspace');studio.insert(s)})
    let task,current,index=0,timer,version=0,loaded=''
    const a=$('inputs')
    // Share pending reads and reuse the original starter on reset, never the student's edits.
    const starters=new Map()
    function starterSource(file){
      if(!starters.has(file)){
        const source=fetch('samples/'+file).then(r=>{
          if(!r.ok)throw Error('Starter could not load.')
          return r.text()
        }).then(text=>text.replaceAll('\r\n','\n')).catch(error=>{
          starters.delete(file)
          throw error
        })
        starters.set(file,source)
      }
      return starters.get(file)
    }
    pause=()=>{clearInterval(timer);timer=null;$('pause').disabled=true;$('play').textContent=index>0&&index<current?.steps.length-1?'Resume':'Start'}
    function draw(){
      const last=current.steps.length-1
      $('position').textContent='Step '+(index+1)+' of '+(last+1)
      $('play').disabled=last===0
      $('frame').innerHTML=current.draw(index)
      $('back').disabled=index===0;$('step').disabled=index===last;$('pause').disabled=!timer
      if(index===last)pause()
    }
    async function change(){
      pause();index=0
      const id=++version
      try{
        current=task()
        const g=current.guide
        $('hint').innerHTML=g?`<p>${esc(g[1])}</p>${detail('Explain this code','<p><strong>Expected with starter inputs</strong> · '+esc(current.expected)+'</p><p>'+esc(g[2])+'</p><strong>Modify it</strong><p>'+esc(g[3])+'</p>')}`:'<p>Step through decisions or play the full run. Changing inputs recalculates the trace and updates standard input in the C editor.</p>'
        $('result').innerHTML=`<h3>Computed ${early?'model':'full run'}</h3><p>${esc(current.summary)}</p>`
        if(current.prediction){
          const [question,answer,tip]=current.prediction
          $('prediction').innerHTML='<div class="bar">'+field('guess',esc(question),'','number')+
            button('check-guess','Check prediction')+'<output id="evaluation" aria-live="polite"></output></div>'
          $('check-guess').onclick=()=>{
            const value=$('guess').value
            $('evaluation').textContent=!value?'Enter your prediction.':Number(value)===answer?
              'Correct for this run. '+tip:'Try again. '+tip
          }
        }
        $('comparison').innerHTML=current.compare||''
        if(current.pipeline){
          $('insert-pipe').onclick=()=>{view('workspace');studio.insert(current.pipeline)}
          $('insert-mode').onclick=()=>{view('workspace');studio.insert(current.permissions)}
        }
        if(Object.keys(current.fixtures||{}).length||current.omitted?.length){
          $('result').insertAdjacentHTML('beforeend',button('fixtures','Send sample files to Linux')+'<p class="muted">Start Linux first, then send these inputs to replace the matching guest samples. Terminal changes are separate from this preview.</p>')
          $('fixtures').onclick=()=>{view('workspace');studio.fixtures(current.fixtures,current.omitted)}
        }
        $('play').disabled=false;$('code').disabled=false;draw()
        if(current.file!==loaded){
          const source=await starterSource(current.file)
          if(id!==version)return
          loaded=current.file
          studio.example(loaded,source,current.args||'',current.input||'')
        }else studio.inputs(current.args||'',current.input||'')
      }catch(e){
        if(id!==version)return
        current=null
        $('position').textContent=e.message
        for(const k of ['frame','comparison','result','prediction'])$(k).replaceChildren()
        for(const k of ['play','back','step','code'])$(k).disabled=true
      }
    }
    function setup(){
      task=early?shell(n,a,$('exercise').selectedIndex):algorithm(n,a,change)
      change()
    }
    a.oninput=change
    if(early)$('exercise').onchange=setup
    $('code').onclick=()=>view('workspace')
    $('step').onclick=()=>{pause();index++;draw()}
    $('back').onclick=()=>{pause();index--;draw()}
    $('pause').onclick=pause
    document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
    $('reset').onclick=()=>{if(early)$('exercise').selectedIndex=0;$('speed').selectedIndex=0;setup()}
    $('play').onclick=()=>{
      pause()
      if(index===current.steps.length-1)index=0
      timer=setInterval(()=>{index++;draw()},[850,425,212,1700][$('speed').selectedIndex])
      draw()
    }
    $('speed').onchange=()=>{if(timer)$('play').click()}
    setup()
  }
  view(location.hash==='#workspace'&&n<15?'workspace':'experiment')
}
if(n)lesson()
else {
  home()
  addEventListener('pageshow',e=>{if(e.persisted)home()})
}
