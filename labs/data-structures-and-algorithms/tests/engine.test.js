const assert=require('node:assert/strict');global.window=global;require('../assets/data.js');require('../assets/engine.js');
function go(k,changes={}){let c=DSA.configs[k],f=Object.fromEntries(c.fields.map(x=>[x.key,x.value]));return DSA.run(k,{...f,...changes});}
for(let k of Object.keys(DSA.configs)){if(k==='benchmark')continue;assert(go(k).length,k);}
assert.equal(go('max').at(-1).msg,'Highest marks = 90');assert.throws(()=>go('max',{a:'1,2'}));
assert.match(go('stack',{a:'1,2,3,4,5',cmd:'push 6'}).at(-1).msg,/Overflow/);assert.match(go('stack',{a:'',cmd:'pop'}).at(-1).msg,/Underflow/);
assert.match(go('list',{a:'1,2',cmd:'insert 2 3; remove 1; search 3'}).at(-1).msg,/position 1/);
assert.equal(go('queue',{a:'1,2,3,4,5',cmd:'dequeue; enqueue 6'}).at(-1).data[0],6);
assert.equal(go('infix').at(-1).output,'AB+CDE/+*FGH*+-');assert.throws(()=>go('infix',{a:'(A+B'}));assert.equal(go('postfix',{a:'9 2 -'}).at(-1).output,'7');assert.equal(go('prefix',{a:'- 9 2'}).at(-1).output,'7');assert.throws(()=>go('postfix',{a:'1 0 /'}));
assert.match(go('hanoi',{a:'4'}).at(-1).msg,/Solved/);assert.match(go('hanoi',{a:'4'}).at(-1).info,/Moves 15/);assert.throws(()=>go('binary',{a:'2,1'}));assert.match(go('linear',{key:'999'}).at(-1).msg,/Not found/);
for(let k of ['bubble','selection','insertion','merge','quick'])for(let a of [[9,2,5,1],[-4,4,0,-4],[1],[5,4,3,2,1]]){let b=a.slice();DSA.sort(k,b);assert.deepEqual(b,a.slice().sort((x,y)=>x-y));}
function height(t){if(!t)return 0;let l=height(t.l),r=height(t.r);assert(Math.abs(l-r)<=1);return 1+Math.max(l,r);}height(go('avl').at(-1).data);
function bt(t){assert(t.keys.length<=3);assert(t.keys.every((x,i)=>i===0||t.keys[i-1]<x));if(t.children.length){assert.equal(t.children.length,t.keys.length+1);t.children.forEach(bt);}}bt(go('btree').at(-1).data);
assert.match(go('prim').at(-1).msg,/weight 11/);assert.match(go('kruskal').at(-1).msg,/weight 11/);assert.match(go('maze').at(-1).msg,/8 moves/);
assert.equal(DSA.benchmark().rows.length,25);assert.equal(LESSONS.length,15);assert.equal(EXT.length,42);for(let e of EXT)assert.equal(EXT_QUIZ[e[0]].length,2);
console.log('PASS: '+Object.keys(DSA.configs).length+' simulator configurations, edge cases, 25 benchmark rows and content mappings.');
