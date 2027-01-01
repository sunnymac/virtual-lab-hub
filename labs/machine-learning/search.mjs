import { $, assert, value as v, put, buttons } from './ui.mjs'
import { astar } from './engine.js'
import { stats, note, log } from './plot.mjs'
export function grid(fail) {
  let size, start, goal, walls, heavy, result, i, timer
  const k = (p) => p.join(',')
  function pause() {
    clearInterval(timer)
    timer = null
  }
  function init() {
    pause()
    const next = v('size')
    assert(Number.isInteger(next) && next >= 3 && next <= 10, 'Select a grid size from 3 to 10.')
    size = next
    start = [0, 0]
    goal = [size - 1, size - 1]
    walls = new Set(Array.from({ length: size - 2 }, (_, i) => k([i, Math.floor(size / 2)])))
    heavy = new Set()
    $('board').innerHTML = Array.from(
      { length: size * size },
      (_, i) => '<button type="button" data-cell="' + k([Math.floor(i / size), i % size]) + '"></button>',
    ).join('')
    $('board').style.gridTemplateColumns = 'repeat(' + size + ',1fr)'
    prepare()
  }
  function prepare() {
    pause()
    i = 0
    result = astar(
      start,
      goal,
      [...walls].map((x) => x.split(',').map(Number)),
      v('heuristic').toLowerCase(),
      size,
      [...heavy],
    )
    draw()
  }
  function draw() {
    const frame = result.frames[i - 1],
      end = i === result.frames.length
    const closed = result.expanded.slice(0, i).map(k),
      open = frame?.open.map((x) => k(x.p)) || [k(start)]
    const path = end ? result.path.map(k) : []
    for (const b of $('board').children) {
      const cell = b.dataset.cell
      const state = walls.has(cell)
        ? 'wall'
        : path.includes(cell)
          ? 'path'
          : closed.includes(cell)
            ? 'closed'
            : open.includes(cell)
              ? 'open'
              : 'empty'
      b.className = state
      b.textContent =
        cell === k(start)
          ? 'S'
          : cell === k(goal)
            ? 'G'
            : walls.has(cell)
              ? '×'
              : path.includes(cell)
                ? '◆'
                : heavy.has(cell)
                  ? '5'
                  : closed.includes(cell)
                    ? String(closed.indexOf(cell) + 1)
                    : open.includes(cell)
                      ? '○'
                      : '·'
      b.setAttribute('aria-label', 'Cell ' + cell + ' ' + state + ' ' + b.textContent)
    }
    $('ml-result').innerHTML =
      stats({
        Current: frame ? k(frame.p) : 'Ready',
        Expanded: i,
        Cost: end ? (result.cost ?? 'No path') : 'Pending',
        ...(frame ? { G: frame.g, H: frame.h, F: frame.f } : {}),
      }) +
      note('Open: ' + (open.join(' · ') || 'empty')) +
      note('Closed in order: ' + (closed.join(' · ') || 'empty')) +
      (end ? note(path.length ? 'Route: ' + path.join(' → ') : 'No path exists.') : '') +
      log(
        'Expansion sequence',
        ['Row, column', 'G', 'H', 'F'],
        result.frames.slice(0, i).map((f) => [k(f.p), f.g, f.h, f.f]),
      )
    if (end) pause()
  }
  function step() {
    if (i < result.frames.length) i++
    draw()
  }
  function play() {
    pause()
    if (i < result.frames.length) timer = setInterval(step, 200)
  }
  $('controls').insertAdjacentHTML(
    'beforeend',
    buttons(['step', 'Step'], ['pause', 'Pause'], ['resume', 'Resume'], ['finish', 'Finish']),
  )
  $('visual').innerHTML =
    '<div id="board" aria-label="Search grid"></div>' +
    note(
      'S start · G goal · × wall · 5 entry cost · ○ open · numbers show closed order · ◆ path. Move horizontally or vertically for 1 unless weighted. Editing restarts the search.',
    )
  $('board').onclick = (e) => {
    const cell = e.target.dataset.cell
    if (!cell) return
    const mode = v('tool'),
      p = cell.split(',').map(Number)
    if (cell === k(start) || cell === k(goal))
      return put('problem', 'Select an empty destination. Move an endpoint before editing its cell.')
    put('problem', '')
    const wall = walls.delete(cell),
      weighted = heavy.delete(cell)
    if (mode === 'Start') start = p
    if (mode === 'Goal') goal = p
    if (mode === 'Wall' && !wall) walls.add(cell)
    if (mode === 'Cost 5' && !weighted) heavy.add(cell)
    prepare()
  }
  $('step').onclick = () => {
    pause()
    step()
  }
  $('pause').onclick = pause
  $('resume').onclick = play
  $('finish').onclick = () => {
    i = result.frames.length
    draw()
  }
  $('heuristic').onchange = prepare
  $('size').oninput = () => {
    pause()
    const invalid = !$('size').validity.valid
    $('board').inert = invalid
    for (const id of ['step', 'pause', 'resume', 'finish', 'heuristic', 'tool']) $(id).disabled = invalid
  }
  $('size').onchange = () => {
    try {
      init()
      put('problem', '')
    } catch (e) {
      fail(e)
    }
  }
  init()
  return {
    run() {
      if (size !== v('size')) init()
      prepare()
      step()
      play()
    },
    pause,
  }
}
