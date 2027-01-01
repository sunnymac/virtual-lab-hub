import { avg, dist, dot, sum, sigmoid } from './engine.js'
import { assert, value as v, table } from './ui.mjs'
import { stats, bars, note } from './plot.mjs'
const vocab = (s) => s.match(/[\p{L}\p{N}]+(?:'[\p{L}]+)?/gu) || []
export function applications() {
  if (v('mode') === 'Recommendation') {
    const profile = [v('action'), v('comedy'), v('science')]
    assert(Math.hypot(...profile), 'Set at least one genre rating above zero.')
    const items = [
      ['Space journey', [1, 0, 5]],
      ['Laugh track', [0, 5, 0]],
      ['City chase', [5, 1, 0]],
      ['Robot friends', [2, 3, 5]],
      ['Action comedy', [5, 5, 0]],
    ]
    const rank = items
      .map(([name, a]) => [
        name,
        a.join(', '),
        dot(profile, a),
        Math.hypot(...profile) * Math.hypot(...a),
        dot(profile, a) / (Math.hypot(...profile) * Math.hypot(...a)),
      ])
      .sort((a, b) => b[4] - a[4])
    return (
      bars(
        'Ranked recommendations · cosine similarity',
        rank.map((a) => [a[0], a[4]]),
      ) + table(['Film', 'Genres', 'Dot product', 'Norm product', 'Score'], rank)
    )
  }
  if (v('mode') === 'Sentiment') {
    const docs = [v('negative'), v('positive')].map((s) => vocab(s.toLowerCase()))
    const known = new Set(docs.flat()),
      words = vocab(v('review').toLowerCase())
    assert(words.length && docs.every((d) => d.length), 'Use at least one word per review and class.')
    const tokens = words.filter((w) => known.has(w))
    const scores = docs.map(
      (d) =>
        Math.log(0.5) +
        sum(tokens.map((w) => Math.log((1 + d.filter((x) => x === w).length) / (d.length + known.size)))),
    )
    const p = sigmoid(scores[1] - scores[0])
    return (
      stats({
        'Naive Bayes': p === 0.5 ? 'Undecided' : p > 0.5 ? 'Positive' : 'Negative',
        'Known tokens': tokens.length,
      }) +
      bars('Posterior estimate', [
        ['Negative', 1 - p],
        ['Positive', p],
      ]) +
      note(
        'Equal priors and add-one smoothing. Unknown terms are ignored. Word order and negation are lost.',
      ) +
      table(
        ['Term', 'Negative count', 'Positive count'],
        [...new Set(words)].map((w) => [w, ...docs.map((d) => d.filter((x) => x === w).length)]),
      )
    )
  }
  return vision()
}

const width = 320,
  height = 210
function blank() {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const c = canvas.getContext('2d')
  c.fillStyle = 'white'
  c.fillRect(0, 0, width, height)
  return c
}
function shape(c, type, x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  if (type === 'disc') c.arc(x, y, r, 0, Math.PI * 2)
  else if (type === 'triangle') {
    c.moveTo(x, y - r)
    c.lineTo(x + r, y + r)
    c.lineTo(x - r, y + r)
  } else c.rect(x - r, y - r, 2 * r, 2 * r)
  c.fill()
}
// Connected components over dark foreground. Measure occupancy of each box.
function regions(c) {
  const data = c.getImageData(0, 0, width, height).data
  const mask = new Uint8Array(width * height)
  for (let i = 0; i < mask.length; i++) mask[i] = +(data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2] < 600)
  const objects = []
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue
    const stack = [i]
    mask[i] = 0
    let x = width,
      y = height,
      right = 0,
      bottom = 0,
      count = 0
    while (stack.length) {
      const j = stack.pop(),
        a = j % width,
        b = Math.floor(j / width)
      count++
      x = Math.min(x, a)
      y = Math.min(y, b)
      right = Math.max(right, a)
      bottom = Math.max(bottom, b)
      for (const k of [j - width, j + width, a ? j - 1 : -1, a < width - 1 ? j + 1 : -1])
        if (mask[k]) {
          mask[k] = 0
          stack.push(k)
        }
    }
    const w = right - x + 1,
      h = bottom - y + 1
    if (count > 60) objects.push({ x, y, w, h, count, fill: count / (w * h) })
  }
  return objects.sort((a, b) => b.count - a.count).slice(0, 12)
}
const labels = ['triangle', 'disc', 'square']
let means
export let image
export async function loadImage(file) {
  image = null
  if (!file) return
  assert(
    file.size <= 2000000 && ['image/png', 'image/jpeg', 'image/webp'].includes(file.type),
    'Choose a PNG, JPEG or WebP under 2 MB.',
  )
  const bitmap = await createImageBitmap(file)
  const c = blank(),
    ratio = Math.min(width / bitmap.width, height / bitmap.height)
  c.drawImage(bitmap, 0, 0, bitmap.width * ratio, bitmap.height * ratio)
  bitmap.close()
  image = c.canvas
}
function vision() {
  // Train a nearest-centroid classifier from rasterized, labelled examples.
  means ??= labels.map((name) =>
    avg(
      [16, 22, 30, 40].map((r) => {
        const c = blank()
        shape(c, name, 80, 80, r, 'black')
        return regions(c)[0].fill
      }),
    ),
  )
  const c = blank(),
    scene = v('scene')
  if (image) c.drawImage(image, 0, 0)
  else if (scene === 'Pair') {
    shape(c, 'disc', 80, 110, 45, '#087d76')
    shape(c, 'square', 230, 115, 38, '#204477')
  } else {
    shape(c, 'triangle', 80, 95, 42, '#cb5810')
    shape(c, 'triangle', 212, 95, 33, '#087d76')
    shape(c, 'disc', 160, 167, 24, '#395493')
  }
  const objects = regions(c).map((o) => {
    const similarities = means.map(
      (m) => Math.exp(-15 * Math.abs(m - o.fill)) * Math.min(o.w / o.h, o.h / o.w),
    )
    const score = Math.max(...similarities)
    return { ...o, score, label: labels[similarities.indexOf(score)] }
  })
  const kept = objects.filter((o) => o.score >= v('confidence'))
  for (const { x, y, w, h, label, score } of kept) {
    c.strokeStyle = '#102b4e'
    c.lineWidth = 2
    c.strokeRect(x - 2, y - 2, w + 4, h + 4)
    c.fillStyle = '#102b4e'
    c.font = 'bold 12px sans-serif'
    c.fillText(label + ' ' + score.toFixed(2), Math.min(x, 226), Math.max(y - 6, 13))
  }
  const counts = labels.map((s) => kept.filter((o) => o.label === s).length)
  const captions = [
    [[0, 1, 1], 'A disc beside a square.'],
    [[2, 1, 0], 'Two triangles and a disc.'],
    [[0, 1, 0], 'A single round disc.'],
    [[0, 0, 1], 'A single square.'],
    [[1, 0, 0], 'A single triangle.'],
    [[2, 0, 0], 'Two triangles.'],
  ]
  const nearest = captions.map(([a, s]) => [s, dist(a, counts)]).sort((a, b) => a[1] - b[1])[0]
  return (
    note(
      'Local shape model trained on 12 drawings. Use separate, upright, dark shapes on white. Similarity is a fit score, not a calibrated probability. Up to 12 regions. Photos are out of scope.',
    ) +
    '<img alt="Local input with measured boxes" src="' +
    c.canvas.toDataURL() +
    '">' +
    stats({
      Detected: kept.length,
      ...(v('mode') === 'Image captioning'
        ? { 'Retrieved caption': !kept.length ? 'No match' : nearest[0], 'Count distance': nearest[1] }
        : {}),
    }) +
    (v('mode') === 'Image captioning'
      ? note(
          'Nearest caption from six labelled examples. A nonzero distance indicates a mismatch. Counts cannot encode layout. No generated text.',
        )
      : '') +
    table(
      ['Class', 'x, y, w, h (px)', 'Fill', 'Score', 'Kept'],
      objects.map((o) => [
        o.label,
        [o.x, o.y, o.w, o.h].join(', '),
        o.fill,
        o.score,
        kept.includes(o) ? 'Yes' : 'No',
      ]),
    ) +
    table(
      ['Training class', 'Mean occupancy'],
      labels.map((s, i) => [s, means[i]]),
    )
  )
}

