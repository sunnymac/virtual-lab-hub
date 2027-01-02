import {requireValue,number} from './ui.mjs'
export const cpus=['FCFS','SJF','SRTF','Round Robin','Priority','Preemptive priority']
export const disks=['FCFS','SSTF','SCAN','C-SCAN','LOOK','C-LOOK']
export const fits=['First fit','Best fit','Worst fit']
export const paging=['FIFO','LRU']
const total=a=>a.reduce((x,y)=>x+y,0)
function valid(a,limit,min=0,max=9999){
  requireValue(a.length>0&&a.length<=limit,`Enter 1–${limit} numbers.`)
  for(const n of a)number(n,min,max)
}

export function cpu(policy,rows,quantum=2){
  requireValue(cpus.includes(policy)&&rows.length>0&&rows.length<=10,'Use 1–10 processes.')
  quantum=number(quantum,1,100)
  const jobs=rows.map(([id,a,b,p],i)=>{
    requireValue(/^[A-Za-z0-9_-]{1,8}$/.test(id)&&id!=='Idle','Use a short, unique ID other than Idle.')
    return {id,a:number(a,0,100),b:number(b,1,60),p:number(p,0,99),left:+b,i}
  })
  requireValue(new Set(jobs.map(j=>j.id)).size===jobs.length,'Use different process IDs.')
  const rr=policy==='Round Robin',pre=['SRTF','Preemptive priority'].includes(policy)
  const key=j=>policy==='SJF'?j.b:policy==='SRTF'?j.left:policy.toLowerCase().includes('priority')?j.p:j.a
  const order=(x,y)=>key(x)-key(y)||x.a-y.a||x.i-y.i
  const steps=[],queue=[]
  let running=null,slice=0,finished=0,previous=null
  for(let t=0;finished<jobs.length;t++){
    const arrivals=jobs.filter(j=>j.a===t)
    queue.push(...arrivals)
    const expired=rr&&running&&slice===quantum
    if(running&&(expired||pre)){queue.push(running);running=null}
    if(!rr)queue.sort(order)
    if(!running){running=queue.shift();slice=0}
    const old=previous, switched=old&&running&&old!==running
    const event=switched?(old.left?'Preemption':'Switch')+' '+old.id+' → '+running.id:expired?'New time slice':running?'Run '+running.id:'Idle'
    if(running){
      running.start??=t
      slice++;running.left--
      if(!running.left){
        running.end=t+1;running.turn=running.end-running.a;running.wait=running.turn-running.b
        running.response=running.start-running.a;finished++
      }
    }
    steps.push({t:t+1,id:running?.id||'Idle',event,arrivals:arrivals.map(j=>j.id),queue:queue.map(j=>j.id),
      done:jobs.filter(j=>j.end).map(j=>j.id),left:jobs.map(j=>j.left),slice:rr&&running?quantum-slice:null})
    previous=running
    if(!running?.left)running=null
  }
  const averages=['wait','turn','response'].map(k=>total(jobs.map(j=>j[k]))/jobs.length)
  return {steps,jobs,averages}
}

export function allocate(policy,blocks,requests){
  valid(blocks,16,1);valid(requests,24,1)
  requireValue(fits.includes(policy),'Choose a placement policy.')
  const free=blocks.slice(),steps=[]
  for(const size of requests){
    const candidates=free.flatMap((n,i)=>n>=size?[i]:[])
    if(policy!==fits[0])candidates.sort((a,b)=>(free[a]-free[b])*(policy===fits[1]?1:-1)||a-b)
    const block=candidates[0]
    if(block!==undefined)free[block]-=size
    steps.push({size,block,candidates,free:[...free],remaining:total(free),used:total(blocks)-total(free),
      fragmented:block===undefined&&total(free)>=size})
  }
  return {steps,failures:steps.filter(s=>s.block===undefined).length,...steps.at(-1)}
}

export function pages(policy,refs,count){
  valid(refs,48);count=number(count,1,8)
  requireValue(paging.includes(policy),'Select FIFO or LRU.')
  const frames=[],order=[],steps=[]
  let faults=0
  for(const page of refs){
    const hit=frames.includes(page)
    let victim
    if(!hit){
      faults++
      if(frames.length===count){victim=order.shift();frames[frames.indexOf(victim)]=page}
      else frames.push(page)
    }else if(policy==='LRU')order.splice(order.indexOf(page),1)
    if(!hit||policy==='LRU')order.push(page)
    steps.push({page,hit,faults,victim,frames:[...frames],order:[...order]})
  }
  return {steps,faults,hits:refs.length-faults}
}

export function disk(policy,queue,head,low,high,direction){
  low=number(low);high=number(high,low+1);head=number(head,low,high)
  valid(queue,32,low,high)
  requireValue(disks.includes(policy)&&['Up','Down'].includes(direction),'Check policy and direction.')
  const pending=queue.slice(),steps=[],served=[]
  const initial=head
  let distance=0,sign=direction==='Up'?1:-1
  function move(to,action='Serve'){
    const delta=Math.abs(to-head)
    if(action==='Serve'){pending.splice(pending.indexOf(to),1);served.push(to)}
    distance+=delta
    steps.push({from:head,to,delta,distance,action,pending:pending.slice(),served:served.slice(),sign})
    head=to
  }
  while(pending.length){
    if(policy==='FCFS')move(pending[0])
    else if(policy==='SSTF')move(pending.reduce((a,b)=>Math.abs(a-head)<=Math.abs(b-head)?a:b))
    else{
      const ahead=pending.filter(x=>(x-head)*sign>=0).sort((x,y)=>(x-y)*sign)
      if(ahead.length){move(ahead[0]);continue}
      const edge=sign===1?high:low
      if(policy.endsWith('SCAN')&&head!==edge)move(edge,'Boundary')
      if(policy.startsWith('C-')){
        const target=policy==='C-SCAN'?(sign===1?low:high):sign===1?Math.min(...pending):Math.max(...pending)
        move(target,'Return')
      }else{sign*=-1;move(head,'Reverse')}
    }
  }
  return {steps,distance,served,initial,average:distance/queue.length}
}
