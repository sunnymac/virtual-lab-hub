export const $ = (id) => document.getElementById(id)
export const esc = (x) =>
  String(x)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const n = Number(document.body.dataset.practical)
export const put = (id, t) => ($(id).textContent = t)
export function download(name, content) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
export const fmt = (x) =>
  typeof x !== 'number' ? String(x) : Number.isFinite(x) ? String(+x.toFixed(4)) : 'undefined'
export const table = (headers, rows) =>
  '<div class="scroll" tabindex="0"><table><thead><tr>' +
  headers.map((x) => '<th scope="col">' + esc(x) + '</th>').join('') +
  '</tr></thead><tbody>' +
  rows.map((r) => '<tr>' + r.map((x) => '<td>' + esc(fmt(x)) + '</td>').join('') + '</tr>').join('') +
  '</tbody></table></div>'
export function pick(id, label, values, selected) {
  return (
    '<label>' +
    esc(label) +
    '<select id="' +
    id +
    '">' +
    values
      .map((x) => '<option ' + (x === selected ? 'selected' : '') + '>' + esc(x) + '</option>')
      .join('') +
    '</select></label>'
  )
}
export const number = (id, label, value, min, max, step = 1) =>
  '<label>' +
  esc(label) +
  '<input required id="' +
  id +
  '" type="number" value="' +
  value +
  '" min="' +
  min +
  '" max="' +
  max +
  '" step="' +
  step +
  '"></label>'
export const area = (id, label, text, rows = 3, max = 2000) =>
  '<label>' +
  esc(label) +
  '<textarea id="' +
  id +
  '" rows="' +
  rows +
  '" maxlength="' +
  max +
  '" required spellcheck="false">' +
  esc(text) +
  '</textarea></label>'
export const button = (id, title, primary = false) =>
  '<button type="button" id="' +
  id +
  '" ' +
  (primary ? 'class="primary"' : '') +
  '>' +
  esc(title) +
  '</button>'
export const detail = (name, html) =>
  '<details><summary>' + esc(name) + '</summary>' + html + '</details>'
export const value = (id) => ($(id).type === 'number' ? $(id).valueAsNumber : $(id).value)
export const buttons = (...pairs) =>
  '<div class="ml-actions">' + pairs.map((p) => button(...p)).join('') + '</div>'
export const assert = (cond, msg) => {
  if (!cond) throw Error(msg)
}
