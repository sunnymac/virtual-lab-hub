import {
  avg,
  sum,
  dot,
  linear,
  multipleLinear,
  logistic,
  predict,
  sigmoid,
  rng,
  metric,
  roc,
  knn,
  svm,
} from './engine.js'
import { assert, fmt, table, value as v, n } from './ui.mjs'
import { shuffle } from './engine.js'
import { plot, curve, metrics, log, note, stats, bars } from './plot.mjs'
const sd = (a) => Math.sqrt(avg(a.map((x) => (x - avg(a)) ** 2)))
export function prep(data) {
  const unique = [...new Map(data.map((p) => [JSON.stringify(p), p])).values()]
  const rows = shuffle(v('dedup') === 'Remove' ? unique : data, v('seed'))
  assert(rows.length >= 4, 'Use four or more usable rows.')
  const k = Math.max(2, Math.floor(rows.length * (1 - v('test') / 100)))
  const train = rows.slice(0, k)
  const info = [0, 1].map((j) => {
    const a = train.map((p) => p[j]).filter((x) => x !== null)
    assert(a.length, 'No observed training values for feature ' + (j + 1))
    const mean = avg(a),
      filled = train.map((p) => p[j] ?? mean),
      std = sd(filled),
      lo = Math.min(...filled),
      hi = Math.max(...filled)
    return { mean, std, lo, hi }
  })
  const classes = [...new Set(train.map((p) => p[3] || 'Missing'))]
  const encode = data[0].length > 3 && v('encode') === 'One-hot'
  const after = rows.map((p, i) => [
    i < k ? 'Train' : 'Test',
    ...info.map(({ mean, std, lo, hi }, j) => {
      const x = p[j] ?? mean
      return v('scaling') === 'Z-score'
        ? (x - mean) / (std || 1)
        : v('scaling') === 'Min-max'
          ? (x - lo) / (hi - lo || 1)
          : x
    }),
    ...(encode ? classes.map((c) => +((p[3] || 'Missing') === c)) : p.slice(3)),
    p[2],
  ])
  const x = after.map((p) => p[1]),
    min = Math.min(...x),
    step = (Math.max(...x) - min) / 5 || 1
  const hist = Array.from({ length: 5 }, (_, i) => [
    fmt(min + i * step) + ' to ' + fmt(min + (i + 1) * step),
    0,
  ])
  for (const a of x) hist[Math.min(4, Math.floor((a - min) / step))][1]++
  return (
    stats({
      'Training rows': k,
      'Test rows': rows.length - k,
      'Duplicate rows': data.length - unique.length,
      'Missing features': sum(data.map((p) => p.filter((x) => x === null || x === '').length)),
    }) +
    plot('After scaling · ● train / ■ test', [v('fx'), v('fy')], {
      points: after.map((p, i) => [p[1], p[2], +(i >= k)]),
    }) +
    bars('Histogram · first feature (last bin includes maximum)', hist) +
    table(
      ['Train', 'Mean', 'SD', 'Min', 'Max'],
      info.map((s, i) => [v(i ? 'fy' : 'fx'), ...Object.values(s)]),
    ) +
    note(
      'Means use observed training values. SD includes imputed values. Constant columns use divisor 1. One-hot encoding treats blanks as Missing and maps unseen categories to all zeros.',
    ) +
    '<h3>Before · selected rows</h3>' +
    table(
      [v('fx'), v('fy'), v('target'), ...(data[0].length > 3 ? [v('category')] : [])],
      rows.map((r) => r.map((x) => x ?? 'missing')),
    ) +
    '<h3>After</h3>' +
    table(
      [
        'Split',
        v('fx'),
        v('fy'),
        ...(encode ? classes : data[0].length > 3 ? [v('category')] : []),
        v('target'),
      ],
      after,
    )
  )
}
export function regression(data) {
  const r = rng(v('seed')),
    multi = v('mode') === 'Multiple'
  const rows = shuffle(data, v('seed')).map((p) => [
    ...p.slice(0, -1),
    p.at(-1) + v('noise') * (2 * r() - 1),
  ])
  const split = Math.floor(0.75 * rows.length)
  assert(rows.length >= 6, 'Use at least six rows for a train/test split.')
  const train = rows.slice(0, split),
    X = (p) => [1, ...p.slice(0, -1)],
    loss = []
  let w = [v('intercept'), v('slope'), ...(multi ? [v('second')] : [])]
  const pred = (p) => dot(w, X(p))
  if (v('solver') === 'Least squares') w = multi ? multipleLinear(train) : linear(train)
  if (v('solver') === 'Gradient descent') {
    for (let i = 0; i < v('steps'); i++) {
      const err = train.map((p) => pred(p) - p.at(-1))
      const cost = avg(err.map((a) => a * a))
      assert(cost < 1e25, 'Loss diverged. Reduce learning rate or scale features.')
      loss.push([i, cost])
      w = w.map((a, j) => a - 2 * v('rate') * avg(train.map((p, i) => err[i] * X(p)[j])))
    }
  }
  const score = (set) => {
    const y = set.map((p) => p.at(-1)),
      mu = avg(y),
      e = set.map((p) => p.at(-1) - pred(p)),
      mse = avg(e.map((a) => a * a)),
      varY = avg(y.map((a) => (a - mu) ** 2))
    return [avg(e.map(Math.abs)), mse, Math.sqrt(mse), varY ? 1 - mse / varY : 'undefined']
  }
  const query = [v('x'), ...(multi ? [v('y')] : []), 0]
  const xs = rows.map((p) => p[0]),
    line = [Math.min(...xs), Math.max(...xs)].map((x) => [x, pred([x, ...query.slice(1)])])
  return (
    stats({
      Prediction: pred(query),
      Intercept: w[0],
      Slope: w[1],
      ...(multi ? { 'Slope 2': w[2] } : {}),
    }) +
    plot(
      'Fit · ● train / ■ test' + (multi ? ' · line at second feature = ' + v('y') : ''),
      [v('fx'), v('target')],
      {
        points: rows.map((p, i) => [p[0], p.at(-1), +(i >= split)]),
        lines: [line],
        marks: [[query[0], pred(query), 'Q']],
      },
    ) +
    table(
      ['Split', 'MAE', 'MSE', 'RMSE', 'R²'],
      [
        ['Train', ...score(train)],
        ['Test', ...score(rows.slice(split))],
      ],
    ) +
    plot('Residuals · look for patterns', ['Prediction', 'Actual − fit'], {
      points: rows.map((p, i) => [pred(p), p.at(-1) - pred(p), +(i >= split)]),
    }) +
    (loss.length ? curve('Training loss', loss, 'Iteration', 'MSE') : '') +
    log(
      'Predictions and residuals',
      ['Split', 'Target', 'Fit', 'Residual'],
      rows.map((p, i) => [i < split ? 'Train' : 'Test', p.at(-1), pred(p), p.at(-1) - pred(p)]),
    )
  )
}
export function classify(data) {
  const x = v('x'),
    y = v('y'),
    labels = data.map((p) => p[2]),
    loss = []
  let score,
    t = 0,
    tail = '',
    marks = [[x, y, 'Q']],
    lines = [],
    extra = {},
    field
  if (n === 3) {
    const w = logistic(data, v('steps'), 0.12, v('regularization'), loss)
    score = (x, y) => predict(w, x, y)
    t = v('threshold')
    tail =
      curve('Training loss · L2 included', loss, 'Update', 'Log loss') +
      plot('Sigmoid and cutoff', ['Linear score', 'P(1)'], {
        lines: [
          Array.from({ length: 81 }, (_, i) => [i / 5 - 8, sigmoid(i / 5 - 8)]),
          [
            [-8, t],
            [8, t],
          ],
        ],
      }) +
      table(['Bias', 'Weight 1', 'Weight 2'], [w])
  } else if (n === 4) {
    assert(
      data.every((p) => Math.max(Math.abs(p[0]), Math.abs(p[1])) <= 30),
      'For this solver use features between −30 and 30.',
    )
    const model = svm(data, 250, v('c'), v('kernel').toLowerCase(), v('gamma'), v('degree'))
    score = model.score
    marks.push(...model.support.map((p) => p.slice(0, 2)))
    extra = { 'Support vectors': model.support.length }
    tail = note(
      'Rings mark support vectors. Dashed contours approximate scores ±1. SMO sweeps: ' +
        model.iterations +
        (model.converged
          ? ' · stopped after five unchanged sweeps.'
          : ' · reached limit. Rescale or adjust C.'),
    )
  } else {
    assert(v('k') <= data.length, 'K exceeds the number of rows.')
    const find = (x, y) => knn(data, x, y, v('k'), v('distance').toLowerCase(), v('vote') === 'Distance')
    const m = find(x, y)
    score = (x, y) => find(x, y).prob
    t = 0.5
    lines = m.neighbors.map(({ p }) => [[x, y], p.slice(0, 2)])
    marks.push(...m.neighbors.map(({ p }) => p.slice(0, 2)))
    tail =
      bars(
        'Vote totals · ties choose class 0',
        m.votes.map((a, i) => ['Class ' + i, a]),
      ) +
      table(
        ['x', 'y', 'Class', 'Distance', 'Weight'],
        m.neighbors.map((o) => [...o.p, o.d, o.weight]),
      )
  }
  const decide = (s) => +(n === 5 ? s > t : s >= t)
  const s = score(x, y),
    scores = data.map((p) => score(...p)),
    pred = scores.map(decide)
  field = (x, y) => (n === 5 ? decide(score(x, y)) - 0.5 : score(x, y) - t)
  return (
    stats({
      'Query class': decide(s),
      [n === 4 ? 'Decision score' : n === 5 ? 'Class 1 share' : 'P(class 1)']: s,
      ...extra,
    }) +
    plot('Decision regions · ● 0 / ■ 1 · Q query', [v('fx'), v('fy')], {
      points: data,
      field,
      marks,
      lines,
      margins: n === 4,
    }) +
    tail +
    '<h3>Training metrics</h3>' +
    metrics(labels, pred, 0.5) +
    log(
      'Scores by row',
      ['x', 'y', 'Actual', 'Score', 'Class'],
      data.map((p, i) => [...p, scores[i], pred[i]]),
    )
  )
}
export function validation(data) {
  const mode = v('mode'),
    t = v('threshold'),
    rows = shuffle(
      data.map((p, i) => [...p, i + 1]),
      v('seed'),
    )
  const k = mode === 'Leave-one-out' ? data.length : mode === 'Holdout' ? 1 : v('k')
  assert(k <= data.length && data.length >= 4, 'Use at least four rows, with no more folds than rows.')
  const folds = Array.from({ length: k }, () => [])
  if (mode === 'Holdout') {
    for (let c of [0, 1]) {
      const a = rows.filter((p) => p[2] === c)
      folds[0].push(...a.slice(0, Math.ceil(a.length / 4)))
    }
  } else {
    if (mode === 'Stratified') {
      assert(
        [0, 1].every((c) => rows.filter((p) => p[2] === c).length >= k),
        'Each class needs at least K rows for stratification.',
      )
      rows.sort((a, b) => a[2] - b[2])
    }
    rows.forEach((p, i) => folds[i % k].push(p))
  }
  const labels = [],
    scores = [],
    results = [],
    trace = []
  folds.forEach((test, i) => {
    const train = rows.filter((p) => !test.includes(p))
    assert(
      new Set(train.map((p) => p[2])).size === 2,
      'Training fold lacks a class. Change seed or use stratified folds.',
    )
    const w = logistic(train),
      y = test.map((p) => p[2]),
      s = test.map((p) => predict(w, ...p))
    labels.push(...y)
    scores.push(...s)
    results.push([
      i + 1,
      train.map((p) => p[3]).join(' '),
      test.map((p) => p[3]).join(' '),
      metric(y, s, t).accuracy,
    ])
    test.forEach((p, j) => trace.push([p[3], i + 1, y[j], s[j], +(s[j] >= t)]))
  })
  const { xy, auc } = roc(labels, scores),
    m = metric(labels, scores, t),
    acc = results.map((p) => p[3]),
    fpr = m.fp / (m.fp + m.tn)
  return (
    stats({
      'ROC AUC': auc,
      'Mean accuracy': avg(acc),
      'Fold SD': sd(acc),
      Sensitivity: m.recall,
      FPR: fpr,
    }) +
    plot('Held-out ROC · ring at selected threshold', ['False positive rate', 'True positive rate'], {
      range: [0, 1, 0, 1],
      lines: [
        xy,
        [
          [0, 0],
          [1, 1],
        ],
      ],
      marks: [[fpr, m.recall]],
    }) +
    metrics(labels, scores, t) +
    bars(
      'Accuracy by fold',
      acc.map((x, i) => ['Fold ' + (i + 1), x]),
    ) +
    table(['Fold', 'Train row IDs', 'Test row IDs', 'Accuracy'], results) +
    log('Test scores', ['Row', 'Fold', 'Actual', 'P(1)', 'Class'], trace) +
    log('ROC coordinates', ['FPR', 'TPR'], xy)
  )
}
