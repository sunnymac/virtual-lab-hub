import { $, put, n, esc, pick, buttons, download, table } from './ui.mjs'

// A sandboxed srcdoc owns the Blob worker. Only a private message port connects it to the UI.
const runner =
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\' blob: https://cdn.jsdelivr.net/pyodide/v0.27.6/full/; connect-src https://cdn.jsdelivr.net/pyodide/v0.27.6/full/; worker-src blob:"><script>onmessage=e=>{const port=e.ports[0];onmessage=null;const worker=new Worker(URL.createObjectURL(new Blob([e.data],{type:"text/javascript"})));port.onmessage=m=>worker.postMessage(m.data);worker.onmessage=m=>port.postMessage(m.data);worker.onerror=m=>{m.preventDefault();port.postMessage({type:"failure",error:m.message||"Worker unavailable"})};onpagehide=()=>worker.terminate()}<\/script>'
const logic = n === 13 || n === 14
const queries =
  n === 13
    ? [
        'bill(Item,3,Cost).',
        'member(X,[2,4,6]).',
        'append(A,B,[1,2]).',
        '[H|T] = [a,b,c].',
        'total([2,4,6],S).',
        'demo.',
        'X is 8 mod 3, X =:= 2.',
      ]
    : [
        'ancestor(X,finn).',
        'sibling(ben,X).',
        'grandparent(X,dev).',
        'parent(alex,X).',
        'child(X,cara).',
        'cousin(dev,X).',
      ]
const source = 'example-' + n + (logic ? '.pl' : '.py')
const fetchText = async (file) => {
  const r = await fetch(file)
  if (!r.ok) throw Error('Could not load ' + file)
  return r.text()
}

function highlight(code) {
  const pattern = logic
    ? /%[^\n]*|'[^'\n]*'|\b[A-Z_]\w*|\b\d+|\bis\b|:-/g
    : /#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:def|if|from|class|as|return|in|for|while|print|import|try|except|else|None|True|False|or|and|with|raise|not|break|continue)\b|\b\d+\.?\d*/g
  let html = '',
    start = 0
  for (const m of code.matchAll(pattern)) {
    const t = m[0],
      kind = /^[#%]/.test(t) ? 'comment' : /^['"]/.test(t) ? 'string' : 'keyword'
    html += esc(code.slice(start, m.index)) + '<span class="' + kind + '">' + esc(t) + '</span>'
    start = m.index + t.length
  }
  return html + esc(code.slice(start)) + '\n'
}
function tree(edges) {
  if (!edges.length) return 'No parent/2 solutions.'
  const levels = new Map(edges.flat().map((x) => [x, 0]))
  for (let i = 0; i < levels.size; i++)
    for (const [a, b] of edges) levels.set(b, Math.max(levels.get(a) + 1, levels.get(b)))
  const depth = Math.max(...levels.values())
  if (depth >= levels.size)
    return 'Cycle detected. Remove circular ancestry.' + table(['Parent', 'Child'], edges)
  const xy = new Map()
  for (let d = 0; d <= depth; d++) {
    const names = [...levels].filter(([, v]) => v === d)
    names.forEach(([name], i) => xy.set(name, [((i + 0.5) * 600) / names.length, d * 68 + 22]))
  }
  return (
    '<h3>Family tree · parents above children</h3><svg role="img" aria-label="Up to 40 derived parent relationships" viewBox="0 0 600 ' +
    (depth * 68 + 50) +
    '">' +
    edges
      .map(([a, b]) => {
        let [x, y] = xy.get(a),
          [u, v] = xy.get(b)
        return (
          '<path stroke="var(--vh-muted)" stroke-width="2" d="M' +
          x +
          ' ' +
          (y + 15) +
          ' L' +
          u +
          ' ' +
          (v - 17) +
          '"/>'
        )
      })
      .join('') +
    [...xy]
      .map(
        ([name, [x, y]]) =>
          '<text fill="currentColor" x="' +
          x +
          '" y="' +
          (y + 5) +
          '" text-anchor="middle">' +
          esc(name.slice(0, 12)) +
          '</text>',
      )
      .join('') +
    '</svg>' +
    table(['Parent', 'Child'], edges)
  )
}

