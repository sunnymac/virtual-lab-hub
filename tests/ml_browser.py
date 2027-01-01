"""Exercise the real project-path ML pages. --python requires access to jsDelivr."""
import argparse
import functools
import http.server
import json
import re
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path.cwd()
lab = root / 'labs/machine-learning'
items = json.loads((lab/'lab.json').read_text(encoding='utf-8'))['items']
questions = (lab/'questions.txt').read_text(encoding='utf-8').strip().split('\n\n')
guides = (lab/'guide.txt').read_text(encoding='utf-8').strip().split('\n\n')
parser = argparse.ArgumentParser()
parser.add_argument('--python', action='store_true', help='Run all Python starters and cancellation tests')
parser.add_argument('--vision', action='store_true', help='Check real EfficientDet detection in Practical 11')
parser.add_argument('--firefox', action='store_true')
parser.add_argument('--chrome', action='store_true')
parser.add_argument('--axe', type=Path)
parser.add_argument('--only', type=int, nargs='+')
args = parser.parse_args()


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def result():
    expect(p.locator('#run-code')).to_be_enabled(timeout=190000)
    return p.inner_text('#console')


def run():
    p.click('#run-code')
    return result()


def python_editor(i):
    p.click('#show-studio')
    expect(p.locator('#run-code')).to_be_enabled()
    original = p.input_value('#ml-code')
    output = run()
    print(i, p.inner_text('#status'), output[:70], flush=True)
    assert p.inner_text('#status') == 'Finished' and output and 'Traceback' not in output, output
    if i == 1:
        expect(p.locator('#graphs img')).to_be_visible()
        p.click('#free')
        p.click('#add-csv')
        assert 'practice' in run()
        p.fill('#ml-code', 'import numpy,pandas,sklearn,matplotlib,scipy\n'
               'for mod in [numpy,pandas,sklearn,matplotlib,scipy]: print(mod.__version__)\n'
               'print(dataset_csv.splitlines()[0])')
        versions = run()
        print(versions)
        assert all(v in versions for v in ['2.0.2','2.2.3','1.6.1','3.8.4','1.14.1','hours,practice'])
    p.fill('#ml-code', original + '\nprint("changed", 7 * 11)')
    assert 'changed 77' in run()
    p.click('#reset-code')
    assert p.input_value('#ml-code') == original
    if i == 15:
        p.click('#free')
        assert p.input_value('#ml-code') == ''
        p.fill('#ml-code', 'import sys\nprint("warning",file=sys.stderr)\n1/0')
        output = run()
        assert 'warning' in output and 'Traceback' in output and 'ZeroDivisionError' in output
        p.fill('#ml-code', 'while True: pass')
        p.click('#run-code')
        expect(p.locator('#status')).to_have_text('Running…')
        p.wait_for_timeout(450)
        p.click('#cancel')
        assert 'Stopped' in p.inner_text('#status')
        p.fill('#ml-code', 'print(6*7)')
        assert run().strip() == '42'
        with p.expect_download() as download:
            p.click('#download-code')
        assert download.value.path().read_text(encoding='utf-8') == 'print(6*7)'
        p.click('#clear')
        assert not result()


def logic(i):
    text = result()
    original = p.input_value('#ml-code')
    assert ('book' if i == 13 else 'dev') in text, text
    p.click('#next')
    assert ('pen' if i == 13 else 'alex') in result()
    if i == 13:
        for query, expected in [('member(X,[a,b]).','X = b'),('append(A,B,[1,2]).','A = [1]'),
                                ('demo.','24'),('X is 8 mod 3, X =:= 2.','X = 2'),
                                ('total([],S).','S = 0'),('total([1,2,3],S).','S = 6')]:
            p.fill('#query',query)
            p.click('#all')
            assert expected in result(), query
        p.fill('#query','write(test), fail.')
        assert run().splitlines() == ['test','false.']
        expect(p.locator('#next')).to_be_disabled()
        p.fill('#ml-code',original.replace('book, 8','book, 10'))
        p.fill('#query','bill(book,3,C).')
        assert '30' in run()
        p.fill('#query','Y is 1 / 0.')
        assert 'zero' in run().lower()
    else:
        p.click('#all')
        output = result()
        assert all(x in output for x in ('dev','ben','alex'))
        p.fill('#ml-code',original+'\nparent(finn,gia).')
        p.click('#consult')
        assert 'Consulted' in result() and 'gia' in p.inner_text('#tree')
        p.fill('#query','grandparent(G,gia).')
        assert 'dev' in run()
        p.fill('#query','ancestor(finn,alex).')
        assert 'false' in run()
        p.fill('#ml-code','loop :- loop.')
        p.fill('#query','loop.')
        assert 'limit' in run().lower() or 'Timed out' in p.inner_text('#status')
    p.fill('#ml-code','oops(.')
    assert 'syntax' in run().lower()
    p.click('#reset-code')
    assert result() and p.input_value('#ml-code') == original
    p.click('#clear')
    assert not result()


