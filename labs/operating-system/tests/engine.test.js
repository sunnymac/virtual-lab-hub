const assert = require('node:assert/strict')
const fs = require('node:fs')

async function check() {
  const {cpu,cpus,allocate,fits,pages,paging,disk,disks} = await import('../engines.mjs')
  const {lessons,questions,vivas,manual} = await import('../content.mjs')
  const {examples} = await import('../shell.mjs')
  const data = [['A',0,5,3],['B',1,2,2],['C',2,1,1]]
  // One symbol per tick. Expected times are derived from hand-drawn timelines.
  const traces = ['AAAAABBC','AAAAACBB','ABBCAAAA','AABBCAAA','AAAAACBB','ABCBAAAA']
  for (const [i,policy] of cpus.entries()) {
    const result = cpu(policy,data,2)
    assert.equal(result.steps.map(t=>t.id).join(''), traces[i])
    for(const j of result.jobs){
      const ct=traces[i].lastIndexOf(j.id)+1, rt=traces[i].indexOf(j.id)-j.a
      assert.deepEqual([j.end,j.turn,j.wait,j.response],[ct,ct-j.a,ct-j.a-j.b,rt])
    }
    assert.deepEqual(cpu(policy,[['B',1,1,1],['A',1,1,1]],1).steps.map(x=>x.id),['Idle','B','A'])
    assert.throws(()=>cpu(policy,[['X',0,0,1]],2))
    assert.throws(()=>cpu(policy,[...data,data[0]],2))
  }
  assert.deepEqual(cpu('Round Robin',data,2).steps[2].queue,['C','A'])
  // Reconcile the worked example with the independent Gantt intervals above.
  for(const [policy,waits] of [['FCFS',[0,4,5]],['SJF',[0,5,3]]]){
    const result=cpu(policy,data)
    const mean=waits.reduce((sum,w)=>sum+w,0)/waits.length
    assert.deepEqual(result.jobs.map(j=>j.wait),waits)
    assert.equal(result.averages[0],mean)
    assert(lessons[6][5].includes(mean.toFixed(2)),policy+' mean missing in practical 7')
  }
  assert.equal(cpu('SRTF',[['A',0,6,1],['B',2,4,1]]).jobs[0].end,6)
  for(const q of [0,-1,''])assert.throws(()=>cpu('Round Robin',data,q))
  const holes=[100,500,200,300,600],sizes=[212,417,112,426]
  const placements=[[1,4,1,undefined],[3,1,2,4],[4,1,4,undefined]]
  for(const [i,policy] of fits.entries()){
    const r=allocate(policy,holes,sizes)
    assert.deepEqual(r.steps.map(x=>x.block),placements[i])
    assert.equal(r.used+r.remaining,1700)
    assert.equal(allocate(policy,[40,60],[80]).fragmented,true)
    assert.deepEqual(allocate(policy,[100],[30,70,1]).free,[0])
    assert.equal(allocate(policy,[100],[101]).fragmented,false)
    assert.throws(()=>allocate(policy,[-1],[1]))
  }
  const refs=[1,2,3,4,1,2,5,1,2,3,4,5]
  for(const [i,policy] of paging.entries()){
    assert.deepEqual([3,4].map(f=>pages(policy,refs,f).faults),[[9,10],[10,8]][i])
    assert.equal(pages(policy,[1,2,1,3],2).steps[3].victim,i+1)
    assert.equal(pages(policy,[0,0,0],1).hits,2)
    assert.throws(()=>pages(policy,[],1))
    assert.throws(()=>pages(policy,[0],0))
  }
  const requests=[98,183,37,122,14,124,65,67]
  for(const [i,policy] of disks.entries()){
    assert.deepEqual(['Up','Down'].map(dir=>disk(policy,requests,53,0,199,dir).distance),
      [[640,640],[236,236],[331,236],[382,386],[299,208],[322,326]][i])
    const r=disk(policy,[0,0,99],0,0,99,'Up')
    assert.deepEqual(r.served,[0,0,99])
    assert.equal(r.distance,99)
    assert.throws(()=>disk(policy,[],0,0,99,'Up'))
    assert.throws(()=>disk(policy,[100],0,0,99,'Up'))
    assert.throws(()=>disk(policy,[0],0,0,0,'Down'))
  }
  assert.deepEqual(disk('SSTF',[60,40,39],50,0,99,'Up').served,[60,40,39])
  for(const set of [lessons,questions,vivas])assert.equal(set.length,15)
  assert.equal(new Set(questions.flat().map(q=>q[0])).size,150)
  for(let i=0;i<15;i++){
    assert.equal(lessons[i].length,15)
    assert.equal(vivas[i].length,5)
    assert.equal(questions[i].length,10)
    for (const q of questions[i]){
      assert.equal(q.length,5)
      assert.equal(new Set(q.slice(1,4)).size,3)
      assert(q[4].length>14)
    }
  }
  assert.equal(manual.length,24)
  for(const [i,set] of examples.entries())for(const name of set)
    assert(fs.existsSync('samples/'+name+(i===6?'.c':'.sh')))
  console.log('PASS Operating System traces, metrics, bounds and assessment structure')
}
check().catch(e=>{console.error(e);process.exitCode=1})