export async function studio(csv) {
  const host = $('studio')
  host.innerHTML =
    '<p class="ml-note">' +
    (logic
      ? 'Tau Prolog 0.3.4 · core and lists. End each query and read/1 input term with a period. Consult refreshes the program. Run Query consults edits automatically. Up to 50 answers and 12,000 inferences per answer.'
      : 'Python · Pyodide 0.27.6. First run needs internet and may download tens of MB from jsDelivr. Imports load supported packages on demand. Use trusted code. Stop discards the worker. Up to 45 seconds per run. ' +
        (n <= 10
          ? 'Use dataset_csv for the current raw CSV. Downloaded programs need a local value for this variable.'
          : '')) +
    '</p><div class="ml-layout editor"><div><h2><label for="ml-code">' +
    (logic ? 'PROLOG program' : 'Python editor') +
    '</label></h2><div id="source"><pre aria-hidden="true" id="numbers"></pre><div><pre id="syntax" aria-hidden="true"></pre><textarea id="ml-code" maxlength="50000" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea></div></div>' +
    buttons(
      ['reset-code', logic ? 'Reset Program' : 'Reset Code'],
      ['free', 'Free coding'],
      ...(n <= 10 ? [['add-csv', 'Insert CSV reader']] : []),
      ['ml-copy', 'Copy Code'],
      ['download-code', 'Download Code'],
    ) +
    '<p id="copy-message" role="status"></p><label>Standard input<textarea id="stdin" maxlength="8000" rows="2"></textarea></label></div><div>' +
    (logic
      ? pick('queries', 'Example queries', queries) +
        '<label>Query<input id="query" maxlength="2000"></label>' +
        buttons(
          ['consult', 'Consult'],
          ['run-code', 'Run Query', true],
          ['next', 'Next Solution'],
          ['all', 'All solutions'],
          ['cancel', 'Stop'],
          ['clear', 'Clear Output'],
        )
      : buttons(['run-code', 'Run Code', true], ['cancel', 'Stop'], ['clear', 'Clear Output'])) +
    '<p id="status" role="status">Loading example…</p><h3>Output</h3><pre id="console" tabindex="0"></pre><div id="graphs"></div><div id="tree"></div></div></div>'
  let frame,
    port,
    limit,
    busy = false,
    more = false,
    generation = 0,
    starter
  const code = $('ml-code')
  function controls() {
    for (const id of ['run-code', 'all', 'consult']) if ($(id)) $(id).disabled = busy || !starter
    $('cancel').disabled = !busy
    if (logic) $('next').disabled = busy || !more
  }
  function sync() {
    $('syntax').scrollTop = $('numbers').scrollTop = code.scrollTop
    $('syntax').scrollLeft = code.scrollLeft
  }
  function edit() {
    $('syntax').innerHTML = highlight(code.value)
    put(
      'numbers',
      code.value
        .split('\n')
        .map((_, i) => i + 1)
        .join('\n'),
    )
    sync()
    more = false
    controls()
  }
  function stop(reason) {
    generation++
    clearTimeout(limit)
    port?.close()
    port = null
    frame?.remove()
    frame = null
    more = busy = false
    controls()
    put('status', reason)
  }
  function timeout(ms) {
    clearTimeout(limit)
    limit = setTimeout(
      () => stop('Timed out. Check loops, recursion or internet access and try again.'),
      ms,
    )
  }
  function clear() {
    put('console', '')
    put('graphs', '')
  }
  function receive({ data: m }) {
    if (!busy) return
    if (m.type === 'tree') {
      $('tree').innerHTML = tree(m.edges)
      return
    }
    if (m.type === 'status') return put('status', m.text)
    if (m.type === 'running') {
      timeout(45000)
      put('status', 'Running…')
      return
    }
    if (m.type === 'failure') {
      put('console', m.error)
      stop(
        logic
          ? 'PROLOG error. Check the program and query.'
          : 'Runtime error. Check internet access and supported imports.',
      )
      return
    }
    if (m.type !== 'result') return
    busy = false
    clearTimeout(limit)
    more = m.more
    controls()
    put('status', m.error ? 'Python error' : 'Finished')
    $('console').textContent +=
      [m.output, m.stderr, m.error].filter(Boolean).join('\n') || 'No text output.'
    for (const [i, png] of (m.graphs || []).entries()) {
      const img = new Image()
      img.alt = 'Python figure ' + (i + 1)
      img.src = 'data:image/png;base64,' + png
      $('graphs').append(img)
    }
  }
  async function run(action) {
    if (busy || !starter) return
    if (!code.value.trim() || (logic && action !== 'consult' && !$('query').value.trim()))
      return put('status', 'Enter a program and a query where required.')
    const id = ++generation
    busy = true
    more = false
    controls()
    if (action !== 'next') {
      clear()
      put('tree', '')
    } else $('console').textContent += '\n'
    put('status', logic ? 'Consulting and solving…' : 'Preparing Python…')
    timeout(logic ? 6000 : 180000)
    try {
      const payload = {
        code: code.value,
        stdin: $('stdin').value,
        science: true,
        csv: csv(),
        action,
        tree: n === 14,
        query: $('query')?.value,
      }
      if (!port) {
        const script = logic
          ? [
              'var window=self;',
              ...(await Promise.all(['tau/core.js', 'tau/lists.js', 'logic-worker.js'].map(fetchText))),
            ].join('\n')
          : await fetchText('../python-programming/assets/worker.js')
        if (id !== generation) return
        const ch = new MessageChannel()
        port = ch.port1
        port.onmessage = receive
        frame = document.createElement('iframe')
        frame.hidden = true
        frame.title = 'Isolated code runner'
        frame.sandbox = 'allow-scripts'
        frame.onload = () => {
          if (id === generation) frame.contentWindow.postMessage(script, '*', [ch.port2])
        }
        frame.srcdoc = runner
        host.append(frame)
      }
      port.postMessage(payload)
    } catch (e) {
      if (id === generation) stop(e.message)
    }
  }
  function reset(free = false) {
    stop('Ready')
    clear()
    put('tree', '')
    put('copy-message', '')
    code.value = free ? '' : starter
    $('stdin').value = n === 13 ? '3.' : n === 12 ? 'Cats chase mice. Cats play.' : ''
    if (logic) $('query').value = $('queries').value = queries[0]
    edit()
  }
  code.oninput = edit
  code.onscroll = sync
  $('reset-code').onclick = () => {
    reset()
    if (logic) run('run-code')
  }
  $('free').onclick = () => {
    reset(true)
    code.focus()
  }
  if (n <= 10)
    $('add-csv').onclick = () => {
      const snippet =
        'import csv, io\nrows = list(csv.DictReader(io.StringIO(dataset_csv)))\nprint(rows[:3])\n'
      if (code.value.length + snippet.length > 50000)
        return put('copy-message', 'Reduce the program before inserting more code.')
      code.setRangeText(snippet + '\n', 0, 0, 'end')
      code.scrollTop = 0
      edit()
      code.focus()
    }
  $('ml-copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.value)
      put('copy-message', 'Copied.')
    } catch {
      code.select()
      put('copy-message', 'Press Ctrl+C or Cmd+C to copy.')
    }
  }
  $('download-code').onclick = () => download(source, code.value)
  $('clear').onclick = clear
  $('cancel').onclick = () => stop('Stopped. Run again to restart.')
  for (const k of ['run-code', 'consult', 'all', 'next']) if ($(k)) $(k).onclick = () => run(k)
  if (logic) {
    $('query').oninput = $('stdin').oninput = () => {
      more = false
      controls()
    }
    $('queries').onchange = () => {
      $('query').value = $('queries').value
      $('query').oninput()
    }
  }
  controls()
  try {
    starter = await fetchText(source)
    reset()
    if (logic) run('run-code')
  } catch (e) {
    put('status', e.message)
  }
}
