'use strict';
const assert=require('node:assert/strict'), E=require('../engine.js');
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
assert.deepEqual(E.linear([[1,3],[2,5],[3,7]]),[1,2]);assert.throws(()=>E.linear([[1,2],[1,3]]));close(E.avg([2,4,6]),4);
let w=E.logistic(E.points);assert.ok(E.predict(w,3,2)>.8);assert.ok(E.predict(w,-3,-2)<.2);assert.ok(E.logistic(E.points,1).every(Number.isFinite));
for(let kind of ['linear','rbf']){let m=E.svm(E.points,250,2,kind);assert.ok(m.score(3,2)>0&&m.score(-3,-2)<0);assert.ok(m.support.length>0)}
assert.equal(E.knn(E.points,-3,-2,1,'euclidean').prob,0);assert.equal(E.knn(E.points,3,2,12,'manhattan').prob,.5);
for(let k of [2,4,12])assert.deepEqual(E.folds(E.points,k).flat().sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i));close(E.roc([0,1],[.1,.9]).auc,1);close(E.roc([0,1],[.9,.1]).auc,0);close(E.roc([0,1],[.5,.5]).auc,.5);assert.equal(E.metric([0,1],[.1,.9],.5).accuracy,1);
let net=E.network(4000,.3,4);assert.deepEqual(net.preds.map(p=>+(p[3]>=.5)),[0,1,1,0]);assert.ok(net.loss.at(-1)[1]<net.loss[0][1]);assert.ok(E.network(1,.01,1).loss.every(x=>Number.isFinite(x[1])));
for(let n of [1,30]){let m=E.ensemble(n,42);for(let name of ['base','bag','boost','stack'])assert.ok(m.test.every(p=>{let v=m[name](...p.slice(0,2));return v>=0&&v<=1}))}
let cl=E.kmeans(E.cluster,3,5);close(cl.sse,6);assert.equal(new Set(cl.labels).size,3);for(let link of ['average','complete','single']){let m=E.hierarchical(E.cluster,3,link);assert.equal(new Set(m.labels).size,3);assert.equal(m.merges.length,9)}
for(let method of ['pca','lda']){let m=E.projection(E.points,method);close(Math.hypot(...m.v),1);assert.equal(m.projected.length,12);assert.ok(m.projected.every(x=>Number.isFinite(x[0])))}
console.log('Machine Learning algorithm checks passed.');
assert.deepEqual(E.tokenize('The cat and the cat').counts,[['cat',2]]);
assert.deepEqual(E.tokenize('Cat cat',false,false).counts.map(p=>p[1]),[1,1]);
assert.equal(E.prologDemo(-7,3,'mod',[1,2,3]).value,2);assert.throws(()=>E.prologDemo(1,0,'/',[]));assert.deepEqual(E.prologDemo(2,3,'+',[]).reverse,[]);
assert.deepEqual(E.family([['a','b'],['b','c'],['a','d']],'c','ancestor').matches,['a','b']);assert.deepEqual(E.family([['a','b'],['b','a']],'a','ancestor').matches,['b']);assert.deepEqual(E.family([['a','b'],['a','c']],'b','sibling').matches,['c']);
let walls=[[0,2],[1,2],[2,2],[3,2],[3,3],[3,4]];for(let h of ['manhattan','zero']){let m=E.astar([0,0],[5,5],walls,h);assert.equal(m.cost,10);assert.equal(m.path.length,11);assert.ok(m.path.every(p=>!walls.some(w=>String(w)===String(p))))}assert.equal(E.astar([0,0],[5,5],Array.from({length:6},(_,i)=>[2,i])).cost,null);assert.equal(E.astar([1,1],[1,1],[]).cost,0);assert.throws(()=>E.astar([0,0],[1,1],[[0,0]]));
console.log('Merged NLP, logic and A* algorithm checks passed.');
E.multipleLinear([[1,0,3],[2,1,8],[3,0,7],[4,2,15],[5,1,14]]).forEach((v,i)=>close(v,[1,2,3][i]));assert.throws(()=>E.multipleLinear([[1,1,1],[2,2,2],[3,3,3]]));
