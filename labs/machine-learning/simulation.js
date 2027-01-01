import { $, n, put, assert, value as v, pick, number as num, area, buttons, button } from './ui.mjs'
import { dataset, matrix } from './data.mjs'
import { prep, regression, classify, validation } from './basics.mjs'
import { networkView, makeNet, ensemble, clusters, reduce } from './advanced.mjs'
import { detect, stopDetector } from './photos.mjs'
import { applications, image, loadImage, nlp } from './applications.mjs'
import { grid } from './search.mjs'

const seed = num('seed', 'Random seed', 42, 0, 99999)
const query =
  num('x', 'Query x', n === 2 ? 6 : 1, -10000, 10000, 'any') +
  num('y', 'Query y', 0.5, -10000, 10000, 'any')
const threshold = num('threshold', 'Threshold', 0.5, 0, 1, 0.01)
const distance = pick('distance', 'Distance', ['Euclidean', 'Manhattan'])
const learning = num('rate', 'Learning rate', 0.3, 0.001, 2, 'any')
const mode = (...names) => pick('mode', 'Method', names)
const settings = {
  1:
    pick('dedup', 'Duplicates', ['Remove', 'Keep']) +
    pick('encode', 'Category', ['One-hot', 'Keep']) +
    pick('scaling', 'Scaling', ['Z-score', 'Min-max', 'None']) +
    num('test', 'Test %', 25, 10, 50) +
    seed,
  2:
    mode('Simple', 'Multiple') +
    pick('solver', 'Fit', ['Least squares', 'Gradient descent', 'Manual']) +
    query +
    num('noise', 'Noise ±', 0, 0, 30, 'any') +
    seed +
    num('slope', 'Slope', 1, -100, 100, 'any') +
    num('second', 'Slope 2', 0, -100, 100, 'any') +
    num('intercept', 'Intercept', 0, -100, 100, 'any') +
    num('rate', 'Learning rate', 0.004, 0.000001, 1, 'any') +
    num('steps', 'Iterations', 100, 1, 2000),
  3:
    query +
    threshold +
    num('regularization', 'L2 penalty', 0.01, 0, 5, 'any') +
    num('steps', 'Iterations', 200, 1, 2000),
  4:
    pick('kernel', 'Kernel', ['RBF', 'Linear', 'Polynomial']) +
    num('c', 'C', 2, 0.01, 100, 'any') +
    num('gamma', 'Gamma', 0.5, 0.001, 5, 'any') +
    num('degree', 'Degree', 2, 1, 4) +
    query,
  5:
    num('k', 'Neighbours', 3, 1, 60) + distance + pick('vote', 'Voting', ['Uniform', 'Distance']) + query,
  6:
    mode('Stratified', 'K-fold', 'Holdout', 'Leave-one-out') +
    num('k', 'Folds', 4, 2, 60) +
    threshold +
    seed,
  7:
    num('hidden', 'Hidden units', 4, 1, 7) +
    num('layers', 'Hidden layers', 1, 1, 2) +
    pick('activation', 'Activation', ['Tanh', 'Sigmoid']) +
    learning +
    num('epochs', 'Epochs', 500, 1, 5000) +
    seed +
    num('row', 'Inspect row', 1, 1, 60),
  8:
    mode('Bagging', 'Random forest', 'AdaBoost', 'Stacking') +
    num('count', 'Estimators', 10, 1, 40) +
    num('depth', 'Max depth', 2, 1, 6) +
    learning +
    seed,
  9:
    mode('K-means', 'Hierarchical') +
    num('k', 'Clusters / cut', 3, 1, 6) +
    pick('init', 'Initialization', ['K-means++', 'Random']) +
    seed +
    distance +
    pick('linkage', 'Linkage', ['Average', 'Complete', 'Single', 'Ward']),
  10: mode('PCA', 'LDA') + pick('scaling', 'Scaling', ['None', 'Z-score']),
  11:
    mode('Recommendation', 'Sentiment', 'Image captioning', 'Object detection') +
    num('action', 'Action', 3, 0, 5) +
    num('comedy', 'Comedy', 1, 0, 5) +
    num('science', 'Science', 5, 0, 5) +
    area(
      'positive',
      'Positive training text',
      'good excellent love happy great amazing good useful nice enjoyable',
    ) +
    area(
      'negative',
      'Negative training text',
      'bad poor hate awful terrible sad bad broken boring disappointing',
    ) +
    area('review', 'Test review', 'A good and useful film') +
    pick('scene', 'Built-in drawing', ['Pair', 'Trio']) +
    pick('detector', 'Model', ['Drawings', 'EfficientDet Lite0']) +
    num('confidence', 'Minimum score', 0.6, 0, 1, 0.01) +
    '<label>Local image · 2 MB max<input type="file" id="image" accept="image/png,image/jpeg,image/webp"></label>',
  12:
    area(
      'text',
      'Text · one document per sentence',
      'Cats are running. Children chased mice! Cats and dogs are running.',
      5,
    ) +
    pick('lower', 'Lowercase', ['Yes', 'No']) +
    pick('stop', 'Stop words', ['Remove', 'Keep']) +
    pick('punctuation', 'Punctuation', ['Strip', 'Keep']) +
    pick('wordform', 'Word form', ['Original', 'Stem', 'Dictionary lemma']) +
    num('grams', 'N-gram size', 1, 1, 3) +
    pick('matrix', 'Matrix', ['TF-IDF', 'Bag of words']),
  15:
    num('size', 'Grid width', 6, 3, 10) +
    pick('tool', 'Click to place', ['Wall', 'Start', 'Goal', 'Cost 5', 'Erase']) +
    pick('heuristic', 'Heuristic', ['Manhattan', 'Euclidean', 'Zero']),
}
const tips = {
  1: 'Edit the table to add a missing value. Compare training means before and after changing the split.',
  2: 'Use Manual to move the line. Then compare both fitted models on the same split.',
  3: 'Raise the threshold and watch false negatives. The background follows the cutoff.',
  4: 'Try Linear on the rings, then switch back to RBF. Compare the scores at the centre.',
  5: 'Move the query with x and y. Lines connect its nearest neighbours.',
  6: 'Each fold fits logistic regression on its training rows. The cutoff changes the operating point.',
  7: 'Step or train, then select a row to inspect its activations. Changing model settings initializes new weights.',
  8: 'Compare on the same holdout. Change the seed to test sensitivity to sampling.',
  9: 'Step moves the centroids once. Switch to Hierarchical to cut the merge tree.',
  10: 'PCA ignores the labels. Switch to LDA to include class separation.',
  11: 'Choose one of four applications. Change the inputs to compare outputs.',
  12: 'Compare raw counts and TF-IDF for a term that appears in several sentences.',
  15: 'Edit the grid, then step through the search. Choose Zero to compare with Dijkstra.',
}

