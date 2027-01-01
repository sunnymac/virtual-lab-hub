// Known results independent of chart rendering. Run from the subject root.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const E = require('../engine.js')
const { neural, ensembleFit, means, hierarchy, silhouette } = require('../models.mjs')
const near = (a, b, tol = 1e-7) => assert.ok(Math.abs(a - b) < tol, a + ' != ' + b)
const bank = fs
  .readFileSync('questions.txt', 'utf8')
  .trim()
  .split(/\r?\n\r?\n/)
const guides = fs
  .readFileSync('guide.txt', 'utf8')
  .trim()
  .split(/\r?\n\r?\n/)
const lab = JSON.parse(fs.readFileSync('lab.json', 'utf8'))
const unique = new Set()
assert.equal(lab.items.length, 15)
assert.equal(bank.length, 15)
assert.equal(guides.length, 15)
for (const [i, group] of bank.entries()) {
  const { path, id, extra } = lab.items[i]
  assert.equal(id, String(i + 1))
  assert.equal(path, 'practical-' + id + '.html')
  assert.equal(extra, false)
  const lines = group.split(/\r?\n/)
  assert.equal(lines.length, 10)
  for (const line of lines) {
    const fields = line.split('|')
    assert.equal(fields.length, 5)
    assert(fields.every((s) => s.trim()))
    assert.equal(new Set(fields.slice(1, 4)).size, 3)
    unique.add(fields[0])
  }
  const guide = guides[i].split(/\r?\n/)
  assert.equal(guide.length, 14)
  assert(guide.every((x) => x.length > 15))
  assert(guide.slice(9).every((x) => x.split('|').length === 2))
}
assert.equal(unique.size, 150)
assert.deepEqual(E.metric([1, 0, 0, 1], [0.9, 0.7, 0.2, 0.4], 0.5), {
  tp: 1,
  tn: 1,
  fp: 1,
  fn: 1,
  accuracy: 0.5,
  recall: 0.5,
  precision: 0.5,
  f1: 0.5,
})
near(E.roc([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]).auc, 0.75)
near(
  E.knn(
    [
      [0, 0, 1],
      [1, 1, 0],
    ],
    0,
    0,
    2,
    'euclidean',
    true,
  ).prob,
  1,
)
near(
  E.knn(
    [
      [0, 0, 1],
      [0, 0, 0],
    ],
    0,
    0,
    2,
    'euclidean',
    true,
  ).prob,
  0.5,
)
const xor = [
  [0, 0, 0],
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 0],
]
for (const kernel of ['rbf', 'polynomial']) {
  const m = E.svm(xor, 250, 10, kernel, 1, 2)
  assert.deepEqual(
    xor.map((p) => +(m.score(...p) > 0)),
    [0, 1, 1, 0],
  )
  near(E.sum(xor.map((p, i) => m.a[i] * (2 * p[2] - 1))), 0)
  assert(m.a.every((x) => x >= -1e-9 && x <= 10 + 1e-9))
}
const net = neural(xor, { seed: 42, hidden: 4, layers: 1, activation: 'Tanh', rate: 0.3 })
const w = net.weights[0][0][1]
net.step()
assert.notEqual(net.weights[0][0][1], w)
near(net.weights[0][0][1], w - 0.3 * net.grad[0][0][1])
for (let i = 1; i < 500; i++) net.step()
assert.deepEqual(
  xor.map((p) => +(net.forward(...p).at(-1)[0] >= 0.5)),
  [0, 1, 1, 0],
)
assert(net.loss.at(-1)[1] < 0.03)
for (const mode of ['Bagging', 'Random forest', 'AdaBoost', 'Stacking']) {
  const m = ensembleFit(E.points, { seed: 42, count: 12, depth: 2, mode, rate: 0.5 })
  assert(m.test.every((p) => m.score(p) >= 0 && m.score(p) <= 1))
  if (mode === 'Stacking') {
    assert.equal(m.oof.length + m.test.length, E.points.length)
    assert.equal(new Set(m.oof.map((r) => r[3])).size, m.oof.length)
    assert(m.oof.every((r) => !m.test.includes(E.points[r[3] - 1])))
  }
}
const c = means(E.cluster, 3, 42, 'K-means++', 1)
near(c.inertia, 6)
assert(c.centers.some(([x, y]) => x === 0.5 && y === 2.5))
assert.throws(() =>
  means(
    [
      [1, 1],
      [1, 1],
    ],
    2,
    0,
  ),
)
assert.equal(
  silhouette(
    [
      [0, 0],
      [1, 1],
    ],
    [0, 1],
  ),
  'undefined',
)
assert.throws(() => hierarchy(E.cluster, 2, 'Ward', true))
for (const link of ['Single', 'Complete', 'Average', 'Ward']) {
  const h = hierarchy(
    [
      [0, 0],
      [1, 0],
      [8, 0],
      [9, 0],
    ],
    2,
    link,
    false,
  )
  assert.deepEqual(h.labels, [0, 0, 1, 1])
  near(h.merges[0][2], 1)
}
near(
  E.projection(
    [
      [1, 1, 0],
      [2, 2, 0],
      [3, 3, 1],
    ],
    'pca',
  ).variance,
  1,
)
assert.throws(() =>
  E.projection(
    [
      [0, 0, 1],
      [0, 0, 0],
    ],
    'pca',
  ),
)
for (const h of ['manhattan', 'euclidean', 'zero']) {
  const m = E.astar([0, 0], [0, 2], [], h, 3, ['0,1'])
  assert.equal(m.cost, 4)
  assert(m.frames.every((f) => f.g + f.h === f.f))
  assert.equal(m.frames.at(-1).g, 4)
  assert.equal(
    E.astar(
      [0, 0],
      [2, 2],
      [
        [1, 0],
        [1, 1],
        [1, 2],
      ],
      h,
      3,
    ).cost,
    null,
  )
}
console.log('PASS ML V2 known results, 150 unique questions, 75 viva entries, stable routes')
