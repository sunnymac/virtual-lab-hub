import {$,esc,field,button,download,requireValue,table} from './ui.mjs'
const encode=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s)))
const decode=s=>new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))
const quote=s=>"'"+s.replaceAll("'","'\\''")+"'"
function path(s) {
  requireValue(s.length<=90&&s.split('/').every(p=>/^[a-zA-Z0-9_.][a-zA-Z0-9_. -]*$/.test(p)&&!/[. ]$/.test(p)&&! /^(con|aux|prn|nul|com\d|lpt\d)(\.|$)/i.test(p)), 'Use a relative name inside /work with letters, digits, dots, spaces or underscores. Avoid reserved names and parent paths.')
  return quote('./'+s)
}
function validText(s) {
  requireValue(new TextEncoder().encode(s).length<=16384&&!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(s),'Use plain UTF-8 text up to 16 KiB.')
  return s
}

// Read only the starter programs' complete, numeric serial records. The guest
// remains the source of the IDs. A modified program can change the record format.
function processLog(container) {
  const decoder=new TextDecoder()
  let pending='',rows=[]
  function reset(){
    rows=[];pending=''
    container.textContent='Run a process starter to see its printed IDs and exit statuses here.'
  }
  reset()
  return {reset,write(bytes){
    const lines=(pending+decoder.decode(bytes,{stream:true})).split('\n')
    pending=lines.pop().slice(-256)
    let changed=false
    for(const line of lines){
      const record=line.trim()
      const created=record.match(/^parent (\d+) created (\d+)$/)
      const reaped=record.match(/^reaped (\d+), status (\d+)$/)
      if(created){
        rows.push([created[1],created[2],'Awaiting status'])
        if(rows.length>6)rows.shift()
        changed=true
      }
      if(reaped){
        const row=rows.findLast(r=>r[1]===reaped[1])
        if(row){row[2]='Collected · '+reaped[2];changed=true}
      }
    }
    if(changed)container.innerHTML=table(['Parent PID','Child PID','waitpid result'],rows)
  }}
}

