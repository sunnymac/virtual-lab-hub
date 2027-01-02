"""Run every starter in the isolated browser VM. No shell or compiler on the host."""
from base64 import b64encode, b64decode
from pathlib import Path
from playwright.sync_api import sync_playwright
import functools
import http.server
import threading
import time


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path.cwd()
lab = root / 'labs/operating-system'
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root.parent)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = 'http://127.0.0.1:%d/%s/labs/operating-system/' % (server.server_port, root.name)
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    p = browser.new_page()
    p.goto(base)
    start = time.monotonic()
    p.evaluate("""()=>{
      window.vm=new Worker('./vm.mjs',{type:'module'})
      window.replies=[]; window.output=''
      vm.onmessage=({data})=>{
        if(data.output) output+=new TextDecoder().decode(data.output)
        if(data.reply!==undefined) replies.push(data.reply)
        if(data.error) replies.push(data.error)
      }
      vm.postMessage({})
    }""")

    def receive():
        p.wait_for_function('replies.length>0', timeout=90000)
        return p.evaluate('replies.shift()')

    assert receive() == 'READY'
    print('Guest ready in %.2f s' % (time.monotonic() - start), flush=True)

    def run(cmd, expected='', error=False):
        p.evaluate('request=>vm.postMessage({request})', cmd)
        status, data = receive().split(' ', 1)
        out = b64decode(data).decode()
        assert (status != '0') == error and expected in out, (cmd[:100], status, out)
        return out

    def put(name, text):
        data = b64encode(text.encode()).decode()
        run('> ' + name)
        for i in range(0, len(data), 1500):
            run('echo '+data[i:i+1500]+' | base64 -d >> '+name)
        assert int(run('wc -c < '+name)) == len(text.encode())

    print(run('uname -a; busybox | head -1; tcc -v; id; free -m'))
    print(run('ls /proc/self/ns; cat /proc/cgroups; cat /proc/filesystems; which docker dockerd || echo absent'))
    run('test ! -e /mnt/c && test ! -e /host && test ! -e /var/run/docker.sock && test ! -e /sys/class/net/eth0')
    run('pwd', '/work')
    run('mkdir temp && cd temp && mkdir xx && rmdir xx && echo sky > a && echo blue >> a && cp a b && mv b c && chmod 640 c && ls -la && rm c && cat a', '-rw-r-----')
    run('find temp -name a', 'temp/a')
    run('ps', 'sh -i')
    print('who returned',repr(run('who')), 'date',run('date'))
    run('grep -e y < temp/a | sort | head -n 1 | tail -n 1 | wc -l', '1')
    run("touch temp/empty && chmod u+x temp/empty && test -x temp/empty && wc -c < temp/empty", '0')
    run("cd samples && ls -la && pwd",'/work/samples')
    run("cat -n notes.txt | grep -inF MINT | wc -l", '2')
    run("find samples -type f | wc -l",'3')
    run("sort -r notes.txt | head -n 1",'sky')
    run("tail -n +3 notes.txt",'mint tea\nsand')
    run("clear && date -u +%Y")
    run("busybox --list | grep '^who$'",'who')
    put('check.sh', '#!/bin/sh\nread x; case "$1" in go) for i in 1 2 3; do x=$((x+i)); done;; esac\nif [ "$x" -gt 5 ]; then echo "$x"; fi\n')
    run('chmod +x check.sh && echo 4 | ./check.sh go','10')
    run('echo "echo changed" >> check.sh; echo 4 | sh check.sh go','changed')
    cases = {
        'commands': ('', '2'), 'calculator': ('', '9', '+ 4 5'), 'factorial': ('','120','5'),
        'prime': ('','Prime','17'), 'sum': ('','15','5'), 'digits': ('309','12'),
        'statistics': ('2 -1 8','average 3.00'), 'palindrome': ("'a a'",'Palindrome'),
        'sort': ('10 2 -1','-1\n2\n10'), 'compare': ("notes.txt 'second file.txt'", '-sky'),
        'uppercase': ('notes.txt upper.txt','MINT'), 'rename': ('upper.txt log','upper.log'),
        'combine': ("all.txt notes.txt 'second file.txt'",'sea'), 'lines': ('notes.txt','4'),
        'remove': ('notes.txt mint clean.txt','sky\nsand'), 'ends': ('notes.txt 1','mint\n---\nsand'),
        'count': ('samples','3 files'), 'largest': ('samples','23 bytes')
    }
    for name, (args, expected, *stdin) in cases.items():
        file = name+'.sh'
        put(file, (lab/'samples'/file).read_text(encoding='utf-8'))
        run(("echo '"+stdin[0]+"' | " if stdin else '')+'sh '+file+' '+args, expected)
        print('PASS', name, flush=True)
    for bad in ['echo "/ 1 0" | sh calculator.sh', 'echo -1 | sh factorial.sh',
                'echo 13 | sh factorial.sh','echo abc | sh prime.sh', 'sh compare.sh missing notes.txt',
                'sh rename.sh notes.txt .bad', 'sh uppercase.sh notes.txt notes.txt',
                'sh ends.sh notes.txt -1', 'sh count.sh missing', 'sh digits.sh A',
                'sh statistics.sh', 'sh sort.sh 12 bad', 'sh palindrome.sh two words',
                'sh combine.sh notes.txt upper.log all.txt', 'sh lines.sh missing',
                'sh remove.sh notes.txt "" empty', 'sh largest.sh missing',
                'echo -1 | sh sum.sh', 'echo "+ 50000 2" | sh calculator.sh']:
        run(bad,error=True)
    run('echo "/ -7 2" | sh calculator.sh','-3')
    run('echo 0 | sh factorial.sh','0! = 1')
    run('echo 12 | sh factorial.sh','479001600')
    run('echo 1 | sh prime.sh','Not prime')
    run('echo 49 | sh prime.sh','divisor 7')
    run('echo 0 | sh sum.sh','Sum = 0')
    run('sh digits.sh 0070','7')
    run('sh statistics.sh -7 -2 -4','min -7 max -2')
    run('sh palindrome.sh Level','Not a palindrome')
    run('sh sort.sh 0 0','0\n0')
    run('sh compare.sh notes.txt notes.txt','Identical')
    run('sh uppercase.sh temp/empty empty-upper && test ! -s empty-upper')
    run('sh ends.sh notes.txt 0','---')
    run('sh lines.sh temp/empty','0')
    run("printf 'one\\ntwo' > partial; sh lines.sh partial",'1')
    run("sh remove.sh notes.txt nowhere copy.txt; cmp notes.txt copy.txt")
    run("mkdir blank; sh largest.sh blank",'No regular files')
    run('sh count.sh blank','0 files')
    run('sh count.sh --missing',error=True)
    run("cp notes.txt samples/tie; sh largest.sh samples | wc -l",'2')
    for file in sorted((lab/'samples').glob('*.c')):
        put(file.name, file.read_text(encoding='utf-8'))
        run('tcc -Wall '+file.name+' -o prog')
        name = file.stem
        if name in ['fork','ids','exec','children','wait']:
            out=run('echo 3 | ./prog', {'ids':'PPID','exec':'notes.txt','wait':'status 7'}.get(name,'status 0'))
            if name=='children':
                assert out.count('created')==3
                assert run('echo 6 | ./prog').count('reaped')==6
                run('echo 7 | ./prog',error=True)
            print(name,out[:100])
        else:
            tests={
                'cpu': ('3 2 A 0 5 3 B 1 2 2 C 2 1 1',
                        ['A 5 5 0 0','C 6 4 3 3','A 8 8 3 0','B 4 3 1 1','C 6 4 3 3','C 3 1 0 0']),
                'fit': ('5 4 100 500 200 300 600 212 417 112 426',
                        ['426 failed','426 -> B5','426 failed']),
                'pages': ('3 12 1 2 3 4 1 2 5 1 2 3 4 5',['Faults 9','Faults 10']),
                'disk': ('0 199 53 1 8 98 183 37 122 14 124 65 67',
                         ['Movement '+str(n)+' ' for n in (640,236,331,382,299,322)])
            }
            line,expected=tests[name]
            for mode,value in enumerate(expected):
                out = run(f'echo "{mode} {line}" | ./prog',value)
                if name == 'cpu' and mode == 1:
                    assert 'B 8 7 5 5' in out and 'Mean WT TAT RT 2.67 5.33 2.67' in out
            # Reuse the compiled file with new data, independently of the JS model.
            # Exercise both rejection and boundary behavior in each C policy.
            for mode in range(len(expected)):
                invalid = {'cpu': '1 0 A 0 1 0', 'fit': '1 1 10 0',
                           'pages': '0 1 7', 'disk': '0 99 50 1 1 100'}
                run(f'echo "{mode} {invalid[name]}" | ./prog', error=True)
                if name == 'cpu':
                    out = run(f'echo "{mode} 2 1 A 2 1 0 B 2 1 0" | ./prog', 'Idle Idle A B')
                    assert 'A 3 1 0 0' in out and 'B 4 2 1 1' in out
                elif name == 'fit':
                    run(f'echo "{mode} 1 3 100 30 70 1" | ./prog', '1 failed\nUsed 100 Free 0')
                    run(f'echo "{mode} 2 1 40 60 80" | ./prog', '80 failed\nUsed 0 Free 100')
                elif name == 'pages':
                    run(f'echo "{mode} 1 3 0 0 0" | ./prog', 'Faults 1 Hits 2')
                    run(f'echo "{mode} 4 12 1 2 3 4 1 2 5 1 2 3 4 5" | ./prog',
                        ('Faults 10 Hits 2', 'Faults 8 Hits 4')[mode])
                else:
                    run(f'echo "{mode} 0 99 0 1 3 0 0 99" | ./prog', 'Movement 99 Average 33.00')
                    down = (640, 236, 236, 386, 208, 326)[mode]
                    run(f'echo "{mode} 0 199 53 -1 8 98 183 37 122 14 124 65 67" | ./prog',
                        f'Movement {down} ')
            print('PASS',name,flush=True)
    put('edit.c','#include <stdio.h>\nint main(void){printf("answer=%d\\n",7*9);return 0;}')
    run('tcc edit.c -o edited && ./edited','answer=63')
    put('edit.c','int main( {')
    run('tcc edit.c -o edited','error',error=True)
    browser.close()
server.shutdown()
print('PASS guest capabilities and all supplied programs')
