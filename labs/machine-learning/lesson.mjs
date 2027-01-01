import { n, $, button, put } from './ui.mjs'
import { studio } from './studio.mjs'
const logic = n === 13 || n === 14
let csv = () => ''
const views = logic
  ? { studio: 'PROLOG workspace' }
  : { experiment: 'Simulation', studio: 'Python editor' }
Object.assign(views, { guide: 'Lab guide & tasks', quiz: 'Quiz', viva: 'Viva' })
$('views').innerHTML = Object.entries(views)
  .map(([id, title]) => button('show-' + id, title))
  .join('')
function show(id) {
  for (const key in views) {
    $(key).hidden = key !== id
    $('show-' + key).setAttribute('aria-pressed', key === id)
  }
}
for (const id in views) $('show-' + id).onclick = () => show(id)
show(Object.keys(views)[0])
studio(() => csv())
if (!logic)
  import('./simulation.js')
    .then((m) => {
      csv = m.start()
    })
    .catch((e) => {
      put('experiment', 'Could not start simulation. Reload this page.')
      throw e
    })
import('./assessment.mjs')
  .then((m) => m.assessment())
  .catch((e) => {
    for (const key of ['guide', 'quiz', 'viva'])
      put(key, 'Could not load practice material. Reload this page.')
    throw e
  })