export function workspace(host) {
  host.innerHTML=`<div class="bar"><h2>Linux workspace</h2>${button('boot','Start Linux',true)}${button('restart','Restart Linux')}${button('stop','Stop Linux')}${button('expand','Expand')}</div>
  <p class="muted">Alpine x86 · BusyBox sh · TinyCC · about 12 MB on first start, 128 MiB guest RAM. A fresh guest opens in this tab. Export before leaving, stopping or restarting. Use only trusted, fictional data.</p>
  <progress id="loading" aria-label="Linux startup" max="6" value="0" hidden></progress><p id="status" role="status">Linux is off. You can edit or download the example now.</p>
  <div class="pair"><div>
  <div class="bar">${field('filename','Exercise path in /work')}${button('starter','Reset starter code')}</div>
  <div class="editor"><pre id="paint" aria-hidden="true"></pre><textarea id="source" maxlength="16384" wrap="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Source editor"></textarea></div>
  ${field('args','Arguments · separate with | (spaces stay together)')}<label>Standard input · leave empty to type in terminal<textarea id="stdin" rows="2" maxlength="1000"></textarea></label>
  <div class="bar">${button('run','Run',true)}${button('compile','Compile')}${button('both','Compile and Run',true)}${button('save','Save to Linux')}${button('copy','Copy code')}${button('download','Download source')}</div>
  <p class="muted">Compile uses tcc -Wall. Run on a C file starts the last compiled binary. Compile and Run includes your edits. Shell scripts run with sh. Use the terminal prompt before starting another program.</p></div>
  <div><div class="bar"><h3>Terminal · actual Linux</h3>${button('interrupt','Interrupt')}${button('clear','Clear output')}${button('fontdown','A−')}${button('fontup','A+')}</div>
  <div id="terminal">Start Linux to open the terminal.</div>
  <div class="bar">${button('open-terminal','Open in terminal')}${button('copy-terminal','Copy selection')}${button('paste','Paste')}${button('tab','Tab completion')}${button('history','History ↑')}</div>
  <p>Type at the prompt and press Enter. Use ↑ for history, Ctrl+C to interrupt and Escape to leave the terminal. Open in terminal saves and inserts a command for review.</p>
  <h3>Guest files</h3><div class="bar">${button('refresh','Refresh tree')}${button('new','New file')}${button('mkdir','New folder')}${button('export','Export exercises')}</div>
  <label>Upload text to /work<input type="file" id="upload" accept=".c,.sh,.txt,.csv,.h,.md"></label>
  <p id="cwd"></p><div id="tree"></div><p class="muted">Refresh after terminal commands. Explorer shows up to 64 paths, three levels deep. Export includes editable text within those limits in one JSON file. Use the terminal for other files.</p>
  </div></div>`
  let vm,term,fit,timer,resize,pending,ready=false,busy=false,starter,dirty=false
  let processes
  if(document.body.dataset.number==='6'){
    $('terminal').insertAdjacentHTML('afterend','<h3>Observed process tree</h3><p class="muted">Parsed from the last six parent and child records printed in the terminal. Editing the print format can change this view.</p><div id="observed" aria-live="polite"></div>')
    processes=processLog($('observed'))
  }
  const source=$('source'), status=s=>$('status').textContent=s
  const send=input=>{requireValue(ready,'Start Linux and wait for the prompt.');vm.postMessage({input});term.focus()}
  const request=command=>new Promise((resolve,reject)=>{
    requireValue(ready&&!pending,'Wait for Linux to finish the current operation.')
    requireValue(command.length<3800,'Shorten the command.')
    const timeout=setTimeout(()=>{pending=null;reject(Error('Guest timed out. Restart Linux if it no longer responds.'))},16000)
    pending={finish(line){
      clearTimeout(timeout)
      try {
        const result=decode(line.slice(line.indexOf(' ')+1))
        if(line.startsWith('0 '))resolve(result)
        else reject(Error(result||'Check the path and permissions.'))
      } catch {reject(Error('This is not an editable UTF-8 file.'))}
    },cancel(){clearTimeout(timeout);reject(Error('Linux stopped.'))}}
    vm.postMessage({request:command})
  })
  function paint() {
    const marked=source.value.split('\n').map((line,i)=>{
      const re=/(\/\/.*|#.*|"(?:[^"\\]|\\.)*"|'[^']*'|\b(?:int|char|return|void|if|else|for|do|done|then|fi|case|esac|in|while|break|continue|exit|echo|read|printf|struct|static|unsigned|long|double|pid_t|size_t)\b|\$\w+|\b\d+\b)/g
      return '<i>'+String(i+1)+'</i>'+line.split(re).map((s,j)=>j%2?'<b class="tok'+(/^[#/]/.test(s)?1:/^['"]/.test(s)?2:3)+'">'+esc(s)+'</b>':esc(s)).join('')
    })
    $('paint').innerHTML=marked.join('\n')+'\n'
    $('paint').scrollTop=source.scrollTop
    $('paint').scrollLeft=source.scrollLeft
    const c=$('filename').value.endsWith('.c')
    $('compile').hidden=$('both').hidden=!c
  }
  source.onscroll=()=>{$('paint').scrollTop=source.scrollTop;$('paint').scrollLeft=source.scrollLeft}
  source.oninput=()=>{dirty=true;paint()}
  $('filename').oninput=paint
  const discard=()=>!dirty||confirm('Replace unsaved editor text?')
  function load(name,body,args='',input=''){
    $('filename').value=name;source.value=body;$('args').value=args;$('stdin').value=input
    source.scrollTop=source.scrollLeft=0;dirty=false;paint()
  }
  function stop() {
    processes?.reset()
    clearTimeout(timer);pending?.cancel();pending=null
    ready=false;vm?.terminate();vm=null;resize?.disconnect();term?.dispose();term=null
    $('boot').disabled=false;$('loading').hidden=true;$('tree').replaceChildren();$('cwd').textContent=''
    $('terminal').textContent='Start Linux to open the terminal.';status('Linux stopped. Editor text stays until you leave this page.')
  }
  function fail(message){stop();status(message+' Try restarting, or continue with the simulation.')}
  async function start(){
    if(vm)return
    $('boot').disabled=true;status('Loading terminal…')
    if(!$('term-css')){
      const css=document.createElement('link');css.id='term-css';css.rel='stylesheet'
      css.href=new URL('./runtime/xterm.css',import.meta.url).href;document.head.append(css)
    }
    const [{Terminal},{FitAddon}]=await Promise.all([import('./runtime/xterm.mjs'),import('./runtime/addon-fit.mjs')])
    if(!$('boot').disabled)return
    $('terminal').replaceChildren()
    term=new Terminal({screenReaderMode:true,scrollback:1000,fontSize:14,allowProposedApi:false,theme:{background:'#0b2038',foreground:'#edf5ff'}})
    fit=new FitAddon();term.loadAddon(fit);term.open($('terminal'))
    resize=new ResizeObserver(()=>{if(term&&$('terminal').offsetWidth)fit.fit()});resize.observe($('terminal'))
    term.onData(s=>{if(ready&&s.length<4096)vm.postMessage({input:s})})
    term.attachCustomKeyEventHandler(e=>{
      if(e.key==='Tab'&&e.shiftKey)return false
      if(e.key==='Escape'){if(e.type==='keydown')$('open-terminal').focus();return false}
      return true
    })
    vm=new Worker(new URL('./vm.mjs',import.meta.url),{type:'module'})
    vm.onerror=e=>fail(e.message||'The worker failed.')
    $('loading').hidden=false
    timer=setTimeout(()=>fail('Boot exceeded 90 seconds.'),90000)
    vm.onmessage=async({data})=>{
      if(data.error)return fail(data.error)
      if(data.status){status(data.status);$('loading').value=data.step}
      if(data.output){term.write(data.output);processes?.write(data.output)}
      if(data.reply==='READY'){
        clearTimeout(timer);ready=true;$('loading').value=6
        status('Linux ready · /work · temporary 8 MiB disk')
        try{await refresh()}catch(e){status(e.message)}
      }else if(data.reply!==undefined&&pending){
        const p=pending;pending=null;p.finish(data.reply)
      }
    }
    vm.postMessage({})
  }
  function action(fn){
    return async(...args)=>{
      if(busy)return status('Wait for the current file transfer.')
      busy=true
      try{await fn(...args)}catch(e){status(e.message)}finally{busy=false}
    }
  }
  const read=name=>request(`test -f ${path(name)} && head -c 16385 ${path(name)}`).then(validText)
  async function write(name,body,replace=false) {
    const dest=path(name),data=encode(validText(body))
    if(!replace)await request(`if [ -e ${dest} ]; then echo 'File already exists.'; exit 1; fi`)
    await request('rm -f /tmp/editor-part; touch /tmp/editor-part')
    for(let i=0;i<data.length;i+=1500)
      await request(`echo '${data.slice(i,i+1500)}' | base64 -d >> /tmp/editor-part`)
    await request(`test ! -d ${dest} && test "$(wc -c < /tmp/editor-part)" -eq ${atob(data).length} && mv /tmp/editor-part ${dest}`)
  }
  async function list(){
    const text=await request("readlink /proc/$(cat /tmp/shell-pid 2>/dev/null)/cwd 2>/dev/null || echo 'shell restarting'; find . -mindepth 1 -maxdepth 3 \\( -type d -o -type f \\) -exec stat -c '%A %s %n' {} + | sort | head -64")
    const [cwd,...rows]=text.trimEnd().split('\n')
    $('cwd').textContent='Shell location · '+cwd
    return rows.flatMap(line=>{
      const m=line.match(/^(\S+) (\d+) \.\/(.+)$/)
      if(!m)return []
      return [{mode:m[1],name:m[3],size:+m[2],folder:m[1][0]==='d'}]
    })
  }
  async function refresh(){
    const entries=await list()
    $('tree').replaceChildren()
    for(const {mode,name,size,folder} of entries){
      const row=document.createElement('div');row.className='file'
      row.style.paddingLeft=(name.split('/').length-1)+'em'
      row.textContent=`${folder?'▸ ':'└ '}${name} · ${mode} · ${size} B `
      function control(label,fn){
        const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',label+' '+name)
        b.onclick=action(fn);row.append(b)
      }
      if(!folder){
        control('Edit',async()=>{if(discard())load(name,await read(name))})
        control('Download',async()=>download(name.split('/').pop(),await read(name)))
      }
      control('Rename',async()=>{
        const next=prompt('New path inside /work',name)
        if(!next)return
        await request(`test ! -e ${path(next)} && mv ${path(name)} ${path(next)}`)
        if($('filename').value===name){$('filename').value=next;paint()}
        await refresh()
      })
      control('Delete',async()=>{
        if(!confirm('Delete '+name+' in Linux?'))return
        await request((folder?'rmdir ':'rm ')+path(name));await refresh()
      })
      $('tree').append(row)
    }
  }
  let lastWritten='',lastBody=''
  async function save(){
    const name=$('filename').value
    // Preserve a file changed independently at the prompt since the last save.
    const exists=(await request(`if test -e ${path(name)}; then echo yes; fi`)).trim()
    if(exists){
      let unchanged=false
      if(name===lastWritten){
        try { unchanged=(await read(name))===lastBody } catch { /* Ask before replacing non-text files. */ }
      }
      if(!unchanged&&!confirm('Replace '+name+' in Linux with editor text?'))return false
    }
    const body=source.value
    await write(name,body,true)
    lastBody=body;lastWritten=name;dirty=source.value!==body;status('Saved /work/'+name)
    return true
  }
  async function execute(mode){
    const name=$('filename').value,c=name.endsWith('.c'),file=path(name)
    requireValue(c||name.endsWith('.sh'),'To run code, use a .sh or .c filename.')
    const args=$('args').value,stdin=$('stdin').value
    requireValue(!/[\x00-\x1f]/.test(args)&&args.length<350,'Use short, single-line arguments.')
    const binary=path(name+'.out')
    const build=`tcc -Wall ${file} -o ${binary}`
    const run=(c?binary:'sh '+file)+(args?' '+args.split('|').map(quote).join(' '):'')
    if(mode!=='run'||!c){
      if(!await save())return
    }
    if(stdin)await writeInput(stdin)
    const cmd=mode==='compile'?build:(mode==='both'?build+' && ':'')+run+(stdin?' < /tmp/input':'')
    if(mode==='run'||mode==='both')processes?.reset()
    send('cd /work && '+cmd+(mode==='open'?'':'; echo "Exit $?"\r'))
    if(mode!=='open')status('Sent to the Linux terminal. Read output and exit status there.')
  }
  async function writeInput(s){
    const data=encode(validText(s+'\n'))
    requireValue(data.length<3200,'Shorten standard input.')
    await request(`echo '${data}' | base64 -d > /tmp/input`)
  }
  const controls={
    refresh,save:async()=>{if(await save())await refresh()},
    run:()=>execute('run'),compile:()=>execute('compile'),both:()=>execute('both'),'open-terminal':()=>execute('open'),
    starter:()=>{if(discard())load(...starter)},
    copy:()=>navigator.clipboard.writeText(source.value).then(()=>status('Code copied.')),
    download:()=>{path($('filename').value);download($('filename').value.split('/').pop(),source.value)},
    clear:()=>{term?.clear();processes?.reset()}, 'copy-terminal':()=>navigator.clipboard.writeText(term?.getSelection()||''),
    paste:async()=>{const text=await navigator.clipboard.readText();requireValue(text.length<2048&&!/[\x00-\x1f]/.test(text),'Paste one plain line at a time.');send(text)},
    tab:()=>send('\t'),history:()=>send('\x1b[A'),
    expand:()=>{const full=host.classList.toggle('expanded');$('expand').textContent=full?'Collapse':'Expand'},
    new:async()=>{const name=prompt('New text file in /work');if(name&&discard()){await write(name,'');load(name,'');await refresh()}},
    mkdir:async()=>{const name=prompt('New directory in /work');if(name){await request('mkdir '+path(name));await refresh()}},
    export:async()=>{
      const files=[],skipped=[]
      for(const f of await list())if(!f.folder){
        try{files.push({name:f.name,text:await read(f.name)})}catch{skipped.push(f.name)}
      }
      download('exercises.json',JSON.stringify({files,skipped},null,2));status(`Exported ${files.length} files. Skipped ${skipped.length}.`)
    }
  }
  for(const [id,fn] of Object.entries(controls))$(id).onclick=action(fn)
  $('upload').onchange=action(async()=>{
    const f=$('upload').files[0];$('upload').value=''
    if(!f)return
    requireValue(f.size<=16384&&/\.(txt|csv|c|sh|h|md)$/i.test(f.name),'Select a text exercise of at most 16 KiB.')
    await write(f.name,new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer()).replaceAll('\r\n','\n'))
    await refresh()
  })
  for(const id of ['fontdown','fontup'])$(id).onclick=()=>{if(term){term.options.fontSize=Math.min(22,Math.max(11,term.options.fontSize+(id==='fontup'?1:-1)));fit.fit()}}
  $('boot').onclick=()=>start().catch(e=>fail(e.message))
  $('interrupt').onclick=()=>{if(ready)send('\x03')}
  for(const id of ['stop','restart'])$(id).onclick=()=>{
    if(vm&&!confirm('Discard the temporary Linux disk and terminal history?'))return
    stop();lastWritten=''
    if(id==='restart')$('boot').click()
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&host.classList.contains('expanded'))$('expand').click()})
  return {
    fixtures:action(async(files,omitted=[])=>{
      if(!ready)return status('Start Linux first.')
      const remove=omitted.length?' Delete these unchecked guest files too? '+omitted.join(', '):''
      if(!confirm('Replace sample files with the model inputs?'+remove))return
      if(omitted.length||Object.keys(files).some(name=>name.startsWith('samples/')))
        await request('test ! -L samples && mkdir -p samples')
      for(const [name,body] of Object.entries(files))await write(name,body,true)
      for(const name of omitted)await request('rm -f '+path(name))
      await refresh()
      status('Samples updated in Linux.')
    }),
    example(...args){
      starter=args
      if(discard()){load(...args);lastWritten=''}
      else status('Edits kept. Choose Reset starter code to load the selected exercise.')
    },
    paint,
    insert(s){if(!ready)return status('Start Linux first.');send(s)},
    inputs(args,input){$('args').value=args;$('stdin').value=input}}
}
