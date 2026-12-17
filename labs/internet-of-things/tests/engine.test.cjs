const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx=vm.createContext({console});vm.runInContext(fs.readFileSync('assets/data.js','utf8')+'\n'+fs.readFileSync('assets/engine.js','utf8')+`\n globalThis.test={LABS,FREE_TEMPLATES,CATALOG,Circuit,Interpreter,compile,physicalSketch};`,ctx);
const {LABS,FREE_TEMPLATES,CATALOG,Circuit,Interpreter,compile,physicalSketch}=ctx.test;
const setup=l=>{let cs=JSON.parse(JSON.stringify(l.components));for(let c of cs)c.values=Object.fromEntries((CATALOG[c.type].controls||[]).map(a=>[a[0],a[5]]));let hw=new Circuit(cs,l.wires),inter=new Interpreter(compile(l.code),hw);return {cs,hw,inter,advance:(ms)=>{for(let i=0;i<ms;i+=30){hw.tick(30);inter.tick(30)}}}};
for(const l of LABS){let {hw,advance}=setup(l);assert(!hw.verify().some(([k])=>k==='error'),l.id+JSON.stringify(hw.verify()));advance(4500);assert(hw.serial.length>0||hw.samples.length>0||Object.keys(hw.tones).length||l.id==='p3'||l.id==='p10'||l.id==='m2',l.id+' no activity');console.log(l.id,'OK',hw.serial.slice(0,2).join(' | '));}
let b=setup(LABS[1]);b.advance(30);assert(b.hw.output(b.cs.find(c=>c.type==='led')).level>0);b.advance(1200);assert.equal(b.hw.output(b.cs.find(c=>c.type==='led')).level,0);b.hw.wires=b.hw.wires.filter(w=>!w.a.includes('res')&&!w.b.includes('res'));assert(b.hw.verify().some(([k])=>k==='error'));
let r=setup(LABS[2]);r.cs.find(c=>c.type==='rfid').values.card=1;r.advance(120);assert(r.hw.serial.includes('Access granted'));r.cs.find(c=>c.type==='rfid').values.card=3;r.advance(1800);assert(r.hw.serial.includes('Access denied'));
let f=setup(LABS[3]);f.advance(250);let prev=f.hw.samples.at(-1).n;f.cs.find(c=>c.type==='flex').values.angle=90;f.advance(400);assert(f.hw.samples.at(-1).n>prev);
let ir=setup(LABS[4]);ir.cs.find(c=>c.type==='ir').values.distance=5;ir.advance(400);assert(ir.hw.serial.includes('Obstacle detected'));
let d=setup(LABS[7]);d.advance(100);d.cs.find(c=>c.type==='dht').values.temp=40;d.advance(2500);assert(d.hw.serial.some(x=>x.includes('40')));
let m=setup(LABS[15]);m.advance(100);assert.equal(m.hw.messages.length,2);m.hw.broker=false;m.advance(2300);assert.equal(m.hw.messages.length,2);
assert.throws(()=>compile('void setup(){} void loop(){unknown();}'));
for(const l of FREE_TEMPLATES){let t=setup(l);assert(!t.hw.verify().some(([k])=>k==='error'),l.id+JSON.stringify(t.hw.verify()));t.advance(250);console.log(l.id,'OK');}
let btn=setup(FREE_TEMPLATES[0]);btn.advance(60);assert.equal(btn.hw.output(btn.cs.find(c=>c.type==='led')).level,0);btn.cs.find(c=>c.type==='button').values.pressed=1;btn.advance(120);assert(btn.hw.output(btn.cs.find(c=>c.type==='led')).level>0);
let bread=setup(FREE_TEMPLATES[3]);bread.advance(60);assert(bread.hw.output(bread.cs.find(c=>c.type==='led')).level>0);
console.log('All 16 reference sketches, four sandbox templates and behavioral checks passed.');
