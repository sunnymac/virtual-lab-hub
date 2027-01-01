/* Original educational algorithms. MIT. No network or student data collection. */

const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length,
  sum = (a) => a.reduce((s, x) => s + x, 0),
  dot = (a, b) => sum(a.map((x, i) => x * b[i])),
  dist = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])),
  sigmoid = (x) => 1 / (1 + Math.exp(-Math.max(-50, Math.min(50, x)))),
  fmt = (x) => Number(x).toFixed(3)
function rng(seed) {
  let x = seed >>> 0
  return () => (x = (Math.imul(1664525, x) + 1013904223) >>> 0) / 4294967296
}
const points = [
  [-3, -2, 0],
  [-2, -3, 0],
  [-2, -1, 0],
  [-1, -2, 0],
  [-1, 1, 0],
  [0, -1, 0],
  [0, 1, 1],
  [1, -1, 1],
  [1, 2, 1],
  [2, 1, 1],
  [2, 3, 1],
  [3, 2, 1],
]
const cluster = [
  [-3, -2],
  [-3, -1],
  [-2, -2],
  [-2, -1],
  [0, 2],
  [1, 2],
  [0, 3],
  [1, 3],
  [3, -2],
  [4, -2],
  [3, -1],
  [4, -1],
]
function linear(p) {
  let x = avg(p.map((q) => q[0])),
    y = avg(p.map((q) => q[1])),
    d = sum(p.map((q) => (q[0] - x) ** 2))
  if (!d) throw Error('X must have at least two distinct values.')
  let m = sum(p.map((q) => (q[0] - x) * (q[1] - y))) / d
  return [y - m * x, m]
}
function logistic(data, steps = 200, lr = 0.12, lambda = 0, loss = []) {
  let w = [0, 0, 0]
  for (let t = 0; t < steps; t++) {
    let g = [0, 0, 0],
      cost = 0
    for (let [x, y, c] of data) {
      let z = [1, x, y],
        s = dot(w, z),
        e = sigmoid(s) - c
      cost += Math.max(s, 0) - c * s + Math.log1p(Math.exp(-Math.abs(s)))
      g = g.map((v, j) => v + e * z[j])
    }
    loss.push([t, cost / data.length + (lambda * (w[1] ** 2 + w[2] ** 2)) / 2])
    w = w.map((v, j) => v - lr * (g[j] / data.length + (j ? lambda * v : 0)))
  }
  return w
}
const predict = (w, x, y) => sigmoid(dot(w, [1, x, y]))
function metric(labels, probs, threshold) {
  let tp = 0,
    tn = 0,
    fp = 0,
    fn = 0
  labels.forEach((y, i) => {
    let p = probs[i] >= threshold
    if (y && p) tp++
    else if (y) fn++
    else if (p) fp++
    else tn++
  })
  return {
    tp,
    tn,
    fp,
    fn,
    accuracy: (tp + tn) / labels.length,
    precision: tp / (tp + fp || 1),
    recall: tp / (tp + fn || 1),
    f1: (2 * tp) / (2 * tp + fp + fn || 1),
  }
}
function roc(labels, probs) {
  let thresholds = [Infinity, ...[...new Set(probs)].sort((a, b) => b - a)],
    xy = thresholds.map((t) => {
      let m = metric(labels, probs, t)
      return [m.fp / (m.fp + m.tn || 1), m.recall]
    })
  return { xy, auc: sum(xy.slice(1).map((p, i) => ((p[0] - xy[i][0]) * (p[1] + xy[i][1])) / 2)) }
}
function knn(data, x, y, k, kind, weighted = false) {
  let neighbors = data
    .map((p) => ({
      p,
      d: kind === 'manhattan' ? Math.abs(x - p[0]) + Math.abs(y - p[1]) : dist([x, y], p.slice(0, 2)),
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k)
  for (let v of neighbors) v.weight = !weighted ? 1 : neighbors[0].d === 0 ? +(v.d === 0) : 1 / v.d
  const votes = [0, 1].map((c) => sum(neighbors.map((v) => (v.p[2] === c ? v.weight : 0))))
  return { neighbors, votes, prob: votes[1] / sum(votes) }
}
function folds(data, k) {
  return Array.from({ length: k }, (_, i) => data.map((_, j) => j).filter((j) => j % k === i))
}
function legacyNetwork(epochs, lr, h) {
  let r = rng(41),
    w = Array.from({ length: h }, () => [r() - 0.5, r() - 0.5, r() - 0.5]),
    v = Array.from({ length: h + 1 }, () => r() - 0.5),
    d = [
      [0, 0, 0],
      [0, 1, 1],
      [1, 0, 1],
      [1, 1, 0],
    ],
    forward = (x, y) => {
      let z = w.map((a) => sigmoid(dot(a, [1, x, y])))
      return { z, p: sigmoid(dot(v, [1, ...z])) }
    },
    loss = []
  for (let e = 0; e < epochs; e++) {
    for (let [x, y, c] of d) {
      let { z, p } = forward(x, y),
        err = p - c,
        old = v.slice()
      v = v.map((a, j) => a - lr * err * (j ? z[j - 1] : 1))
      w = w.map((a, j) => a.map((q, k) => q - lr * err * old[j + 1] * z[j] * (1 - z[j]) * [1, x, y][k]))
    }
    if (e % Math.max(1, Math.floor(epochs / 100)) === 0 || e === epochs - 1)
      loss.push([
        e + 1,
        avg(
          d.map(([x, y, c]) => {
            let p = forward(x, y).p
            return -c * Math.log(p + 1e-12) - (1 - c) * Math.log(1 - p + 1e-12)
          }),
        ),
      ])
  }
  return { loss, preds: d.map(([x, y, c]) => [x, y, c, forward(x, y).p]), w, v }
}
function stump(data, weights) {
  let best = { error: Infinity }
  for (let j of [0, 1])
    for (let t of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5])
      for (let s of [-1, 1]) {
        let f = (x, y) => s * ([x, y][j] >= t ? 1 : -1),
          err = sum(data.map(([x, y, c], i) => (f(x, y) !== (c ? 1 : -1) ? weights[i] : 0)))
        if (err < best.error) best = { error: err, f, j, t, s }
      }
  return best
}
function ensemble(n, seed) {
  let r = rng(seed),
    data = points.filter((_, i) => i % 4 !== 1),
    test = points.filter((_, i) => i % 4 === 1),
    bag = [],
    boost = [],
    weights = data.map(() => 1 / data.length)
  for (let i = 0; i < n; i++) {
    let sample = data.map(() => data[Math.floor(r() * data.length)])
    bag.push(
      stump(
        sample,
        sample.map(() => 1 / sample.length),
      ),
    )
    let s = stump(data, weights),
      e = Math.min(0.499999, Math.max(1e-6, s.error)),
      a = 0.5 * Math.log((1 - e) / e)
    boost.push({ s, a })
    weights = weights.map(
      (w, j) => w * Math.exp(-a * (data[j][2] ? 1 : -1) * s.f(...data[j].slice(0, 2))),
    )
    let z = sum(weights)
    weights = weights.map((w) => w / z)
  }
  let b = (x, y) => avg(bag.map((s) => (s.f(x, y) + 1) / 2)),
    a = (x, y) => sigmoid(2 * sum(boost.map((q) => q.a * q.s.f(x, y)))) // holdout stacking: train base models on a separate subset, meta on validation
  let base = data.filter((_, i) => i % 3 !== 0),
    meta = data.filter((_, i) => i % 3 === 0),
    lw = logistic(base),
    st = stump(
      base,
      base.map(() => 1 / base.length),
    ),
    features = (x, y) => [predict(lw, x, y), (st.f(x, y) + 1) / 2],
    mw = logistic(
      meta.map(([x, y, c]) => [...features(x, y), c]),
      400,
      0.2,
    ),
    stack = (x, y) => predict(mw, ...features(x, y))
  return { test, bag: b, boost: a, stack, base: (x, y) => predict(logistic(data), x, y) }
}
function kmeans(data, k, steps) {
  let centers = Array.from({ length: k }, (_, i) => data[Math.floor((i * data.length) / k)].slice()),
    labels = []
  const assign = () =>
    data.map((p) => centers.map((c) => dist(p, c)).reduce((best, d, i, a) => (d < a[best] ? i : best), 0))
  for (let t = 0; t < steps; t++) {
    labels = assign()
    centers = centers.map((c, i) => {
      let p = data.filter((_, j) => labels[j] === i)
      return p.length ? [avg(p.map((v) => v[0])), avg(p.map((v) => v[1]))] : c
    })
  }
  labels = assign()
  return { centers, labels, sse: sum(data.map((p, i) => dist(p, centers[labels[i]]) ** 2)) }
}
function hierarchical(data, k, link) {
  let groups = data.map((_, i) => [i]),
    merges = []
  while (groups.length > k) {
    let best = [Infinity, 0, 1]
    for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++) {
        let d = groups[i].flatMap((a) => groups[j].map((b) => dist(data[a], data[b]))),
          v = link === 'single' ? Math.min(...d) : link === 'complete' ? Math.max(...d) : avg(d)
        if (v < best[0]) best = [v, i, j]
      }
    let [v, i, j] = best
    merges.push([groups[i].join(','), groups[j].join(','), v])
    groups[i] = groups[i].concat(groups[j])
    groups.splice(j, 1)
  }
  let labels = data.map((_, i) => groups.findIndex((g) => g.includes(i)))
  return { labels, merges }
}
function projection(data, mode) {
  let m = [avg(data.map((p) => p[0])), avg(data.map((p) => p[1]))],
    center = data.map((p) => [p[0] - m[0], p[1] - m[1]]),
    a = avg(center.map((p) => p[0] ** 2)),
    b = avg(center.map((p) => p[0] * p[1])),
    d = avg(center.map((p) => p[1] ** 2)),
    theta = 0.5 * Math.atan2(2 * b, a - d),
    v = [Math.cos(theta), Math.sin(theta)],
    ev = (a + d + Math.hypot(a - d, 2 * b)) / 2
  if (mode === 'lda') {
    let means = [0, 1].map((c) =>
        [0, 1].map((j) => avg(data.filter((p) => p[2] === c).map((p) => p[j]))),
      ),
      sw = data.map((p) => [p[0] - means[p[2]][0], p[1] - means[p[2]][1]]),
      A = sum(sw.map((p) => p[0] ** 2)) + 0.01,
      B = sum(sw.map((p) => p[0] * p[1])),
      D = sum(sw.map((p) => p[1] ** 2)) + 0.01,
      u = means[1].map((x, i) => x - means[0][i])
    v = [D * u[0] - B * u[1], A * u[1] - B * u[0]]
    let norm = Math.hypot(...v)
    if (!norm) throw Error('The class means coincide.')
    v = v.map((x) => x / norm)
  }
  if (!(a + d)) throw Error('Zero variance. Change one feature.')
  return {
    cov: [
      [a, b],
      [b, d],
    ].map((row) => row.map((q) => (q * data.length) / (data.length - 1))),
    v,
    m,
    projected: center.map((p, i) => [dot(p, v), data[i][2]]),
    variance: ev / (a + d),
  }
}
function tokenize(text, lower = true, stop = true) {
  const common = new Set('a an the is are and or to of in for from on it this that with'.split(' '))
  let words = (lower ? text.toLowerCase() : text).match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [],
    filtered = words.filter((w) => !stop || !common.has(w.toLowerCase())),
    counts = new Map()
  for (let w of filtered) counts.set(w, (counts.get(w) || 0) + 1)
  return { words, filtered, counts: [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) }
}
function prologDemo(a, b, op, list) {
  if (![a, b, ...list].every(Number.isSafeInteger)) throw Error('Use integers only.')
  if (!['+', '-', '*', '/', 'mod'].includes(op)) throw Error('Unknown operator.')
  if (b === 0 && ['/', 'mod'].includes(op)) throw Error('Division and modulo by zero are undefined.')
  let value =
    op === '+'
      ? a + b
      : op === '-'
        ? a - b
        : op === '*'
          ? a * b
          : op === '/'
            ? a / b
            : a - b * Math.floor(a / b)
  return {
    value,
    head: list[0],
    tail: list.slice(1),
    reverse: list.slice().reverse(),
    sum: sum(list),
    length: list.length,
  }
}
function family(facts, person, relation) {
  const names = [...new Set(facts.flat())],
    parents = (x) => facts.filter((p) => p[1] === x).map((p) => p[0]),
    children = (x) => facts.filter((p) => p[0] === x).map((p) => p[1])
  let matches = []
  if (relation === 'parent') matches = parents(person)
  else if (relation === 'child') matches = children(person)
  else if (relation === 'sibling')
    matches = parents(person)
      .flatMap(children)
      .filter((x) => x !== person)
  else if (relation === 'grandparent') matches = parents(person).flatMap(parents)
  else if (relation === 'ancestor') {
    let seen = new Set([person]),
      queue = parents(person)
    while (queue.length) {
      let x = queue.shift()
      if (seen.has(x)) continue
      seen.add(x)
      matches.push(x)
      queue.push(...parents(x))
    }
  } else throw Error('Unknown relation.')
  return { names, matches: [...new Set(matches)].sort() }
}
function astar(start, goal, blocked, heuristic = 'manhattan', size = 6, heavy = []) {
  let key = (p) => p.join(','),
    walls = new Set(blocked.map(key)),
    valid = (p) => p.length === 2 && p.every((x) => Number.isInteger(x) && x >= 0 && x < size)
  if (![start, goal, ...blocked].every(valid))
    throw Error('Coordinates must be integers inside the grid.')
  if (walls.has(key(start)) || walls.has(key(goal))) throw Error('Start and goal cannot be blocked.')
  const frames = [],
    cost = (p) => (heavy.includes(key(p)) ? 5 : 1)
  let h = (p) =>
      heuristic === 'zero'
        ? 0
        : heuristic === 'euclidean'
          ? Math.hypot(p[0] - goal[0], p[1] - goal[1])
          : Math.abs(p[0] - goal[0]) + Math.abs(p[1] - goal[1]),
    open = [{ p: start, g: 0, f: h(start) }],
    best = new Map([[key(start), 0]]),
    prev = new Map(),
    expanded = []
  while (open.length) {
    open.sort((a, b) => a.f - b.f || b.g - a.g || a.p[0] - b.p[0] || a.p[1] - b.p[1])
    let { p, g } = open.shift(),
      k = key(p)
    if (g !== best.get(k)) continue
    expanded.push(p)
    frames.push({ p, g, h: h(p), f: g + h(p), open: open.filter((v) => v.g === best.get(key(v.p))) })
    if (k === key(goal)) {
      let path = [p]
      while (prev.has(k)) {
        p = prev.get(k)
        k = key(p)
        path.push(p)
      }
      return { path: path.reverse(), cost: g, expanded, frames }
    }
    for (let [dr, dc] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      let q = [p[0] + dr, p[1] + dc],
        z = key(q)
      if (valid(q) && !walls.has(z) && g + cost(q) < (best.get(z) ?? Infinity)) {
        best.set(z, g + cost(q))
        prev.set(z, p)
        open.push({ p: q, g: g + cost(q), f: g + cost(q) + h(q) })
      }
    }
    frames.at(-1).open = open.filter((v) => v.g === best.get(key(v.p)))
  }
  return { path: [], cost: null, expanded, frames }
}

