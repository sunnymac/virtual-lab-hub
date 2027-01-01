// Tau Prolog core + lists are prepended in the isolated runner.
let session, printed, count
function failure(err) {
  postMessage({ type: 'failure', error: String(err).slice(0, 2000) })
}
const call = (method, ...args) =>
  new Promise((resolve, reject) =>
    session[method](...args, {
      success: resolve,
      fail: () => resolve(null),
      limit: () => reject(Error('Inference limit reached. Check recursive cases.')),
      error: reject,
      script: false,
      html: false,
      url: false,
      file: false,
    }),
  )
async function answers(all) {
  const lines = []
  do {
    const a = await call('answer')
    if (!a) {
      if (printed) lines.push(printed)
      printed = ''
      lines.push(count ? 'No more solutions.' : 'false.')
      break
    }
    lines.push(printed + session.format_answer(a))
    printed = ''
    if (++count >= 50) {
      lines.push('Stopped at 50 solutions.')
      break
    }
  } while (all)
  postMessage({
    type: 'result',
    output: lines.join('\n'),
    more: count < 50 && !lines.at(-1).endsWith('solutions.') && lines.at(-1) !== 'false.',
  })
}
self.onmessage = async ({ data }) => {
  try {
    if (data.action === 'next') return await answers(false)
    session = pl.create(12000)
    printed = ''
    count = 0
    let input = data.stdin + '\n'
    session.standard_input.stream = {
      get(n) {
        if (!input) return 'end_of_stream'
        const s = input.slice(0, n)
        input = input.slice(n)
        return s
      },
      eof: () => !input,
    }
    session.standard_output.stream = {
      put(s) {
        printed += s
        if (printed.length > 8000) throw Error('Output limit reached.')
        return true
      },
      flush: () => true,
    }
    await call('consult', data.code)
    if (data.tree) {
      const edges = []
      if (session.modules.user.rules['parent/2']) {
        await call('query', 'parent(P,C).')
        for (let i = 0; i < 40; i++) {
          const a = await call('answer')
          if (!a) break
          edges.push(['P', 'C'].map((k) => String(a.links[k]).slice(0, 36)))
        }
      }
      postMessage({ type: 'tree', edges })
    }
    if (data.action === 'consult')
      return postMessage({ type: 'result', output: 'Consulted successfully.' })
    await call('query', data.query)
    await answers(data.action === 'all')
  } catch (e) {
    failure(e)
  }
}