export function nlp() {
  const original = v('text'),
    sentences =
      original
        .match(/[^.!?\n]+[.!?]*/g)
        ?.map((s) => s.trim())
        .filter(Boolean) || []
  assert(sentences.length && sentences.length <= 30, 'Enter 1–30 sentences.')
  const stop = new Set('a an the and is are on of to in from for with by'.split(' '))
  const lemma = new Map(
    Object.entries({
      mice: 'mouse',
      children: 'child',
      feet: 'foot',
      better: 'good',
      cats: 'cat',
      running: 'run',
      runs: 'run',
      ran: 'run',
      dogs: 'dog',
      chasing: 'chase',
      chased: 'chase',
      was: 'be',
      is: 'be',
      are: 'be',
    }),
  )
  function normalize(w) {
    if (v('wordform') === 'Stem') return w.length > 3 ? w.replace(/(ing|ed|s)$/, '') : w
    if (v('wordform') === 'Dictionary lemma') return lemma.get(w) || w
    return w
  }
  const docs = sentences.map((s) => {
    if (v('lower') === 'Yes') s = s.toLowerCase()
    const tokens =
      v('punctuation') === 'Keep' ? s.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) || [] : vocab(s)
    const words = tokens.filter((w) => v('stop') === 'Keep' || !stop.has(w.toLowerCase())).map(normalize)
    const n = v('grams')
    const grams = words.slice(n - 1).map((_, i) => words.slice(i, i + n).join(' '))
    return { tokens, words, grams }
  })
  const terms = [...new Set(docs.flatMap((d) => d.grams))]
  assert(terms.length, 'No terms left. Reduce N or keep stop words.')
  const rows = terms
    .map((w) => {
      const counts = docs.map((d) => d.grams.filter((x) => w === x).length),
        df = counts.filter(Boolean).length,
        idf = 1 + Math.log((1 + docs.length) / (1 + df))
      return [w, sum(counts), idf, ...counts.map((c) => (v('matrix') === 'TF-IDF' ? c * idf : c))]
    })
    .sort((a, b) => b[1] - a[1])
  return (
    stats({
      Sentences: docs.length,
      Vocabulary: terms.length,
      'Total terms': sum(rows.map((r) => r[1])),
    }) +
    bars(
      'Most frequent terms',
      rows.slice(0, 10).map((r) => r.slice(0, 2)),
    ) +
    table(
      ['Sentence', 'Tokens', 'After processing'],
      docs.map((d, i) => [sentences[i], d.tokens.join(' | '), d.words.join(' ')]),
    ) +
    note(
      'Simple English boundaries and suffix stems. The small lowercase lemma dictionary leaves unknown words unchanged. TF-IDF uses raw counts and smooth IDF without length normalization.',
    ) +
    table(['Term', 'Count', 'IDF', ...docs.map((_, i) => 'S' + (i + 1))], rows)
  )
}