function multipleLinear(p) {
  if (p.length < 3) throw Error('At least three rows are needed.')
  let x = avg(p.map((r) => r[0])),
    z = avg(p.map((r) => r[1])),
    y = avg(p.map((r) => r[2])),
    A = sum(p.map((r) => (r[0] - x) ** 2)),
    D = sum(p.map((r) => (r[1] - z) ** 2)),
    B = sum(p.map((r) => (r[0] - x) * (r[1] - z))),
    u = sum(p.map((r) => (r[0] - x) * (r[2] - y))),
    v = sum(p.map((r) => (r[1] - z) * (r[2] - y))),
    det = A * D - B * B
  if (!A || !D || det <= 1e-10 * A * D) throw Error('Use nonconstant, noncollinear features.')
  let w = (D * u - B * v) / det,
    t = (A * v - B * u) / det
  return [y - w * x - t * z, w, t]
}

export {
  sum,
  avg,
  dist,
  dot,
  sigmoid,
  fmt,
  rng,
  points,
  cluster,
  linear,
  multipleLinear,
  logistic,
  predict,
  metric,
  roc,
  knn,
  folds,
  projection,
  tokenize,
  prologDemo,
  family,
  astar,
  kmeans,
  hierarchical,
  ensemble,
  legacyNetwork as network,
}
export { svm } from './svm.mjs'
export function shuffle(rows, seed) {
  const r = rng(seed),
    a = rows.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
