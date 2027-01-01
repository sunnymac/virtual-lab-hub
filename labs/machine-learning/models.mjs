import { avg, sum, dot, rng, dist, sigmoid, logistic, predict } from './engine.js'
import { shuffle } from './engine.js'
export function neural(data, { seed, hidden, layers, activation, rate }) {
  const rand = rng(seed),
    sizes = [2, ...Array(layers).fill(hidden), 1]
  const create = (f) =>
    sizes
      .slice(1)
      .map((count, l) => Array.from({ length: count }, () => Array.from({ length: sizes[l] + 1 }, f)))
  const weights = create(() => 2 * rand() - 1),
    loss = []
  let epoch = 0,
    grad = create(() => 0)
  const activate = activation === 'Tanh' ? Math.tanh : sigmoid
  function forward(x, y) {
    const a = [[x, y]]
    weights.forEach((layer, i) =>
      a.push(layer.map((w) => (i === layers ? sigmoid : activate)(dot(w, [1, ...a[i]])))),
    )
    return a
  }
  function step() {
    grad = create(() => 0)
    let cost = 0
    for (const [x, y, c] of data) {
      const a = forward(x, y),
        p = a.at(-1)[0]
      cost -= Math.log(Math.max(c ? p : 1 - p, 1e-15))
      let delta = [p - c]
      for (let l = layers; l >= 0; l--) {
        const prev = [1, ...a[l]]
        grad[l].forEach((g, j) => g.forEach((_, k) => (g[k] += (delta[j] * prev[k]) / data.length)))
        if (l)
          delta = a[l].map(
            (u, k) =>
              sum(weights[l].map((w, j) => w[k + 1] * delta[j])) *
              (activation === 'Tanh' ? 1 - u * u : u * (1 - u)),
          )
      }
    }
    weights.forEach((layer, l) =>
      layer.forEach((w, j) => w.forEach((_, k) => (w[k] -= rate * grad[l][j][k]))),
    )
    loss.push([epoch++, cost / data.length])
  }
  return {
    forward,
    step,
    weights,
    loss,
    get grad() {
      return grad
    },
    get epoch() {
      return epoch
    },
  }
}
// Weighted CART. A random forest redraws its candidate feature at each split.
function tree(data, depth, random, weights = data.map(() => 1)) {
  function grow(ids, d) {
    const total = sum(ids.map((i) => weights[i])),
      pos = sum(ids.map((i) => weights[i] * data[i][2]))
    const leaf = () => +(2 * pos > total)
    if (!d || pos <= 0 || pos >= total) return leaf
    let best = null
    for (const j of random ? [+(random() > 0.5)] : [0, 1]) {
      const sorted = ids.slice().sort((a, b) => data[a][j] - data[b][j])
      let left = 0,
        yes = 0
      for (let k = 0; k < sorted.length - 1; k++) {
        const i = sorted[k],
          a = data[i][j],
          b = data[sorted[k + 1]][j]
        left += weights[i]
        yes += weights[i] * data[i][2]
        if (a === b || total <= left) continue
        const impurity =
          (yes * (left - yes)) / left + ((pos - yes) * (total - left - pos + yes)) / (total - left)
        if (!best || impurity < best.impurity) best = { j, t: (a + b) / 2, impurity }
      }
    }
    if (!best) return leaf
    const { j, t } = best,
      lo = grow(
        ids.filter((i) => data[i][j] < t),
        d - 1,
      ),
      hi = grow(
        ids.filter((i) => data[i][j] >= t),
        d - 1,
      )
    return (p) => (p[j] < t ? lo(p) : hi(p))
  }
  return grow(
    data.map((_, i) => i),
    depth,
  )
}
export function ensembleFit(data, { seed, count, depth, mode, rate }) {
  const r = rng(seed),
    groups = [0, 1].map((c) =>
      shuffle(
        data.filter((p) => p[2] === c),
        seed + c,
      ),
    )
  if (groups.some((a) => a.length < 4)) throw Error('Use at least four examples of each class.')
  const train = groups.flatMap((a) => a.slice(Math.ceil(a.length / 4))),
    test = groups.flatMap((a) => a.slice(0, Math.ceil(a.length / 4)))
  const baseline = tree(train, depth),
    members = [],
    oof = []
  function bag(rows, forest) {
    return Array.from({ length: count }, () => {
      const ids = rows.map(() => Math.floor(r() * rows.length))
      return {
        model: tree(
          ids.map((i) => rows[i]),
          depth,
          forest ? r : null,
        ),
        weight: 1,
        sample: ids.map((i) => data.indexOf(rows[i]) + 1).join(' '),
      }
    })
  }
  let predictAll
  if (mode === 'Stacking') {
    const features = (rows) => {
      const forest = bag(rows, true),
        lr = logistic(rows)
      return (p) => [avg(forest.map((m) => m.model(p))), predict(lr, ...p)]
    }
    const trainGroups = [0, 1].map((c) => train.filter((p) => p[2] === c))
    for (let i = 0; i < 3; i++) {
      const held = trainGroups.flatMap((a) => a.filter((_, j) => j % 3 === i))
      const f = features(train.filter((p) => !held.includes(p)))
      for (const p of held) oof.push([...f(p), p[2], data.indexOf(p) + 1, i + 1])
    }
    const w = logistic(oof),
      f = features(train)
    members.push(
      ...['Forest', 'Logistic'].map((sample, j) => ({ sample, weight: w[j + 1], model: (p) => f(p)[j] })),
    )
    predictAll = (p) => predict(w, ...f(p))
    members.push({ sample: 'Bias', weight: w[0], model: () => 1 })
  } else if (mode === 'AdaBoost') {
    let weights = train.map(() => 1 / train.length)
    for (let i = 0; i < count; i++) {
      const model = tree(train, depth, null, weights)
      const bad = train.map((p) => model(p) !== p[2])
      const error = sum(weights.map((w, i) => (bad[i] ? w : 0)))
      if (error >= 0.5) break
      const weight = rate * 0.5 * Math.log((1 - error) / Math.max(1e-10, error))
      members.push({ model, weight, sample: 'Weighted error ' + error.toFixed(4) })
      if (error < 1e-10) break
      weights = weights.map((w, i) => w * Math.exp(bad[i] ? weight : -weight))
      const z = sum(weights)
      weights = weights.map((w) => w / z)
    }
    if (!members.length) throw Error('No weak learner beat chance. Increase depth.')
  } else members.push(...bag(train, mode === 'Random forest'))
  const vote = (p) => sum(members.map((m) => m.weight * m.model(p))) / sum(members.map((m) => m.weight))
  return { test, baseline, members, score: predictAll || vote, oof }
}
const center = (a) => [0, 1].map((j) => avg(a.map((p) => p[j])))
export function means(data, k, seed, init = 'K-means++', steps = 60) {
  const r = rng(seed),
    centers = [],
    history = []
  while (centers.length < k) {
    const candidates = data.filter((p) => !centers.some((c) => !dist(p, c)))
    if (!candidates.length) throw Error('Use at least K distinct points.')
    const weights = candidates.map((p) =>
      centers.length && init === 'K-means++' ? Math.min(...centers.map((c) => dist(p, c) ** 2)) : 1,
    )
    let t = sum(weights) * r()
    const i = weights.findIndex((x) => (t -= x) <= 0)
    centers.push(candidates[i < 0 ? 0 : i])
  }
  const assign = () =>
    data.map((p) => {
      const d = centers.map((c) => dist(p, c))
      return d.indexOf(Math.min(...d))
    })
  let labels = assign(),
    converged = false
  for (let s = 0; s < steps && !converged; s++) {
    history.push(centers.slice())
    centers.forEach((_, i) => {
      const rows = data.filter((_, j) => labels[j] === i)
      if (rows.length) centers[i] = center(rows)
    })
    const next = assign()
    converged = next.every((x, i) => x === labels[i])
    labels = next
  }
  return {
    labels,
    centers,
    history,
    converged,
    inertia: sum(data.map((p, i) => dist(p, centers[labels[i]]) ** 2)),
  }
}
export function hierarchy(data, k, link, manhattan) {
  if (link === 'Ward' && manhattan) throw Error('Ward requires Euclidean distances.')
  const groups = data.map((_, i) => ({ ids: [i], id: i })),
    merges = []
  let labels
  function capture() {
    labels = data.map((_, i) => groups.findIndex((g) => g.ids.includes(i)))
  }
  const D = data.map((a) =>
    data.map((b) => (manhattan ? Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) : dist(a, b))),
  )
  while (groups.length > 1) {
    if (groups.length === k) capture()
    let best = Infinity,
      a,
      b
    for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++) {
        const x = groups[i].ids,
          y = groups[j].ids
        let d
        if (link === 'Ward')
          d =
            Math.sqrt((2 * x.length * y.length) / (x.length + y.length)) *
            dist(center(x.map((i) => data[i])), center(y.map((i) => data[i])))
        else {
          const z = x.flatMap((i) => y.map((j) => D[i][j]))
          d = link === 'Single' ? Math.min(...z) : link === 'Complete' ? Math.max(...z) : avg(z)
        }
        if (d < best) {
          best = d
          a = i
          b = j
        }
      }
    const x = groups[a],
      y = groups[b]
    groups[a] = { id: data.length + merges.length, ids: x.ids.concat(y.ids) }
    groups.splice(b, 1)
    merges.push([x.id, y.id, best])
  }
  if (k === 1) capture()
  return { labels, merges, order: groups[0].ids }
}
export function silhouette(data, labels) {
  const ids = [...new Set(labels)]
  if (ids.length < 2 || ids.length === data.length) return 'undefined'
  return avg(
    data.map((p, i) => {
      const distances = ids.map((id) =>
        data.filter((_, j) => j !== i && labels[j] === id).map((q) => dist(p, q)),
      )
      const within = distances.splice(ids.indexOf(labels[i]), 1)[0]
      if (!within.length) return 0
      const a = avg(within),
        b = Math.min(...distances.map(avg))
      return (b - a) / (Math.max(a, b) || 1)
    }),
  )
}
