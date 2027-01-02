import {$,field,select,esc,table,flow,number,numbers,requireValue} from './ui.mjs'
const notes='mint\nsky\nmint tea\nsand\n',other='mint\nsea\nmint tea\nsand\n'
const text=(id,label,value)=>`<label>${label}<textarea id="${id}" rows="5" maxlength="500">${esc(value)}</textarea></label>`
const val=id=>$(id).value
const byteCount=s=>new TextEncoder().encode(s).length
const lines=s=>s.match(/[^\n]*\n|[^\n]+$/g)||[]
const rows=s=>lines(s).map((l,j)=>(j+1)+'  '+l.trimEnd()).join('\n')
const preview=(a,b)=>`<div class="pair"><div>Before<pre>${esc(rows(a)||'(empty)')}</pre></div><div>After<pre>${esc(rows(b)||'(empty)')}</pre></div></div>`
export const examples=[
 [],
 ['commands'],
 ['calculator','factorial','prime','sum'],
 ['digits','statistics','palindrome','sort'],
 ['compare','uppercase','rename','combine'],
 ['lines','remove','ends','count','largest'],
 ['fork','children','ids','exec','wait']
]
// Title, guided operation, interpretation of the program and a modification.
const guides={
 commands:['Filter a text file','Choose a filter and inspect the pipe one stage at a time.','Each pipe sends one program’s standard output to the next program’s input. The separate permission model shows three groups of bits.','Change grep mint to grep sky. Expect one match.'],
 calculator:['Menu calculator','Choose an operator, then enter two integers.','read splits the line into three variables. case matches exactly one pattern. The literal * is quoted so it cannot match every choice. Division drops the fraction toward zero.','Add a % case with the same zero check as division. Test 7 % 3.'],
 factorial:['Factorial','Multiply 1 by each integer up to n.','The product starts at 1 because multiplying by zero would erase all previous factors. At 0 the loop never runs. We stop at 12 because 13! exceeds a signed 32-bit integer.','Print the factor before multiplication. Compare the trace for 0 and 4.'],
 prime:['Prime test','Look for a divisor starting at 2. Stop at the first factor or after the square root.','A zero remainder proves a factor pair. At least one member of a pair is at most the square root. The guard rejects values below 2.','Print each d inside the loop and compare 25 with 29.'],
 sum:['Running sum','Start at zero and add the next natural number.','The loop includes n. Increasing i after the addition ensures the loop terminates. The formula n(n+1)/2 checks the result.','Change the step to 2 and sum odd integers through 9.'],
 digits:['Digit sum','Remove the leftmost digit and add its value to the total.','The pattern #? removes one character at the start. Removing the remaining suffix with % isolates the digit, including a leading zero.','Count zeros as you go. Use 1002.'],
 statistics:['Minimum, maximum and average','Initialize both extremes to the first argument. Compare each value and accumulate a sum.','Double quotes around "$@" keep one iteration per argument. awk divides by the count with a fractional result. Starting at zero would fail for some all-negative lists.','Print max minus min as a range. Try −5 and −2.'],
 palindrome:['Palindrome','Compare characters from opposite ends. Spaces and letter case count.','The model compares pairs directly. The script prepends one ASCII character at a time to a reversed string, then tests equality with =. Quote a phrase to keep it in one argument.','Ignore case by piping both strings through tr before comparing.'],
 sort:['Sort arguments','Insert each number into its ordered position.','The model uses insertion sort. The script writes one argument per line and delegates numeric ordering to sort -n. Plain sort compares text, putting 10 before 2.','Try sort -nr and predict the first of 2, 10 and −3.'],
 compare:['Compare files','Edit either file. Send both fixtures to Linux before running the script.','cmp -s compares bytes quietly. Exit 0 indicates equal data, 1 a difference. diff -u displays the exact changed lines. The model compares corresponding line positions.','Delete the last newline in one copy. Compare equal-looking text.'],
 uppercase:['Uppercase copy','Translate small ASCII letters into capitals and write a new file.','tr reads the input stream and maps character classes. The redirect creates a fresh output. set -C rejects an existing regular file.','Swap the two tr classes to produce lowercase text.'],
 rename:['Change extension','Choose a new extension without a leading dot.','%.* strips the final suffix. The script checks the target before mv, which changes a directory entry and preserves the contents.','Test a filename with two dots. Keep the first part intact.'],
 combine:['Concatenate files','Select two or more files. Put the output name first.','shift removes the output argument. cat reads the rest in order. It inserts no newline between files, so the end of one can touch the start of another.','Swap the two input arguments and compare the first lines.'],
 lines:['Count newlines','Add or remove the final newline and observe the difference.','wc -l counts newline bytes. The last unterminated line is visible but adds zero to that count.','Compare wc -l with awk END using NR to count records.'],
 remove:['Remove matching lines','Enter one literal word. Inspect the kept lines in a separate copy.','grep -Fwv uses fixed text, word boundaries and inverted selection. Without -w a substring also matches. Without -F a dot can be a regular expression wildcard. No selected lines gives status 1.','Compare mint with peppermint using and omitting -w.'],
 ends:['First and last lines','Choose how many lines to keep at each end.','head -n reads the beginning and tail -n reads the end. The separator is printed by the script. For a short file the selections overlap.','Show only the second and third lines using a pipe.'],
 count:['Count regular files','Edit the sample directory contents and count direct regular files.','The three wildcard patterns include hidden entries and omit the current and parent directory entries. The regular file test excludes directories and the symbolic link test skips aliases. No recursion is used.','Add a hidden text file in Linux. Compare the count with ls -a.'],
 largest:['Largest files','Compare byte lengths. Keep all names tied for the maximum.','The first loop finds a maximum with wc -c. The second prints every matching path. An empty directory leaves the sentinel at −1.','Copy the largest file to a different name to make a tie.'],
 fork:['One child','Split the parent into two execution paths.','fork returns zero in the child, the child PID in the parent, or −1 on failure. The code flushes output before the split so buffered text is not printed twice.','Add a variable before fork. Increment it only in the child and print both copies.'],
 children:['Bounded children','Create and reap one sibling at a time.','Only the parent repeats the loop. Each child exits before the next iteration. The 1–6 limit keeps the exercise small.','Run 2 and then 4. Count created and reaped lines.'],
 ids:['Parent and child IDs','Read each process identifier and trace the relationship.','getpid reports the caller. getppid reports its current parent. Compare the printed PPID with the parent line while the parent waits.','Print getpid again after waitpid. Explain why it is unchanged.'],
 exec:['Run who and ls','Run who in the first child and ls in a second child.','execlp finds the command in PATH and replaces the current image. The null pointer ends the arguments. Only failure reaches perror and exit code 127. who can succeed silently.','Pass -l as another argument to ls before the null pointer.'],
 wait:['Wait for a status','Block the parent until the child exits with 7.','waitpid returns the collected PID. Retry after EINTR, check WIFEXITED and only then read WEXITSTATUS. A child’s 7 is the lesson data. The parent itself returns 0 on success.','Change the child code and its expected value to 3. Check both exit values.']
}
export function shell(n,host,example){
  const k=examples[n][example],g=guides[k]
  let form=''
  if(n===1)form=text('content','Input · notes.txt',notes)+field('match','Substring','mint')+select('filter','Last filter',['wc -l','head -n 1','tail -n 1'])+
    '<fieldset><legend>Permissions · try 640</legend>'+['Owner','Group','Others'].map((x,j)=>'<div class="bar">'+x+[4,2,1].map((b,i)=>`<label><input id="bit${j}${i}" type="checkbox" ${[6,4,0][j]&b?'checked':''}>${['Read','Write','Execute'][i]}</label>`).join('')+'</div>').join('')+'<output id="mode"></output></fieldset>'
  if(n===2)form=k==='calculator'?select('op','Operation',['+','-','*','/'])+field('a','First integer',4)+field('b','Second integer',5):field('a','Integer',k==='prime'?17:5)
  if(n===3)form=field('a',k==='palindrome'?'ASCII text':'Arguments', ['309','2 -1 8','level','10 2 -1'][example])
  if(n===4||n===5){
    form=text('content',example>=3&&n===5?'samples/a.txt':'notes.txt',notes)
    if(k==='compare'||k==='combine')form+=text('second','second file.txt',other)
    if(k==='combine')form+=['notes.txt','second file.txt','samples/.green'].map((s,i)=>`<label><input type="checkbox" id="pick${i}" ${i<2?'checked':''}> ${s}</label>`).join('')
    if(k==='rename')form+=field('ext','New extension','log')
    if(k==='remove')form+=field('word','Whole word','mint')
    if(k==='ends')form+=field('amount','Line count',1)
    if(k==='count'||k==='largest'){
      form=['a.txt','.green','small file'].map((name,i)=>
        '<label><input type="checkbox" id="include'+i+'" checked> Include samples/'+name+'</label>'+
        text(['content','second','third'][i],'Contents of '+name,[notes,'leaf\n','tea\n'][i])).join('')+
        '<p class="muted">An empty file still counts. Uncheck a name to leave the file out. The model skips subdirectories and symbolic links.</p>'
    }
  }
  if(n===6)form=(k==='children'?field('a','Children · 1–6',3):'')+select('order','Possible first path',['Parent first','Child first'])+select('sync','Timeline',['Wait for child','No wait · compare only'])
  host.innerHTML=form
  return ()=>{
    let pipeline='',permissions='',steps=[],args='',input='',fixtures={},omitted=[],extra='',summary=''
    const push=(...a)=>steps.push(a)
    const file=k+(n===6?'.c':'.sh')
    if(n===1){
      const bits=Array.from({length:3},(_,j)=>[4,2,1].map((b,i)=>$('bit'+j+i).checked?b:0))
      const oct=bits.map(a=>a.reduce((x,y)=>x+y)).join('')
      const symbols=bits.map(a=>a.map((x,i)=>x?'rwx'[i]:'-').join('')).join('')
      $('mode').textContent=oct+' · '+symbols+' · chmod '+oct+' notes.txt'
      permissions='chmod '+oct+' notes.txt'
      const a=val('content'),m=val('match')
      requireValue(/^[a-zA-Z0-9 ]+$/.test(m),'Use a simple word or phrase.')
      const b=lines(a).filter(l=>l.includes(m)),c=b.slice().sort()
      const result=[c.length,c.slice(0,1).join(''),c.slice(-1).join('')][$('filter').selectedIndex]
      push('cat',a);push('grep',b.join(''));push('sort',c.join(''));push(val('filter'),result)
      summary=`${oct} · ${symbols} · pipeline result ${result===''?'empty':result}`
      fixtures={'notes.txt':a}
      pipeline=`cat notes.txt | grep -F '${m}' | sort | ${val('filter')}`
      extra=`<p>Preview pipeline</p><pre>${esc(pipeline)}</pre><div class="bar"><button id="insert-pipe">Insert pipeline in terminal</button><button id="insert-mode">Insert chmod in terminal</button></div>`
    }else if(n===2){
      const a=number(val('a'),k==='sum'||k==='factorial'?0:-10000,k==='factorial'?12:k==='sum'?500:10000)
      input=String(a)
      if(k==='calculator'){
        const op=val('op'),b=number(val('b'),-10000,10000)
        requireValue(op!=='/'||b!==0,'Cannot divide by zero. Change the divisor.')
        input=[op,a,b].join(' ')
        push('case',op);push(a+' '+op+' '+b,({'+':a+b,'-':a-b,'*':a*b,'/':Math.trunc(a/b)})[op])
      }else if(k==='prime'){
        let result=a<2?'Not prime':'Prime'
        for(let d=2;d*d<=a;d++){push(a+' % '+d,a%d);if(a%d===0){result='Not prime';break}}
        push(a,result)
      }else{
        let total=k==='sum'?0:1
        push('Start',total)
        for(let i=1;i<=a;i++){const old=total;total=k==='sum'?total+i:total*i;push(old+(k==='sum'?' + ':' × ')+i,total)}
      }
    }else if(n===3){
      const a=val('a')
      if(k==='digits'){
        requireValue(/^\d{1,40}$/.test(a),'Enter 1–40 decimal digits.')
        let s=0;for(const x of a)push('Take '+x,s+=+x)
        args=a
      }else if(k==='palindrome'){
        requireValue(/^[ -~]{1,80}$/.test(a)&&!a.includes('|'),'Use 1–80 printable ASCII characters without |.')
        let yes=true
        for(let i=0;i<a.length/2;i++){const j=a.length-1-i;push(i+' ↔ '+j,a[i]+' and '+a[j]);if(a[i]!==a[j]){yes=false;break}}
        push('Exact comparison',yes?'Palindrome':'Not a palindrome');args=a
      }else{
        const nums=numbers(a,-10000,10000)
        args=nums.join('|')
        let ordered=[],sum=0,min=nums[0],max=min
        for(const [j,x] of nums.entries()){
          if(k==='sort'){let i=0;while(ordered[i]<x)i++;ordered.splice(i,0,x);push('Insert '+x,ordered.join(' '))}
          else{min=Math.min(min,x);max=Math.max(max,x);sum+=x;push('Read '+x,`min ${min} · max ${max} · ${sum}/${j+1} = ${(sum/(j+1)).toFixed(2)}`)}
        }
        if(k==='sort')extra='<p>Alphabetical order · '+nums.map(String).sort().join(' ')+'</p>'
      }
      extra+=flow(['$0 = '+file,'$# = '+args.split('|').length,...args.split('|').map((x,i)=>'$'+(i+1)+' = '+x)])
    }else if(n===4||n===5){
      const a=val('content'),b=$('second')?.value,ls=lines(a)
      fixtures={'notes.txt':a}
      if(b!==undefined)fixtures['second file.txt']=b
      let after=a
      if(k==='compare'){
        args='notes.txt|second file.txt'
        const right=lines(b)
        for(let j=0;j<Math.max(ls.length,right.length);j++)push('Line '+(j+1),ls[j]===right[j]?'Equal':JSON.stringify(ls[j])+' ≠ '+JSON.stringify(right[j]))
        push('Bytes',a===b?'Identical':'Different');after=b
      }
      if(k==='uppercase'){args='notes.txt|upper.txt';after=a.replace(/[a-z]/g,c=>c.toUpperCase());push('Read',byteCount(a)+' bytes');push('Write upper.txt',after||'Empty file')}
      if(k==='rename'){
        const ext=val('ext')
        requireValue(/^[a-zA-Z0-9]+$/.test(ext)&&ext!=='txt','Choose a new extension using letters or digits.')
        args='notes.txt|'+ext;push('/work','└ notes.txt');push('mv','└ notes.'+ext)
      }
      if(k==='combine'){
        fixtures['samples/.green']='leaf\n'
        const names=Object.keys(fixtures).filter((_,i)=>$('pick'+i).checked)
        requireValue(names.length>=2,'Choose at least two files.')
        args=['all.txt',...names].join('|');after=''
        for(const name of names)push('Append '+name,byteCount(after+=fixtures[name])+' bytes')
      }
      if(k==='lines'){args='notes.txt';let count=0;ls.forEach((l,i)=>push('Line '+(i+1),count+=Number(l.endsWith('\n'))));push('Newlines',count)}
      if(k==='remove'){
        const word=val('word')
        requireValue(/^[a-zA-Z0-9_]+$/.test(word),'Enter one literal word.')
        args='notes.txt|'+word+'|clean.txt'
        after=ls.filter((l,i)=>{const keep=!l.split(/\W+/).includes(word);push('Line '+(i+1),keep?'Keep':'Remove');return keep}).join('')
        push('Output copy',byteCount(after)+' bytes')
      }
      if(k==='ends'){
        const count=number(val('amount'),0,999);args='notes.txt|'+count
        const first=ls.slice(0,count).join(''),last=count?ls.slice(-count).join(''):''
        after=first+'---\n'+last;push('First',first||'Empty');push('Last',last||'Empty')
      }
      if(k==='count'||k==='largest'){
        args='samples';fixtures={'samples/a.txt':a,'samples/.green':b,'samples/small file':val('third')}
        for(const [i,name] of Object.keys(fixtures).entries()){
          const include=$('include'+i).checked
          $(['content','second','third'][i]).disabled=!include
          if(!include){omitted.push(name);delete fixtures[name]}
        }
        const sizes=Object.entries(fixtures).map(([s,v])=>[s,byteCount(v)])
        let max=-1
        for(const [i,[name,size]] of sizes.entries()){
          max=Math.max(max,size)
          push(name,k==='count'?'Running count '+(i+1):size+' bytes · largest so far '+max)
        }
        push('Result',k==='count'?sizes.length+' files':sizes.length?sizes.filter(x=>x[1]===max).map(x=>x[0]).join(', '):'No regular files')
        extra=table(['Path','Bytes'],sizes)
      }else extra=preview(a,after)
    }else{
      const count=k==='children'?number(val('a'),1,6):k==='exec'?2:1
      if(k==='children')input=String(count)
      for(let j=1;j<=count;j++){
        push('Parent','fork → child '+j)
        const events=[['Parent branch','fork returns child PID'],['Child '+j,'fork returns 0 · separate memory']]
        if($('order').selectedIndex)events.reverse()
        steps.push(...events)
        if(k==='exec')push('Same child PID','exec → '+(j===1?'who':'ls'))
        if(k==='ids')push('getppid()','ID of waiting parent')
        push('Child '+j,'Exit '+(k==='wait'?7:0))
        if(!$('sync').selectedIndex)push('Parent','waitpid collects child '+j)
        else steps.splice(steps.length-1,0,['Parent','May continue before child exit · no wait'])
      }
      if($('sync').selectedIndex)push('No wait','Completion order is not guaranteed')
      extra='<p>Conceptual tree · IDs are assigned only in Linux. The starter always waits.</p><pre>Parent\n'+Array.from({length:count},(_,j)=>'  └ Child '+(j+1)).join('\n')+'</pre>'+flow(['Ready','Running','Waiting or exit','Collected'])
    }
    const expected=[
      '', ['notes.txt → two lines contain mint'],
      ['+ 4 5 → 9','5 → 120','17 → Prime','5 → 15'],
      ['309 → 12','2 −1 8 → min −1, max 8, average 3.00','level → Palindrome','10 2 −1 → −1 2 10'],
      ['notes.txt and second file.txt → different on line 2','notes.txt → upper.txt begins with MINT','notes.txt and log → notes.log','all.txt → eight lines'],
      ['notes.txt → 4','mint → sky and sand remain','1 → mint, then sand','samples → 3 files','samples → a.txt, 23 bytes'],
      ['One child branch and one collected status','3 → three distinct child IDs','The child PPID matches the parent PID','who may print no names. ls lists notes.txt','Child status 7, parent exit 0']
    ][n][example]
    return {file,input,args,steps,fixtures,omitted,pipeline,permissions,expected,summary:summary||'Final · '+steps.at(-1)[1],
      draw(i){return flow(steps[i])+table(['Step','Operation','Observation'],steps.slice(0,i+1).map((a,j)=>[j+1,...a]).reverse())},
      compare:extra,guide:g}
  }
}
export const names=n=>examples[n].map(k=>guides[k][0])
