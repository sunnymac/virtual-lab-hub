// The VM lives entirely in this worker. Termination also discards its RAM disk.
import V86 from './runtime/libv86.mjs'
let vm, pending = [], reply = '', windowBytes = 0
const encoder = new TextEncoder()
function send(port, data) {
  vm.serial_send_bytes(port, encoder.encode(data))
}
onmessage = async ({data}) => {
  if (data.input !== undefined) return send(0, data.input)
  if (data.request !== undefined) return send(1, data.request + '\n')
  try {
    const assets = ['v86.wasm','guest-bios.bin','guest-linux.bin','guest-root.bin']
    const blobs = []
    for (const path of assets) {
      postMessage({status:'Loading ' + path, step:blobs.length+1})
      const response = await fetch(new URL('runtime/'+path,import.meta.url))
      if (!response.ok) throw Error(path+' missing. Run python scripts/os_runtime.py on the preview server.')
      blobs.push(await response.arrayBuffer())
    }
    postMessage({status:'Booting Alpine Linux…', step:5})
    const [wasm,bios,kernel,root] = blobs
    vm = new V86({
      wasm_fn: async imports => (await WebAssembly.instantiate(wasm, imports)).instance.exports,
      memory_size:128<<20, bios:{buffer:bios}, bzimage:{buffer:kernel}, initrd:{buffer:root},
      cmdline:'quiet loglevel=3 console=ttyS0,115200 noapic acpi=off init=/init',
      disable_keyboard:true, disable_mouse:true, disable_speaker:true,
      net_device:{type:'none'}, uart1:true, autostart:true
    })
    vm.add_listener('serial0-output-byte', b => {
      if (++windowBytes <= 65536) pending.push(b)
      if (windowBytes === 65537) send(0,'\x03')
    })
    setInterval(() => {
      if (pending.length) postMessage({output:new Uint8Array(pending)})
      pending = []
    },32)
    setInterval(() => {windowBytes=0},1000)
    vm.add_listener('serial1-output-byte', b => {
      if (b===10) {
        postMessage({reply})
        reply=''
      } else if (b!==13 && reply.length<46000) reply+=String.fromCharCode(b)
    })
  } catch(e) {postMessage({error:e.message})}
}
