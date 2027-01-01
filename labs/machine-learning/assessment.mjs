import { $, n, esc, detail, buttons, put } from './ui.mjs'
const list = (tag, items) =>
  '<' + tag + '>' + items.map((s) => '<li>' + esc(s) + '</li>').join('') + '</' + tag + '>'
function quiz(items) {
  const answers = [],
    host = $('quiz')
  let i = 0,
    submitted = false
  function reset() {
    i = 0
    answers.length = 0
    submitted = false
    render()
  }
  function render() {
    const [question, right, b, c, why] = items[i]
    const options = [right, b, c]
    // Rotate by item, always compare answer text with the unrotated key.
    const shift = (i * 2 + n + Math.floor(i / 3)) % 3
    options.push(...options.splice(0, shift))
    const score = items.filter((q, j) => q[1] === answers[j]).length
    const count = answers.filter(Boolean).length
    host.innerHTML =
      '<h2>Quiz · ' +
      (submitted
        ? 'Score ' + score + ' / ' + items.length
        : count + ' of ' + items.length + ' answered') +
      '</h2>' +
      '<p>Question ' +
      (i + 1) +
      ' of ' +
      items.length +
      '</p><fieldset><legend tabindex="-1">' +
      esc(question) +
      '</legend>' +
      options
        .map(
          (s, j) =>
            '<label><input type="radio" name="choice" value="' +
            j +
            '" ' +
            (s === answers[i] ? 'checked' : '') +
            ' ' +
            (submitted ? 'disabled' : '') +
            '>' +
            esc(s) +
            '</label>',
        )
        .join('') +
      '</fieldset>' +
      '<div role="status" id="feedback"></div>' +
      buttons(
        ['back', 'Previous'],
        ['forward', 'Next'],
        [submitted ? 'retry' : 'submit', submitted ? 'Retry' : 'Submit quiz', true],
        ['reset-quiz', 'Reset quiz'],
      )
    $('back').disabled = i === 0
    $('forward').disabled = i === items.length - 1
    const navigate = (j) => {
      i = j
      render()
      host.querySelector('legend').focus()
    }
    $('back').onclick = () => navigate(i - 1)
    $('forward').onclick = () => navigate(i + 1)
    $('reset-quiz').onclick = reset
    if (submitted) {
      put('feedback', (answers[i] === right ? 'Correct. ' : 'Incorrect. Answer — ' + right + '. ') + why)
      $('retry').onclick = reset
    } else {
      host.onchange = (e) => {
        answers[i] = options[+e.target.value]
        put('feedback', '')
        host.querySelector('h2').textContent =
          'Quiz · ' + answers.filter(Boolean).length + ' of ' + items.length + ' answered'
      }
      $('submit').onclick = () => {
        const missing = items.findIndex((_, j) => !answers[j])
        if (missing !== -1) {
          navigate(missing)
          put('feedback', 'Answer all questions before submitting.')
          return
        }
        submitted = true
        navigate(0)
      }
    }
  }
  render()
}
export async function assessment() {
  const [guide, bank] = await Promise.all(
    ['guide', 'questions'].map(async (name) =>
      (await (await fetch(name + '.txt')).text())
        .trim()
        .split(/\r?\n\s*\r?\n/)
        [n - 1].split(/\r?\n/),
    ),
  )
  const [objective, requires, concept, procedure, observe, mistake, a, b, summary, ...viva] = guide
  const p = (t) => '<p>' + esc(t) + '</p>'
  $('guide').innerHTML =
    '<h2>Aim</h2>' +
    p(document.querySelector('.ml-hero p').textContent) +
    '<h3>Learning objectives</h3>' +
    list('ul', objective.split('|')) +
    '<h3>Prerequisites</h3>' +
    p(requires) +
    '<h3>How it works</h3>' +
    p(concept) +
    '<h3>Guided experiment</h3>' +
    list('ol', procedure.split('|')) +
    '<h3>Observations</h3>' +
    p(observe) +
    '<h3>Common mistakes</h3>' +
    p(mistake) +
    '<h3>Independent tasks</h3>' +
    list('ol', [a, b]) +
    '<h3>Conclusion</h3>' +
    p(summary)
  $('viva').innerHTML =
    '<h2>Viva</h2>' +
    viva
      .map((line) => {
        const [q, a] = line.split('|')
        return detail(q, p(a))
      })
      .join('')
  quiz(bank.map((line) => line.split('|')))
}
