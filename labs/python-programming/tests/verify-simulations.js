// Exercise every simulator using its default inputs without a browser.
const fs=require('fs'),vm=require('vm'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'../assets/simulations.js'),'utf8').replace('window.mountSimulation=', 'window.spec=spec; window.mountSimulation=');
const context={window:{}};vm.runInNewContext(source,context);
const all=context.window.spec;
for(let id=1;id<=20;id++){
 const s=all[id];let frames=s.run(s.fields.map(f=>f[1]));if(!frames.length||frames.some(f=>typeof f.msg!=='string'))throw Error('Invalid simulation '+id);
 for(const [i,f] of s.fields.entries())if(f[2]==='select')for(const option of f[3]){let v=s.fields.map(x=>x[1]);v[i]=option;if(id===3&&option==='remove')v[1]='20';let result=s.run(v);if(!result.length)throw Error('Empty option result '+id+' '+option)}
}
console.log('PASS: all 20 simulator defaults and all selectable operations.');