def quiz(i):
    p.click('#show-viva')
    expect(p.locator('#viva details')).to_have_count(5)
    guide = guides[i-1].splitlines()
    for j, line in enumerate(guide[9:]):
        question, answer = line.split('|')
        card = p.locator('#viva details').nth(j)
        expect(card.locator('summary')).to_have_text(question)
        card.locator('summary').press('Enter')
        expect(card.locator('p')).to_be_visible()
        expect(card.locator('p')).to_have_text(answer)
    p.click('#show-guide')
    expect(p.locator('#guide ol').first.locator('li')).to_have_text(guide[3].split('|'))
    expect(p.locator('#guide ol').last.locator('li')).to_have_text(guide[6:8])
    p.click('#show-quiz')
    p.click('#submit')
    assert 'Answer all' in p.inner_text('#feedback')
    entries = questions[i-1].splitlines()
    assert len(entries) == 10
    for j, entry in enumerate(entries):
        q, right, wrong, _, why = entry.split('|')
        assert p.inner_text('legend') == q
        p.locator("#quiz").get_by_text(right if j else wrong, exact=True).click()
        if j < 9:
            p.click('#forward')
    p.click('#submit')
    assert '9 / 10' in p.inner_text('#quiz') and 'Incorrect' in p.inner_text('#feedback')
    for j, entry in enumerate(entries):
        if j:
            p.click('#forward')
            assert 'Correct' in p.inner_text('#feedback')
        assert entry.split('|')[-1] in p.inner_text('#feedback')
    p.click('#retry')
    assert '0 of 10' in p.inner_text('#quiz')
    for j, entry in enumerate(entries):
        if j:
            p.click('#forward')
        p.locator('#quiz').get_by_text(entry.split('|')[1], exact=True).click()
    p.click('#submit')
    assert '10 / 10' in p.inner_text('#quiz') and 'Correct' in p.inner_text('#feedback')
    p.click('#reset-quiz')
    assert not p.locator('#quiz :checked').count()


