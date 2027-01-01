import { fmt, esc, table, detail } from './ui.mjs'
import { metric } from './engine.js'
const colors = ['#2486bf', '#df742f', '#9263e1', '#098974', '#d45487', '#b28c12']
export const stats = (obj) =>
  '<div class="readings">' +
  Object.entries(obj)
    .map(([k, v]) => '<div><small>' + esc(k) + '</small><strong>' + esc(fmt(v)) + '</strong></div>')
    .join('') +
  '</div>'
export const note = (s) => '<p class="ml-note">' + esc(s) + '</p>'
export const log = (title, headers, rows) => detail(title, table(headers, rows))
export function metrics(labels, scores, t) {
  const m = metric(labels, scores, t)
  return (
    stats({ Accuracy: m.accuracy, Precision: m.precision, Recall: m.recall, F1: m.f1 }) +
    table(
      ['Actual ↓', 'Predicted 0', 'Predicted 1'],
      [
        ['0', m.tn + ' TN', m.fp + ' FP'],
        ['1', m.fn + ' FN', m.tp + ' TP'],
      ],
    ) +
    note('Undefined ratios use zero. Positive class = 1.')
  )
}
export const svg = (title, body, w = 520, h = 304) =>
  '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(title) + '">' + body + '</svg>'
export const line = (a, b, attributes = '') =>
  '<path d="M' + a.join(' ') + ' L' + b.join(' ') + '" stroke="currentColor" ' + attributes + '/>'
export function text(x, y, s, attr = '') {
  return (
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="middle" fill="currentColor" font-size="13" ' +
    attr +
    '>' +
    esc(s) +
    '</text>'
  )
}
const span = (a) => {
  let lo = Math.min(...a),
    hi = Math.max(...a),
    pad = (hi - lo) * 0.1 || 1
  return [lo - pad, hi + pad]
}
export function plot(
  title,
  axes,
  { points = [], lines = [], marks = [], field, margins = false, range, bars = false },
) {
  const all = [...points, ...lines.flat(), ...marks]
  const [l, r, b, t] = range || [...span(all.map((p) => p[0])), ...span(all.map((p) => p[1]))]
  const X = (x) => 68 + (428 * (x - l)) / (r - l),
    Y = (y) => 252 - (232 * (y - b)) / (t - b)
  let body = ''
  if (field) body += regions(field, l, r, b, t, margins)
  for (let i = 0; i <= 4; i++) {
    const x = l + ((r - l) * i) / 4,
      y = b + ((t - b) * i) / 4
    body +=
      line([X(x), 20], [X(x), 252], 'opacity=".16"') +
      line([68, Y(y)], [496, Y(y)], 'opacity=".16"') +
      text(X(x), 270, +x.toPrecision(3)) +
      text(40, Y(y) + 4, +y.toPrecision(3))
  }
  body += text(282, 295, axes[0]) + text(12, 136, axes[1], 'transform="rotate(-90 12 136)"')
  for (const [i, pts] of lines.entries())
    body +=
      '<polyline points="' +
      pts.map(([x, y]) => [X(x), Y(y)].join(',')).join(' ') +
      '" stroke="' +
      (i ? colors[(i - 1) % 6] : 'var(--vh-accent)') +
      '" stroke-width="2.5" fill="none"/>'
  for (let [x, y, c = 0] of points) {
    const attr = ' fill="' + colors[Math.abs(c) % 6] + '" stroke="currentColor" stroke-width=".8"/>'
    if (bars)
      body +=
        '<rect x="' +
        (X(x) - 12) +
        '" y="' +
        Y(y) +
        '" width="24" height="' +
        Math.max(0, Y(0) - Y(y)) +
        '"' +
        attr
    else
      body +=
        c % 2
          ? '<rect x="' + (X(x) - 4.5) + '" y="' + (Y(y) - 4.5) + '" width="9" height="9"' + attr
          : '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5"' + attr
  }
  for (const [x, y, label] of marks)
    body +=
      '<circle cx="' +
      X(x) +
      '" cy="' +
      Y(y) +
      '" r="10" fill="none" stroke="currentColor" stroke-width="2"/>' +
      text(X(x), Y(y) - 13, label || '')
  return '<figure><figcaption>' + esc(title) + '</figcaption>' + svg(title, body) + '</figure>'
}
export const curve = (title, xy, a, b) =>
  plot(title, [a, b], { lines: [xy] }) + log(title + ' · data', [a, b], xy)
export const bars = (title, rows) =>
  '<figure><figcaption>' +
  esc(title) +
  '</figcaption>' +
  rows
    .map(
      ([label, x]) =>
        '<div class="bar"><span>' +
        esc(label) +
        '</span><meter min="0" max="' +
        Math.max(...rows.map((r) => r[1]), 1) +
        '" value="' +
        x +
        '"></meter><b>' +
        fmt(x) +
        '</b></div>',
    )
    .join('') +
  '</figure>'

// Interpolate zero and unit contours on the same sampled score grid as the fill.
// Triangulating crossing cells resolves ambiguous corners consistently.
function regions(field, l, r, b, t, margins) {
  const cols = 56,
    rows = 32,
    dx = 428 / cols,
    dy = 232 / rows
  const grid = Array.from({ length: rows + 1 }, (_, j) =>
    Array.from({ length: cols + 1 }, (_, i) => [
      68 + i * dx,
      20 + j * dy,
      field(l + (i * (r - l)) / cols, t - (j * (t - b)) / rows),
    ]),
  )
  let fill = '',
    boundary = '',
    margin = ''
  const point = ([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)
  for (let j = 0; j < rows; j++) {
    let start = -1
    for (let i = 0; i < cols; i++) {
      const corners = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]]
      const full = corners.every((p) => p[2] >= 0)
      if (full && start === -1) start = i
      if (start !== -1 && (!full || i === cols - 1)) {
        fill +=
          'M' +
          point(grid[j][start]) +
          'h' +
          (i + Number(full) - start) * dx +
          'v' +
          dy +
          'H' +
          grid[j][start][0] +
          'Z'
        start = -1
      }
      for (const level of margins ? [-1, 0, 1] : [0]) {
        if (corners.every((p) => p[2] >= level) || corners.every((p) => p[2] < level)) continue
        for (const tri of [
          [0, 1, 2],
          [0, 2, 3],
        ]) {
          const inside = [],
            cross = []
          for (let k = 0; k < 3; k++) {
            const a = corners[tri[k]],
              b = corners[tri[(k + 1) % 3]]
            if (a[2] >= level) inside.push(a)
            if (a[2] >= level === b[2] >= level) continue
            const f = (level - a[2]) / (b[2] - a[2])
            const p = [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]
            inside.push(p)
            cross.push(p)
          }
          if (!level && inside.length) fill += 'M' + inside.map(point).join('L') + 'Z'
          if (cross.length === 2) {
            const d = 'M' + cross.map(point).join('L')
            if (level) margin += d
            else boundary += d
          }
        }
      }
    }
  }
  return (
    '<path fill="' +
    colors[0] +
    '" opacity=".16" fill-rule="evenodd" d="M68 20H496V252H68Z' +
    fill +
    '"/>' +
    '<path fill="' +
    colors[1] +
    '" opacity=".18" d="' +
    fill +
    '"/>' +
    '<path stroke="currentColor" stroke-width="2" fill="none" d="' +
    boundary +
    '"/>' +
    '<path stroke="currentColor" opacity=".7" fill="none" stroke-dasharray="3 2" d="' +
    margin +
    '"/>'
  )
}
