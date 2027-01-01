import { neural, ensembleFit, hierarchy, means, silhouette } from './models.mjs'
import { avg, sum, projection } from './engine.js'
import { assert, fmt, table, value as v } from './ui.mjs'
import { plot, curve, metrics, log, note, stats, bars, svg, text, line } from './plot.mjs'

export function networkView(data, net) {
  const score = (x, y) => net.forward(x, y).at(-1)[0]
  const row = v('row') - 1,
    a = net.forward(...data[row]),
    info = []
  const pos = (i, j) => [48 + (i * 416) / (a.length - 1), ((j + 0.5) * 260) / a[i].length]
  let links = '',
    nodes = ''
  a.forEach((layer, i) =>
    layer.forEach((z, j) => {
      const [x, y] = pos(i, j)
      nodes +=
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="15" fill="var(--vh-paper)" stroke="var(--vh-accent)"/>' +
        text(x, y + 4, +z.toFixed(2))
      if (!i) return
      net.weights[i - 1][j].forEach((w, k) => {
        if (k)
          links += line(
            pos(i - 1, k - 1),
            [x, y],
            'opacity=".55" stroke-width="' +
              Math.min(5, 0.5 + Math.abs(w)) +
              '" ' +
              (w < 0 ? 'stroke-dasharray="4 3"' : ''),
          )
        const g = net.grad[i - 1][j][k]
        info.push([i, j + 1, k || 'Bias', w, g, -v('rate') * g])
      })
    }),
  )
  const probs = data.map((p) => score(...p)),
    cost = avg(data.map((p, i) => -Math.log(Math.max(1e-15, p[2] ? probs[i] : 1 - probs[i]))))
  const trace = net.loss
    .filter((_, i) => i % Math.ceil(net.epoch / 150) === 0)
    .concat([[net.epoch, cost]])
  return (
    stats({ Epoch: net.epoch, 'Cross-entropy': cost, 'Row error (p − y)': probs[row] - data[row][2] }) +
    '<figure><figcaption>Forward pass · row ' +
    (row + 1) +
    '</figcaption>' +
    svg('Neuron activations with dashed negative weights', links + nodes, 520, 260) +
    '</figure>' +
    note(
      'Dashed edges have negative weights. Thickness tracks magnitude. Each step updates all weights once using the mean gradient.',
    ) +
    table(
      ['x', 'y', 'Target', 'P(1)', 'Class'],
      data.map((p, i) => [...p, probs[i], +(probs[i] >= 0.5)]),
    ) +
    log(
      'Inspect weights, biases and last update',
      ['Layer', 'Unit', 'From', 'Weight', 'Gradient', 'Change'],
      info,
    ) +
    curve('Learning curve', trace, 'Epoch', 'Loss') +
    plot('Decision regions · ● 0 / ■ 1', [v('fx'), v('fy')], {
      points: data,
      field: (x, y) => score(x, y) - 0.5,
    })
  )
}
export function makeNet(data) {
  return neural(data, {
    seed: v('seed'),
    hidden: v('hidden'),
    layers: v('layers'),
    activation: v('activation'),
    rate: v('rate'),
  })
}
export function ensemble(data) {
  const start = performance.now()
  const { test, baseline, members, score, oof } = ensembleFit(data, {
    seed: v('seed'),
    count: v('count'),
    depth: v('depth'),
    rate: v('rate'),
    mode: v('mode'),
  })
  const elapsed = performance.now() - start
  const scores = test.map(score),
    labels = test.map((p) => p[2])
  const acc = (f) => avg(test.map((p) => +(f(p) === p[2])))
  return (
    stats({ 'Fit time (ms)': elapsed, 'First score': scores[0], 'First class': +(scores[0] >= 0.5) }) +
    bars('Held-out accuracy', [
      ['Single tree', acc(baseline)],
      [v('mode'), acc((p) => +(score(p) >= 0.5))],
    ]) +
    metrics(labels, scores, 0.5) +
    table(
      ['Test row', 'Actual', 'Tree', 'Score', 'Final'],
      test.map((p, i) => [data.indexOf(p) + 1, p[2], baseline(p), scores[i], +(scores[i] >= 0.5)]),
    ) +
    '<h3>First test prediction</h3>' +
    note(
      oof.length
        ? 'The sigmoid combines model scores using the learned coefficients and bias below.'
        : 'The final score is the weighted share of positive votes. Bootstrap row IDs may repeat. AdaBoost stops early after a perfect fit.',
    ) +
    table(
      ['Member', 'Sample / role', 'Output', 'Weight'],
      members.map((m, i) => [i + 1, m.sample, m.model(test[0]), m.weight]),
    ) +
    (oof.length
      ? log(
          'Meta-training rows · held-out base predictions',
          ['Forest', 'Logistic', 'Class', 'Row', 'Fold'],
          oof,
        )
      : '')
  )
}
function dendrogram({ order, merges }, k) {
  const pos = [],
    count = order.length
  let body = ''
  order.forEach((id, i) => {
    const x = 28 + (i * 460) / (count - 1)
    pos[id] = [x, 265]
    if (count <= 24) body += text(x, 283, id + 1)
  })
  const max = merges.at(-1)[2] || 1
  merges.forEach(([a, b, d], i) => {
    const y = 265 - (240 * d) / max
    pos.push([(pos[a][0] + pos[b][0]) / 2, y])
    body +=
      '<path d="M' +
      pos[a].join(' ') +
      'V' +
      y +
      'H' +
      pos[b][0] +
      'V' +
      pos[b][1] +
      '" stroke="var(--vh-accent)" stroke-width="1.8" fill="none"/>'
  })
  const h = ((merges[count - k - 1]?.[2] || 0) + (merges[count - k]?.[2] ?? max * 1.1)) / 2
  return (
    '<figure><figcaption>Dendrogram · cut after ' +
    (count - k) +
    ' merges</figcaption>' +
    svg(
      'Hierarchical merges',
      body + line([14, 265 - (240 * h) / max], [506, 265 - (240 * h) / max], 'stroke-dasharray="5 3"'),
    ) +
    '</figure>'
  )
}
export function clusters(data, steps) {
  const k = v('k'),
    km = v('mode') === 'K-means'
  data = data.map((p) => p.slice(0, 2))
  assert(k <= data.length, 'Choose no more clusters than rows.')
  const fit = (k) => means(data, k, v('seed'), v('init'), steps)
  const m = km ? fit(k) : hierarchy(data, k, v('linkage'), v('distance') === 'Manhattan')
  let head,
    tail,
    marks = [],
    lines = []
  if (km) {
    head = stats({
      Inertia: m.inertia,
      Silhouette: silhouette(data, m.labels),
      Updates: m.history.length,
      Converged: m.converged ? 'Yes' : 'No',
    })
    marks = m.centers.map((c, i) => [...c, 'C' + (i + 1)])
    lines = m.centers.map((c, i) => [...m.history.map((a) => a[i]), c])
    const max = Math.min(6, new Set(data.map(String)).size)
    tail =
      table(
        ['Cluster', 'Mean x', 'Mean y'],
        m.centers.map((c, i) => [i + 1, ...c]),
      ) +
      curve(
        'Elbow · full fits',
        Array.from({ length: max }, (_, i) => [i + 1, means(data, i + 1, v('seed'), v('init')).inertia]),
        'K',
        'Inertia',
      )
  } else {
    head = stats({ Clusters: k, Merges: data.length - k, Linkage: v('linkage') })
    tail =
      dendrogram(m, k) +
      note('Leaf numbers are row IDs. Tied heights are resolved in merge order.') +
      table(
        ['New ID', 'Left', 'Right', 'Height'],
        m.merges.map(([a, b, z], i) => [data.length + i + 1, a + 1, b + 1, z]),
      )
  }
  return (
    head +
    plot('Cluster assignments', [v('fx'), v('fy')], {
      points: data.map((p, i) => [...p, m.labels[i]]),
      marks,
      lines,
    }) +
    tail +
    log(
      'Assignments',
      ['Row', 'x', 'y', 'Cluster'],
      data.map((p, i) => [i + 1, ...p, m.labels[i] + 1]),
    )
  )
}