def inspect_view(view):
    if args.axe:
        result = p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',
          values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations
          .filter(x=>['critical','serious'].includes(x.impact)).map(x=>[x.id,x.nodes.map(n=>n.target)])""")
        if result:
            errors.append([p.url,view,result])
    for width in (320,360,375,390,414,768,1024,1280,1440,1920):
        p.set_viewport_size({'width':width,'height':860})
        excess = p.evaluate('document.documentElement.scrollWidth - innerWidth')
        assert excess <= 1, (view,width,excess)
    p.set_viewport_size({'width':1280,'height':860})


def photo_detector():
    import base64
    p.select_option('#mode', label='Object detection')
    p.select_option('#detector', label='EfficientDet Lite0')
    sample = p.locator('#ml-result img').get_attribute('src')
    p.click('#run')
    expect(p.locator('#ml-result td').first).to_have_text('clock',timeout=94000)
    assert float(p.locator('#ml-result td').nth(1).inner_text()) > .6
    print('EfficientDet',p.inner_text('#ml-result table'))
    p.fill('#confidence','1')
    p.locator('#confidence').press('Tab')
    expect(p.locator('#ml-result .readings strong')).to_have_text('0')
    p.set_input_files('#image',{'name':'local.png','mimeType':'image/png',
                               'buffer':base64.b64decode(sample.split(',')[1])})
    expect(p.locator('#ml-result')).to_contain_text('Choose Run')
    p.fill('#confidence','0.5')
    p.click('#run')
    expect(p.locator('#ml-result td').first).to_have_text('clock',timeout=20000)
    p.click('#ml-reset')
    expect(p.locator('#mode')).to_have_value('Recommendation')


def check(i):
    p.set_viewport_size({'width':375,'height':812})
    p.goto(base+'labs/machine-learning/'+items[i-1]['path'],wait_until='load')
    expect(p.locator('#show-studio')).to_be_visible()
    if args.vision and i == 11:
        expect(p.locator('#mode')).to_be_visible()
        photo_detector()
    if args.python:
        if i not in (13,14):
            python_editor(i)
        return
    assert p.locator('#vh-done').get_attribute('aria-pressed') == 'false'
    if args.axe:
        p.add_script_tag(path=args.axe)
    if i in (13,14):
        logic(i)
    else:
        expect(p.locator('#run')).to_be_visible()
        assert p.inner_text('#ml-result') and not p.inner_text('#problem')
        simulation(i)
        inspect_view('experiment')
    for tab in ('guide', 'viva', 'quiz'):
        p.click('#show-' + tab)
        expect(p.locator('#'+tab+' h2')).to_be_visible()
        inspect_view('light ' + tab)
    p.click('#show-studio')
    expect(p.locator('#ml-code')).to_be_visible()
    inspect_view('studio')
    p.click('#vh-color')
    assert p.locator('html').get_attribute('data-theme') == 'dark'
    inspect_view('dark studio')
    for tab in (['experiment'] if i not in (13,14) else []) + ['guide','viva']:
        p.click('#show-' + tab)
        inspect_view('dark ' + tab)
    p.locator('#vh-teach').press('Enter')
    assert 'vh-big' in p.locator('html').get_attribute('class')
    p.locator('#vh-teach').press('Enter')
    p.set_viewport_size({'width':375,'height':812})
    quiz(i)
    inspect_view('quiz')
    p.click('#vh-color')
    assert p.locator('#vh-done').get_attribute('aria-pressed') == 'false'
    assert p.locator('html').get_attribute('data-theme') == 'light'
    print('PASS',i,items[i-1]['title'],flush=True)


def simulation(i):
    def click(name):
        p.click('#'+name)

    def output():
        assert not p.inner_text('#problem'), p.inner_text('#problem')
        return p.inner_text('#ml-result')

    def change(name, value):
        p.fill('#'+name,str(value))
        p.locator('#'+name).press('Tab')

    def select(name, value):
        p.select_option('#'+name, label=value)

    initial = output()
    if i <= 10:
        p.click('#data-tools summary')
        click('apply')
        with p.expect_download() as item:
            click('sample')
        data = item.value.path().read_bytes()
        assert len(data) > 10
        def upload(buffer):
            p.set_input_files('#upload',{'name':'table.csv','mimeType':'text/csv','buffer':buffer})
        upload(b'a,b\n1\n2')
        expect(p.locator('#problem')).to_contain_text('equal column')
        upload(b'a,b\n1,2\n'*5000)
        expect(p.locator('#problem')).to_contain_text('32 KB')
        upload(data)
        expect(p.locator('#problem')).to_be_empty()
        assert output()
        p.fill('#csv','x,y\n1,2\n<script>,3')
        click('apply')
        assert p.inner_text('#problem') and not p.locator('#preview script').count()
        click('restore')
        if i == 1:
            upload(b'a,b,c,d\n1,2,a,4\n2,3,,5\n3,4,a,6\n4,5,b,7')
            expect(p.locator('#shape')).to_contain_text('4 rows')
            assert 'Missing features\n1' in output()
            select('missing','Reject')
            expect(p.locator('#problem')).to_contain_text('Missing cell')
            select('missing','Training mean')
            click('restore')
        if i == 2:
            upload(b'x,y\n0,1\n1,3\n2,5\n3,7\n4,9\n5,11')
            expect(p.locator('.readings strong').first).to_have_text('13')
            click('restore')
        p.click('#data-tools summary')
    if i == 1:
        select('missing','Drop rows')
        assert 'Missing features\n0' in output()
        select('dedup','Keep')
        change('test',50)
        assert 'Training rows\n4' in output()
    elif i == 2:
        select('mode','Multiple')
        assert 'Slope\n2\nSlope 2\n3' in output()
        select('solver','Gradient descent')
        change('steps',1)
        assert 'Training loss' in output()
        select('solver','Manual')
        change('slope',0)
        assert 'Prediction\n0' in output()
    elif i == 3:
        change('threshold',1)
        assert '0 TP' in output()
        change('threshold',0)
        assert '0 TN' in output()
    elif i == 4:
        select('kernel','Linear')
        assert initial != output()
        select('kernel','Polynomial')
        change('degree',2)
        assert 'Query class\n0' in output()
        select('kernel','RBF')
        change('x',3)
        assert 'Query class\n1' in output()
    elif i == 5:
        change('k',1)
        change('x',-3)
        change('y',-2)
        select('vote','Distance')
        select('distance','Manhattan')
        assert 'Query class\n0' in output()
        change('x',3)
        change('y',2)
        assert 'Query class\n1' in output()
    elif i == 6:
        for mode in ['K-fold','Holdout','Leave-one-out','Stratified']:
            select('mode',mode)
            assert 'ROC AUC' in output()
        change('threshold',0)
        assert 'FPR\n1' in output()
        change('k',2)
        assert 'Fold 2' in output()
    elif i == 7:
        click('step')
        assert 'Epoch\n1\n' in output()
        click('run')
        click('pause')
        before = p.inner_text('.readings')
        p.wait_for_timeout(230)
        assert p.inner_text('.readings') == before
        click('run')
        expect(p.locator('.readings strong').first).to_have_text('500', timeout=20000)
        assert float(p.locator('.readings strong').nth(1).inner_text()) < .1
        change('row',2)
        assert 'Forward pass · row 2' in output() and 'Epoch\n500' in output()
        click('stop')
        click('step')
        assert 'Epoch\n1\n' in output()
    elif i == 8:
        for mode in ['Random forest','AdaBoost','Stacking']:
            select('mode',mode)
            assert mode in output()
        assert 'Meta-training' in output()
        change('count',1)
        assert 'Forest' in output()
    elif i == 9:
        click('step')
        assert 'Inertia\n6' in output()
        select('mode','Hierarchical')
        for link in ['Single','Complete','Average','Ward']:
            select('linkage',link)
            assert 'Dendrogram' in output()
        select('distance','Manhattan')
        assert 'Ward requires' in p.inner_text('#problem')
        select('distance','Euclidean')
        change('k',1)
        assert 'Merges\n11' in output()
    elif i == 10:
        assert '0.8848' in initial
        select('scaling','Z-score')
        assert initial != output()
        select('mode','LDA')
        assert 'Within scatter' in output()
    elif i == 11:
        change('science',0)
        assert initial != output()
        select('mode','Sentiment')
        change('review','bad poor')
        assert 'Negative' in p.inner_text('.readings')
        select('mode','Image captioning')
        assert 'A disc beside a square' in output()
        select('mode','Object detection')
        select('scene','Trio')
        assert 'Detected\n3' in output()
        import base64
        png = base64.b64decode(p.evaluate("""() => {
          const c=document.createElement('canvas')
          c.width=320;c.height=210
          c.getContext('2d').fillRect(32,41,48,48)
          return c.toDataURL().split(',')[1]
        }"""))
        p.set_input_files('#image', {'name':'drawing.png','mimeType':'image/png','buffer':png})
        expect(p.locator('#problem')).to_be_empty()
        expect(p.locator('#ml-result')).to_contain_text('32, 41, 48, 48')
        assert 'Detected\n1' in output()
        select('scene','Pair')
        change('confidence',1)
        assert 'Detected\n1' in output() and 'square' in output()
        select('scene','Trio')
        assert 'Detected\n0' in output()
    elif i == 12:
        change('text','Cats chase mice. Cats play.')
        select('wordform','Dictionary lemma')
        assert 'mouse' in output()
        change('grams',2)
        assert 'cat chase' in output()
        select('matrix','Bag of words')
        assert 'Total terms\n3' in output()
    elif i == 15:
        click('step')
        assert 'Expanded\n1' in output()
        click('run')
        click('pause')
        click('resume')
        click('finish')
        assert 'Cost\n10' in output()
        select('heuristic','Zero')
        click('finish')
        assert 'Cost\n10' in output()
        change('size',2)
        assert p.inner_text('#problem') and p.locator('#board').evaluate('b=>b.inert')
        for control in ['step','finish','resume','heuristic','tool']:
            expect(p.locator('#'+control)).to_be_disabled()
        change('size',3)
        click('finish')
        assert 'Cost\n4' in output()
        for cell in ['1,0','1,1','1,2']:
            p.click('[data-cell="'+cell+'"]')
        click('finish')
        assert 'No path exists' in output()
        p.click('[data-cell="0,0"]')
        assert 'endpoint' in p.inner_text('#problem')
    invalid = {1:'test',2:'noise',3:'threshold',4:'c',5:'k',6:'k',7:'layers',
               8:'depth',9:'k',10:'csv',11:'confidence',12:'text',15:'size'}[i]
    if i == 10:
        p.click('#data-tools summary')
    p.fill('#'+invalid,'')
    click('run')
    assert p.inner_text('#problem'), (i,invalid)
    click('ml-reset')
    if i == 8:
        assert output().splitlines()[2:] == initial.splitlines()[2:]
    else:
        assert output() == initial, i


def hub():
    p.goto(base)
    enabled = [l for l in json.loads((root/'config/laboratories.json').read_text(encoding='utf-8'))
               if l['enabled']]
    expect(p.locator('#vh-results .vh-tile')).to_have_count(len(enabled))
    card = p.locator('#vh-results a[href$="/labs/machine-learning/"]')
    expect(card).to_have_count(1)
    expect(card).to_contain_text(f'{len(items)} activities')
    card.press('Enter')
    p.wait_for_url(base+'labs/machine-learning/')
    p.goto(base+'search/?q=machine+learning')
    for x in items:
        expect(p.locator('#vh-results a[href$="/machine-learning/'+x['path']+'"]')).to_have_count(1)
    path = 'labs/machine-learning/'+items[3]['path']
    p.locator('#vh-results a[href$="/'+path+'"]').press('Enter')
    p.wait_for_url(base+path)
    for selector in ('#vh-save','#vh-done'):
        p.locator(selector).press('Enter')
    p.reload()
    for selector in ('#vh-save','#vh-done'):
        expect(p.locator(selector)).to_have_attribute('aria-pressed','true')
    p.goto(base+'dashboard/')
    meter = p.locator('a[href$="/labs/machine-learning/"] progress')
    expect(meter).to_have_attribute('max',str(len(items)))
    expect(meter).to_have_attribute('value','1')
    saved = p.locator('details').filter(has_text='Bookmarks (1)')
    saved.locator('summary').press('Enter')
    saved.locator('a[href$="/'+path+'"]').press('Enter')
    p.wait_for_url(base+path)
    print('PASS hub, search, saved state, completion, reload and dashboard',flush=True)


handler = functools.partial(Quiet,directory=str(root.parent))
with http.server.ThreadingHTTPServer(('127.0.0.1',0),handler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base = 'http://127.0.0.1:%d/%s/' % (server.server_port,root.name)
    errors = []
    browser = (pw.firefox if args.firefox else pw.chromium).launch(channel='chrome' if args.chrome else None)
    p = browser.new_page(reduced_motion='reduce', color_scheme='light')
    p.set_default_timeout(7000)
    p.on('pageerror', lambda e: errors.append([p.url,str(e)[:300]]))
    def listen(message):
        # The upstream WASM binary writes this one initialization notice to stderr.
        if args.vision and message.text == 'INFO: Created TensorFlow Lite XNNPACK delegate for CPU.':
            print(message.text)
        elif message.type == 'error':
            errors.append([p.url,message.text[:300]])
    p.on('console', listen)
    p.on('requestfailed', lambda r: errors.append([r.url,r.failure]))
    p.on('response', lambda r: errors.append([r.url,r.status]) if r.status >= 400 else None)
    for i in args.only or range(1,16):
        check(i)
    if not args.python:
        hub()
    browser.close()
    server.shutdown()
    assert not errors,errors[:15]
