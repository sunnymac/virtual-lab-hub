import { $, n, assert, table, pick, area, button, download, value, put } from './ui.mjs'
import { points, cluster, shuffle } from './engine.js'

const lines = (header, rows) => [header, ...rows].join('\n')
const classes = lines('x,y,class', points)
const xor = lines('x,y,class', [
  [0, 0, 0],
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 0],
])
const ring = lines(
  'x,y,class',
  Array.from({ length: 24 }, (_, i) => {
    const r = i < 12 ? 1 : 3
    return [
      +(r * Math.cos((i * Math.PI) / 6)).toFixed(2),
      +(r * Math.sin((i * Math.PI) / 6)).toFixed(2),
      +(i >= 12),
    ]
  }),
)
const overlap = classes + '\n1,1,0\n-1,-1,1\n0,2,0\n0,-2,1'
const regression = lines(
  'size,rooms,price',
  Array.from({ length: 14 }, (_, i) => [i + 1, (i % 3) + 1, 1 + 2 * (i + 1) + 3 * ((i % 3) + 1)]),
)
const sample =
  'hours,practice,group,score\n1,2,A,43\n2,3,B,51\n3,,B,63\n4,6,A,72\n4,6,A,72\n5,8,B,83\n6,9,A,90\n7,8,B,93\n8,10,A,97'
const clean = sample.replace('3,,', '3,4,').replace('4,6,A,72\n', '')
const classification = { Overlap: overlap, Separable: classes, Rings: ring }
const presets =
  {
    1: { 'Study records': sample, 'Complete records': clean },
    2: {
      'House prices': regression,
      'Straight line': lines(
        'x,z,target',
        points.map((_, i) => [i, i % 2, 2 * i + 1]),
      ),
    },
    4: { Rings: ring, ...classification },
    7: { XOR: xor, ...classification },
    9: { 'Three clouds': lines('x,y', cluster), Rings: ring },
    10: { Separable: classes, ...classification },
  }[n] || classification

export function parse(text) {
  assert(text.length <= 32000, 'CSV exceeds 32,000 characters.')
  const [header, ...rows] = text
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split(',').map((x) => x.trim()))
  assert(
    header.length >= 2 &&
      header.length <= 12 &&
      new Set(header).size === header.length &&
      header.every((x) => /^[\p{L}_][\p{L}\p{N} _.-]{0,30}$/u.test(x)),
    'Use 2–12 unique column names starting with a letter. Use simple CSV without quotes.',
  )
  assert(
    rows.length >= 2 &&
      rows.length <= 60 &&
      rows.every(
        (r) => r.length === header.length && r.every((x) => x.length <= 64 && !/["\x00-\x1f]/.test(x)),
      ),
    'Use 2–60 rows with equal column counts and short, unquoted cells.',
  )
  return { header, rows }
}
function columns() {
  const { header, rows } = parse(value('csv'))
  const target = n !== 9
  const col = (id, label, index) => pick(id, label, header, header[index])
  $('fields').innerHTML =
    col('fx', 'First feature', 0) +
    col('fy', 'Second feature', 1) +
    (target ? col('target', 'Target', header.length - 1) : '') +
    (n === 1
      ? pick('category', 'Category', ['None', ...header], header.length > 3 ? header[2] : 'None')
      : '')
  put('shape', rows.length + ' rows × ' + header.length + ' columns')
  $('preview').innerHTML = table(header, rows)
}
export function matrix() {
  const { header, rows } = parse(value('csv'))
  const ids = ['fx']
  if (n !== 2 || value('mode') === 'Multiple') ids.push('fy')
  if (n !== 9 && !(n === 10 && value('mode') === 'PCA')) ids.push('target')
  if (n === 1 && value('category') !== 'None') ids.push('category')
  const indexes = ids.map((id) => header.indexOf(value(id)))
  assert(
    new Set(indexes).size === ids.length && !indexes.includes(-1),
    'Choose distinct columns for features and target. Apply CSV after changing headers.',
  )
  const data = []
  for (const row of rows) {
    const p = indexes.map((j) => row[j])
    if (value('missing') === 'Drop rows' && p.includes('')) continue
    assert(value('missing') !== 'Reject' || !p.includes(''), 'Missing cell in a selected column.')
    data.push(
      p.map((v, i) => {
        if (n === 1 && i === 3) return v
        if (v === '' && n === 1 && i < 2 && value('missing') === 'Training mean') return null
        assert(
          v !== '' && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(v) && Math.abs(+v) <= 10000,
          'Supply numbers from −10,000 to 10,000. Drop incomplete rows or change columns.',
        )
        return +v
      }),
    )
  }
  assert(data.length >= 2, 'At least two complete rows are required.')
  if (n > 2 && n !== 9 && !(n === 10 && value('mode') === 'PCA')) {
    assert(
      data.every((p) => [0, 1].includes(p[2])) && new Set(data.map((p) => p[2])).size === 2,
      'Use a binary target with both 0 and 1.',
    )
  }
  return data
}
export function dataset(run, fail) {
  const names = Object.keys(presets)
  $('dataset').innerHTML =
    pick('preset', 'Dataset', names) +
    pick(
      'missing',
      'Missing cells',
      n === 1 ? ['Training mean', 'Drop rows', 'Reject'] : ['Reject', 'Drop rows'],
    ) +
    '<details id="data-tools"><summary>Edit data · <span id="shape"></span></summary><p class="ml-note">Simple UTF-8 CSV with headers, no quotes. Up to 32 KB, 60 rows and 12 columns. Local to this page. Apply after editing.</p><label>Upload CSV<input type="file" accept=".csv,text/csv" id="upload"></label>' +
    area('csv', 'Edit CSV', presets[names[0]], 6, 32000) +
    '<div class="ml-actions">' +
    button('apply', 'Apply CSV', true) +
    button('restore', 'Restore sample') +
    button('sample', 'Download sample') +
    '</div><div class="fields" id="fields"></div><div id="preview"></div></details>'
  function apply() {
    try {
      columns()
      run()
    } catch (e) {
      fail(e)
    }
  }
  function restore() {
    $('csv').value = presets[value('preset')]
    $('upload').value = ''
    apply()
  }
  $('preset').onchange = restore
  $('restore').onclick = restore
  $('apply').onclick = apply
  $('sample').onclick = () => download('sample.csv', presets[value('preset')])
  $('upload').onchange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    try {
      assert(
        file.size <= 32000 && file.name.toLowerCase().endsWith('.csv'),
        'Choose a CSV file up to 32 KB.',
      )
      const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer())
      parse(text)
      $('csv').value = text
      apply()
    } catch (e) {
      fail(e)
    }
  }
  columns()
  return () => value('csv')
}