export function reduce(data) {
  const pca = v('mode') === 'PCA'
  const mu = [0, 1].map((j) => avg(data.map((p) => p[j])))
  const scale = mu.map((m, j) =>
    v('scaling') === 'Z-score' ? Math.sqrt(avg(data.map((p) => (p[j] - m) ** 2))) || 1 : 1,
  )
  const rows = data.map(([x, y, c]) => [(x - mu[0]) / scale[0], (y - mu[1]) / scale[1], pca ? 0 : c])
  const m = projection(rows, v('mode').toLowerCase()),
    w = m.v
  const projected = m.projected.map(([x, c]) => [x, c, c])
  const length = Math.max(...rows.map(([x, y]) => Math.hypot(x, y)))
  const directions = [w, ...(pca ? [[-w[1], w[0]]] : [])]
  let head, tail
  if (pca) {
    head = stats({ 'PC1 share': m.variance, 'PC2 share': 1 - m.variance })
    tail =
      bars('Scree · explained variance fraction', [
        ['PC1', m.variance],
        ['PC2', 1 - m.variance],
      ]) +
      table(
        ['Covariance', 'X', 'Y'],
        m.cov.map((r, i) => [i ? 'Y' : 'X', ...r]),
      )
  } else {
    const groups = [0, 1].map((c) => projected.filter((p) => p[1] === c).map((p) => p[0]))
    const within = sum(groups.map((g) => sum(g.map((x) => (x - avg(g)) ** 2)))),
      between = sum(groups.map((g) => g.length * avg(g) ** 2))
    head = stats({ 'Within scatter': within, 'Between scatter': between, Components: '1 of 1' })
    tail = table(
      ['Class', 'Count', 'Mean', 'Range'],
      groups.map((g, i) => [i, g.length, avg(g), fmt(Math.min(...g)) + ' … ' + fmt(Math.max(...g))]),
    )
  }
  return (
    head +
    plot('Centred features and directions', [v('fx'), v('fy')], {
      points: rows,
      lines: directions.map((u) => [-1, 1].map((a) => u.map((z) => z * a * length))),
    }) +
    table(
      ['Axis', 'x', 'y'],
      directions.map((u, i) => [(pca ? 'PC' : 'LD') + (i + 1), ...u]),
    ) +
    plot('One-dimensional projection', ['Coordinate', pca ? 'All rows' : 'Class'], {
      points: projected,
    }) +
    tail +
    table(
      ['Raw x', 'Raw y', pca ? 'PC1' : 'LD1', ...(pca ? ['Rebuilt x', 'Rebuilt y'] : ['Class'])],
      projected.map(([z, c], i) => [
        ...data[i].slice(0, 2),
        z,
        ...(pca ? w.map((q, j) => mu[j] + z * q * scale[j]) : [c]),
      ]),
    )
  )
}