export function start() {
  let csv = () => ''
  function mount() {
    const label =
      {
        1: 'Transform',
        2: 'Fit & predict',
        3: 'Train',
        4: 'Train',
        5: 'Predict',
        6: 'Evaluate',
        7: 'Train',
        8: 'Train',
        9: 'Run',
        10: 'Project',
        12: 'Process',
        15: 'Start',
      }[n] || 'Run'
    $('experiment').innerHTML =
      '<div class="ml-layout"><form id="ml-form" class="ml-card" novalidate><h2>Experiment</h2><p class="ml-note">' +
      tips[n] +
      '</p><div class="fields" id="dataset"></div><div id="controls" class="fields">' +
      settings[n] +
      '</div>' +
      '<div class="ml-actions"><button id="run" class="primary">' +
      label +
      '</button>' +
      ([7, 9].includes(n) ? button('step', 'Step') : '') +
      (n === 7 ? button('pause', 'Pause') + button('stop', 'Stop') : '') +
      button('ml-reset', 'Reset') +
      '</div><p role="alert" id="problem"></p></form>' +
      '<section class="ml-card"><h2>Results</h2><div id="visual"></div><div aria-live="polite" id="ml-result"></div></section></div>'
    const form = $('ml-form'),
      out = $('ml-result')
    let timer,
      net,
      step = 0,
      search
    function pause() {
      clearTimeout(timer)
      timer = null
      search?.pause()
    }
    function fail(e) {
      pause()
      out.replaceChildren()
      put('problem', e.message)
    }
    function visibility() {
      const mode = $('mode')?.value
      const show = (ids, yes) =>
        ids.split(' ').forEach((id) => {
          $(id).disabled = !yes
          $(id).closest('label').hidden = !yes
        })
      if (n === 2) {
        const solver = v('solver')
        show('y fy', mode === 'Multiple')
        show('rate steps', solver === 'Gradient descent')
        show('intercept slope', solver !== 'Least squares')
        show('second', solver !== 'Least squares' && mode === 'Multiple')
      }
      if (n === 4) {
        show('degree', v('kernel') === 'Polynomial')
        show('gamma', v('kernel') !== 'Linear')
      }
      if (n === 6) show('k', ['Stratified', 'K-fold'].includes(mode))
      if (n === 10) show('target', mode === 'LDA')
      if (n === 8) show('rate', mode === 'AdaBoost')
      if (n === 9) {
        show('init seed', mode === 'K-means')
        show('distance linkage', mode !== 'K-means')
        $('step').hidden = mode !== 'K-means'
      }
      if (n === 11) {
        show('action comedy science', mode === 'Recommendation')
        show('positive negative review', mode === 'Sentiment')
        const photo = mode === 'Object detection' && v('detector') === 'EfficientDet Lite0'
        show('detector', mode === 'Object detection')
        show('scene', !photo && (mode === 'Image captioning' || mode === 'Object detection'))
        show('confidence image', mode === 'Image captioning' || mode === 'Object detection')
        if (!photo) stopDetector()
      }
    }
    function run(action = 'run') {
      pause()
      put('problem', '')
      try {
        visibility()
        const bad = form.querySelector(':invalid')
        assert(!bad, bad?.labels?.[0]?.firstChild.textContent + ' · ' + bad?.validationMessage)
        if (n === 15) return search.run()
        if (n === 11 && v('mode') === 'Object detection' && v('detector') === 'EfficientDet Lite0')
          return detect(out, image, action === 'run')
        const data = n <= 10 ? matrix() : null
        if (n === 7) {
          assert(v('row') <= data.length, 'Choose an inspection row present in this dataset.')
          if (!net || (net.epoch >= v('epochs') && action !== 'preview')) net = makeNet(data)
          const tick = () => {
            const count = Math.min(action === 'step' ? 1 : 10, v('epochs') - net.epoch)
            for (let j = 0; j < count; j++) net.step()
            out.innerHTML = networkView(data, net)
            if (action === 'run' && net.epoch < v('epochs')) timer = setTimeout(tick, 55)
          }
          if (action === 'preview') out.innerHTML = networkView(data, net)
          else tick()
        } else if (n === 9) {
          step = action === 'step' ? step + 1 : action === 'preview' ? 0 : 60
          out.innerHTML = clusters(data, step)
        } else
          out.innerHTML = {
            1: prep,
            2: regression,
            3: classify,
            4: classify,
            5: classify,
            6: validation,
            8: ensemble,
            10: reduce,
            11: applications,
            12: nlp,
          }[n](data)
      } catch (e) {
        fail(e)
      }
    }
    const preview = () => {
      net = null
      step = 0
      if (n === 7) $('row').value = 1
      run('preview')
    }
    if (n <= 10) csv = dataset(preview, fail)
    if (n === 15) search = grid(fail)
    if (n === 11) {
      loadImage(null)
      $('image').onchange = async () => {
        try {
          put('problem', 'Reading image…')
          await loadImage($('image').files[0])
          preview()
        } catch (e) {
          fail(e)
        }
      }
      $('scene').onchange = () => {
        $('image').value = ''
        loadImage(null)
        preview()
      }
    }
    if ($('step') && n !== 15) $('step').onclick = () => run('step')
    if (n === 7) {
      $('pause').onclick = () => {
        pause()
        put('problem', 'Paused. Train continues from this epoch.')
      }
      $('stop').onclick = () => {
        pause()
        net = null
        put('problem', 'Stopped. The next run starts fresh.')
      }
    }
    form.onsubmit = (e) => {
      e.preventDefault()
      run()
    }
    form.onchange = (e) => {
      if (n === 7 && e.target.id === 'row') {
        run('preview')
        return
      }
      if (['csv', 'image', 'scene', 'upload', 'preset'].includes(e.target.id) || n === 15) return
      preview()
    }
    form.oninput = (e) => {
      if (n === 7 && e.target.id !== 'row') {
        pause()
        net = null
      }
      if (n === 9) step = 0
    }
    $('ml-reset').onclick = () => {
      stopDetector()
      pause()
      mount()
      $('ml-reset').focus()
    }
    if (n !== 15) preview()
  }
  mount()
  return () => csv()
}
