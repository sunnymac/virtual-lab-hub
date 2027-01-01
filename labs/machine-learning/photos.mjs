import { value as v, table } from './ui.mjs'
import { note, stats } from './plot.mjs'
let worker,
  timer,
  busy = false,
  previous,
  results
export function stopDetector() {
  clearTimeout(timer)
  worker?.terminate()
  worker = null
  busy = false
  results = previous = null
}
function clock(c) {
  c.save()
  c.translate(160, 105)
  c.fillStyle = '#ede5d8'
  c.fillRect(-160, -105, 320, 210)
  c.lineWidth = 10
  c.strokeStyle = '#182635'
  c.fillStyle = 'white'
  c.beginPath()
  c.arc(0, 0, 90, 0, Math.PI * 2)
  c.fill()
  c.stroke()
  c.fillStyle = '#102030'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 18px sans-serif'
  for (let i = 1; i <= 12; i++)
    c.fillText(i, 69 * Math.sin((i * Math.PI) / 6), -69 * Math.cos((i * Math.PI) / 6))
  c.lineWidth = 6
  c.beginPath()
  c.moveTo(-33, -27)
  c.lineTo(0, 0)
  c.lineTo(46, -38)
  c.stroke()
  c.restore()
}
export function detect(out, image, run) {
  const canvas = document.createElement('canvas')
  canvas.width = 320
  canvas.height = 210
  const c = canvas.getContext('2d')
  if (image) c.drawImage(image, 0, 0)
  else clock(c)
  if (busy && previous !== image) stopDetector()
  const describe =
    'EfficientDet Lite0 · up to 12 detections with scores ≥ 0.05. Run downloads the MediaPipe runtime and 4.6 MB model. Pixels stay local. Use Reset to unload.'
  const display = (message) =>
    (out.innerHTML =
      note(describe) +
      '<img alt="Detector input with retained boxes" src="' +
      canvas.toDataURL() +
      '">' +
      message)
  if (results && previous === image) {
    const visible = results.filter((row) => row[1] >= v('confidence'))
    for (const [name, score, x, y, w, h] of visible) {
      c.strokeStyle = '#086c67'
      c.lineWidth = 3
      c.strokeRect(x, y, w, h)
      const left = Math.max(0, Math.min(210, x)),
        top = Math.max(0, y - 18)
      c.fillStyle = '#102b4e'
      c.fillRect(left, top, 110, 18)
      c.fillStyle = 'white'
      c.font = 'bold 12px sans-serif'
      c.fillText(name + ' ' + score.toFixed(2), left + 3, top + 13, 104)
    }
    return display(
      stats({ Detected: visible.length }) +
        (visible.length
          ? table(['Class', 'Score', 'X', 'Y', 'Width', 'Height'], visible)
          : note('No object passed the cutoff. Try lowering it or choose another image.')),
    )
  }
  if (busy) return
  if (!run) return display(note('Choose Run to analyse the sample clock or a local image.'))
  previous = image
  results = null
  busy = true
  display(note('Loading MediaPipe from jsDelivr…'))
  const fail = () => {
    stopDetector()
    display(
      note(
        'Detector unavailable. Check internet access and browser support for WASM, WebGL 2 and OffscreenCanvas, then run again or switch to Drawings.',
      ),
    )
  }
  timer = setTimeout(fail, 90000)
  worker ??= new Worker(new URL('./detector.js', import.meta.url))
  worker.onerror = fail
  worker.onmessage = ({ data }) => {
    if (data.error) return fail()
    if (data.status) return display(note(data.status))
    clearTimeout(timer)
    busy = false
    results = data.results
    detect(out, image, false)
  }
  worker.postMessage(c.getImageData(0, 0, 320, 210))
}
