import {$,esc,field,select,button,flow,table,number,numbers} from './ui.mjs'
import {cpu,cpus,allocate,fits,pages,paging,disk,disks} from './engines.mjs'
const val=id=>$(id).value
const preset=[[['A',0,5,3],['B',1,2,2],['C',2,1,1]],[['A',2,3,2],['B',2,1,2],['C',9,2,1]],
  [['Low',0,4,9],...Array.from({length:6},(_,i)=>['H'+i,i,2,1])]]
const label=a=>a.join(', ')||'none'
const fixed=x=>x.toFixed(2)
export function algorithm(n,host,changed){
  const policies=[,,,,,,,cpus.slice(0,2),['SRTF','SJF'],cpus.slice(3),fits,paging,...[0,2,4].map(k=>disks.slice(k,k+2))][n]
  let form='',setup=()=>{},compute
  if(n<=9){
    const presets=['Staggered arrivals','Idle & tied','Priority delay']
    form=select('preset','Dataset',presets.slice(0,n===9?3:2))+button('add','Add process')+
      (n===9?field('quantum','Quantum · 1–100',2):'')+'<div id="jobs"></div><small>Arrival 0–100 · burst 1–60. '+
      (n===9?'Priority 0–99, smaller wins. ':'')+'Ties use arrival then row order.</small>'
    function rows(values){
      $('jobs').innerHTML=values.map((row,i)=>`<div class="bar job">${row.slice(0,n===9?4:3).map((v,j)=>field('job'+i+j,['ID','Arrival','Burst','Priority'][j]+' '+(i+1),v)).join('')}<button type="button" aria-label="Remove process ${i+1}" ${values.length===1?'disabled':''}>Remove</button></div>`).join('')
      for(const [i,b] of [...$('jobs').querySelectorAll('button')].entries())b.onclick=()=>{rows(read().filter((_,j)=>j!==i));changed()}
      $('add').disabled=values.length>=10
    }
    const read=()=>[...document.querySelectorAll('.job')].map(row=>{
      const values=[...row.querySelectorAll('input')].map(x=>x.value)
      if(n!==9)values.push('0') // Common C input format includes an unused rank.
      return values
    })
    setup=()=>{
      rows(preset[0])
      $('preset').onchange=()=>{rows(preset[$('preset').selectedIndex]);changed()}
      $('add').onclick=()=>{
        const a=read()
        let id=1
        while(a.some(row=>row[0]==='P'+id))id++
        rows([...a,['P'+id,0,2,2]]);changed()
      }
    }
    compute=policy=>{
      const data=read(),q=n===9?number(val('quantum'),1,100):2
      const {steps,jobs,averages}=cpu(policy,data,q)
      const compare=policies.map(p=>[p,...cpu(p,data,q).averages.map(fixed)])
      return {steps,file:'cpu.c',input:[cpus.indexOf(policy),jobs.length,q,...data.flat()].join(' '),
        prediction:['When does '+jobs[0].id+' complete?',jobs[0].end,'Find the right edge of its last Gantt segment.'],
        summary:`Mean wait ${fixed(averages[0])} · turnaround ${fixed(averages[1])} · response ${fixed(averages[2])}`,
        draw(i){
          const s=steps[i],segments=[]
          for(const t of steps.slice(0,i+1)){
            const last=segments.at(-1)
            if(last?.id===t.id&&t.event!=='New time slice')last.end=t.t
            else segments.push({id:t.id,start:t.t-1,end:t.t})
          }
          const gantt=segments.map(x=>`<span class="tone${jobs.findIndex(j=>j.id===x.id)%5}" style="flex-grow:${x.end-x.start}">${esc(x.id)}<small>${x.start}–${x.end}</small></span>`).join('')
          return `<h3>CPU · t = ${s.t-1} to ${s.t}</h3><div class="gantt" tabindex="0" role="region" aria-label="Gantt chart">${gantt}</div>
          <p>${esc(s.event)} · arrivals ${esc(label(s.arrivals))}${s.slice===null?'':' · quantum left '+s.slice}</p>`+
          flow(['Ready · '+label(s.queue),'Running · '+s.id,'Completed · '+label(s.done)])+
          table(['ID','Remaining','First start','Completion','Turnaround','Wait','Response'],jobs.map((j,k)=>[j.id,s.left[k],j.start<s.t?j.start:null,...['end','turn','wait','response'].map(key=>j.end<=s.t?j[key]:null)]))
        },compare:table(['Full run','Mean wait','Mean turnaround','Mean response'],compare)}
    }
  }else if(n===10){
    form=field('blocks','Free blocks · KiB','100 500 200 300 600')+field('requests','Process requests · KiB','212 417 112 426')
    compute=policy=>{
      const b=numbers(val('blocks'),1,9999,16),r=numbers(val('requests'),1,9999,24)
      const {steps,used,remaining,failures}=allocate(policy,b,r)
      return {steps,file:'fit.c',input:[fits.indexOf(policy),b.length,r.length,...b,...r].join(' '),
        prediction:['How many requests fail?',failures,'Count requests that cannot fit in a single remaining hole.'],
        summary:`${used} KiB allocated · ${remaining} KiB free · ${failures} failed`,
        draw(i){
          const s=steps[i]
          return `<h3>P${i+1} requests ${s.size} KiB</h3><p>Candidates ${label(s.candidates.map(k=>'B'+(k+1)))} · ${s.block===undefined?s.fragmented?'Failed due to external fragmentation':'Insufficient space':'Choose B'+(s.block+1)}</p>`+
          b.map((x,j)=>`<div class="block">B${j+1} · ${x} KiB<progress aria-label="Allocated in block ${j+1}" max="${x}" value="${x-s.free[j]}"></progress>${x-s.free[j]} used · ${s.free[j]} free</div>`).join('')+
          `<p>Allocated ${s.used} KiB · free ${s.remaining} KiB · largest hole ${Math.max(...s.free)} KiB</p>`+
          table(['Process','Size','Placement'],steps.slice(0,i+1).map((t,k)=>['P'+(k+1),t.size,t.block===undefined?'Failed':'B'+(t.block+1)]))
        },compare:table(['Full run','Allocated','Free','Failed'],fits.map(p=>{const a=allocate(p,b,r);return [p,a.used,a.remaining,a.failures]}))}
    }
  }else if(n===11){
    form=select('preset','Reference example',['Belady · 3 frames','Belady · 4 frames','Locality'])+field('refs','Pages','1 2 3 4 1 2 5 1 2 3 4 5')+field('frames','Frames · 1–8',3)+
      '<details><summary>Translate a virtual address</summary>'+field('address','Virtual byte address',19)+field('size','Page size in bytes',8)+field('mapped-frame','Mapped physical frame',5)+'<output id="translation"></output></details>'
    setup=()=>{$('preset').onchange=()=>{
      $('refs').value=$('preset').selectedIndex===2?'1 2 1 3 1 2 4':'1 2 3 4 1 2 5 1 2 3 4 5'
      $('frames').value=$('preset').selectedIndex===1?4:3;changed()
    }}
    compute=policy=>{
      $('translation').replaceChildren()
      const a=number(val('address')),size=number(val('size'),1),frame=number(val('mapped-frame'))
      $('translation').innerHTML=flow(['Page '+Math.floor(a/size),'Offset '+a%size,'Frame '+frame,'Physical '+(frame*size+a%size)])
      const refs=numbers(val('refs'),0,9999,48),f=number(val('frames'),1,8)
      const {steps,hits,faults}=pages(policy,refs,f)
      const ratio=k=>fixed(100*k/refs.length)+'%'
      return {steps,file:'pages.c',input:[paging.indexOf(policy),f,refs.length,...refs].join(' '),
        prediction:['How many page faults occur?',faults,'Count initial loads as well as replacements.'],
        summary:`${refs.length} references · ${faults} faults (${ratio(faults)}) · ${hits} hits (${ratio(hits)})`,
        draw(i){
          const s=steps[i]
          return `<h3>Page ${s.page} · ${s.hit?'Hit':'Fault'} · ${s.victim!==undefined?'Evict '+s.victim:s.hit?'Already resident':'Use empty frame'}</h3>`+
          flow(Array.from({length:f},(_,j)=>`Frame ${j} · ${s.frames[j]??'empty'}`))+
          `<p>Next victim first · ${s.order.join(' → ')} · ${s.faults} faults so far</p>`+
          table(['Page',...Array.from({length:f},(_,k)=>'F'+k),'Decision','Victim'],steps.slice(0,i+1).reverse().map(t=>[t.page,...Array.from({length:f},(_,k)=>t.frames[k]),t.hit?'Hit':'Fault',t.victim]))
        },compare:table(['Full run','Hits','Faults','Hit ratio','Fault ratio'],paging.map(p=>{const a=pages(p,refs,f);return [p,a.hits,a.faults,ratio(a.hits),ratio(a.faults)]}))}
    }
  }else{
    form=field('queue','Request cylinders','98 183 37 122 14 124 65 67')+field('low','Minimum',0)+field('high','Maximum',199)+field('head','Initial head',53)+(n===12?'':select('direction','Initial direction',['Up','Down']))
    compute=policy=>{
      const q=numbers(val('queue'),0,9999),h=number(val('head')),lo=number(val('low')),hi=number(val('high')),dir=n===12?'Up':val('direction')
      const run=p=>disk(p,q,h,lo,hi,dir)
      const {steps,distance,average}=run(policy)
      const x=v=>50+405*(v-lo)/(hi-lo), y=i=>30+i*220/steps.length
      return {steps,file:'disk.c',input:[disks.indexOf(policy),lo,hi,h,dir==='Up'?1:-1,q.length,...q].join(' '),
        prediction:['How many cylinders will the head travel?',distance,'Add the absolute distance of each leg, including circular returns.'],
        summary:`${distance} cylinders · ${fixed(average)} per request`,
        draw(i){
          const s=steps[i],history=steps.slice(0,i+1)
          const graph=`<svg viewBox="0 0 500 276" role="img" aria-label="Head position by movement, tabulated below">
          <text x="210" y="16">Cylinder</text><text x="34" y="18">${lo}</text><text x="442" y="18">${hi}</text>
          <text transform="translate(19,180)rotate(-90)">Step ↓</text>
          <path d="M50 250V30H455V250" fill="none" stroke="currentColor"/>
          ${q.map(k=>`<path d="M${x(k)} 30V250" stroke="currentColor" opacity=".12"/>`).join('')}
          ${history.map((t,j)=>`<line x1="${x(t.from)}" x2="${x(t.to)}" y1="${y(j)}" y2="${y(j+1)}" stroke="var(--vh-accent)" stroke-width="3" stroke-dasharray="${t.action==='Return'?'6 5':'none'}"/><circle cx="${x(t.to)}" cy="${y(j+1)}" r="4" fill="currentColor"/>`).join('')}
          <text x="${x(s.to)-8}" y="${y(i+1)+18}">${s.to}</text></svg>`
          return `<h3>${s.action} · |${s.to} − ${s.from}| = ${s.delta}</h3>${graph}<p>Head ${s.to} · ${n===12?'queue policy':s.sign===1?'sweep up':'sweep down'} · next ${steps[i+1]?.to??'done'} · moved ${s.distance} cylinders</p>
          <p>Served ${label(s.served)}<br>Pending ${label(s.pending)} · range ${s.pending.length?Math.min(...s.pending)+'–'+Math.max(...s.pending):'empty'}</p>`+
          table(['Action','From','To','Travel','Total'],history.reverse().map(t=>[t.action,t.from,t.to,t.delta,t.distance]))
        },compare:table(['Full run','Movement','Average','Service order'],(n===14?disks:policies).map(p=>{const a=run(p);return [p,a.distance,fixed(a.average),label(a.served)]}))}
    }
  }
  host.innerHTML=select('policy','Algorithm',policies)+form
  setup()
  return ()=>compute(val('policy'))
}
