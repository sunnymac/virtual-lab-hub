import {$,esc,field,select,button,detail,flow,table} from './ui.mjs'
const actions=['Build image','Create','Start','Exec','Inspect','Stop','Restart','Remove container','Remove image','Reset']
export function docker(host){
  host.innerHTML=`<h2>Docker Simulation</h2>
  <p>No Docker daemon runs here. These controls change an educational model. Use the local procedure below for actual execution.</p>
  <div class="bar">${select('arch','Architecture',['Containers','Virtual machines'])}${field('copies','Workloads · 1–4',2,'number')}</div><div id="stack"></div>
  <h3>Image layers and container lifecycle</h3>
  <div class="bar">${select('image','Base image',['busybox:1.37.0','alpine:3.22'])}${field('message','Message in image','Hello from the OS lab')}</div>
  <div id="layers"></div><div id="lifecycle" class="bar">${actions.map((label,i)=>button('d'+i,label,i===0)).join('')}</div>
  <p id="dstate" role="status"></p><div id="events"></div>
  <h3>Real Linux or WSL2 with Docker Engine</h3>
  <p>Use a Linux account already authorized for a working Docker Engine or an integrated WSL2 distribution. Check that version lists a server and info shows storage and cgroup details. If either fails, ask the lab administrator to start the engine. The browser VM cannot run these commands.</p>
  <p>Use a new empty folder. Download <a href="samples/dockerfile" download="Dockerfile">Dockerfile</a> and <a href="samples/message.txt" download>message.txt</a> there. Inspect both. Use only the supplied files in the build context. The first build needs access to the official BusyBox image. Choose unused names. The final cleanup removes only this exercise’s objects.</p>
  <pre>FROM busybox:1.37.0
WORKDIR /lesson
COPY message.txt .
CMD ["sh", "-c", "cat message.txt &amp;&amp; sleep 600"]</pre>
  <p>FROM selects the base filesystem. WORKDIR sets a directory for later steps. COPY records the file in the image. CMD sets a default command to print the message and wait ten minutes. Run the following in order before the timer expires.</p>`+
  table(['Local command','Expected behavior'],[
    ['docker version','Report client and server versions.'],['docker info','Inspect kernel, storage driver and resource support.'],
    ['docker build -t os-lesson:1 .','Build and tag an image using this folder.'],['docker images','Find the new tag locally.'],
    ['docker run -d --name os-demo --memory=32m --pids-limit=32 --network=none os-lesson:1','Create and start one detached container with limits and no external network.'],
    ['docker ps','Show running containers.'],['docker exec os-demo cat message.txt','Start an extra process and read its output.'],
    ['docker logs os-demo','Read the default command’s message.'],['docker inspect os-demo','Find the status, image and limits.'],
    ['docker stop os-demo','Stop its main process.'],['docker ps -a','See the stopped entry.'],
    ['docker start os-demo','Run the same container again.'],['docker stop os-demo','Stop it before removal.'],
    ['docker rm os-demo','Delete the container and writable layer.'],['docker rmi os-lesson:1','Remove the exercise image tag after removing its container.']
  ])+detail('If a command fails','<p>A name conflict means an object already exists. Pick another name throughout. If exec fails, check ps -a and restart your stopped exercise. Edit message.txt and rebuild with a new tag to see why an existing container keeps its original image.</p>')
  function stack(){
    const count=+$('copies').value,vm=$('arch').selectedIndex
    if(!Number.isInteger(count)||count<1||count>4){$('stack').textContent='Choose 1–4 workloads.';return}
    $('stack').innerHTML=`<div class="layers">${Array.from({length:count},(_,i)=>`<span>App ${i+1}<br>${vm?'Guest OS + kernel':'Isolated processes'}</span>`).join('')}</div>`+
      flow(vm?['Hypervisor','Hardware',count+' guest kernels']:['Docker Engine','One shared host kernel','Hardware'])
  }
  $('copies').oninput=$('arch').onchange=stack;stack()
  let state,base,message,history
  function change(i){
    if(i===9){state='No image';base=message='';history=[];$('image').selectedIndex=$('arch').selectedIndex=0;$('copies').value='2';$('message').value='Hello from the OS lab';stack()}
    const allowed={'No image':[0],Image:[1,8],Created:[2,4,7],Running:[3,4,5,6],Stopped:[2,4,7]}
    if(i!==9){
      if(!allowed[state].includes(i))return
      if(!i){base=$('image').value;message=$('message').value}
      state=['Image','Created','Running',state,state,'Stopped','Running','Image','No image'][i]
      if(i===8)base=''
      history.unshift([actions[i],state,i===3?message:i===4?base+' · network off · 32 MiB':i===6?'Stop → start':i===7?'Writable layer discarded':'Transition'])
    }
    $('image').disabled=$('message').disabled=!!base
    $('layers').innerHTML=flow(base?[base,'COPY message.txt','CMD metadata',...(state!=='Image'?['Writable layer']:[])]:['Select a base image','Build to add layers'])
    $('dstate').textContent='Simulated state · '+state
    actions.forEach((_,j)=>$('d'+j).disabled=j!==9&&!allowed[state].includes(j))
    $('events').innerHTML=table(['Model action','State','Observation'],history.slice(0,8))
  }
  actions.forEach((_,i)=>$('d'+i).onclick=()=>change(i));change(9)
}
