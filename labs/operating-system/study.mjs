import {$,esc,button,detail,flow,table} from './ui.mjs'
import {lessons,questions,vivas,manual} from './content.mjs'

export function commands(insert){
  $('experiment').insertAdjacentHTML('beforeend','<h3>Command reference · try in Linux</h3><p>Use a fresh guest and follow the examples in order. Insert only fills the prompt. Review each line before pressing Enter. Paths with spaces need quotes.</p>'+
    manual.map(([name,why,syntax,cmd,result,trap,task],i)=>detail(name+' · '+why,
      `<p>${esc(syntax)}</p><pre>${esc(cmd)}</pre>${button('insert'+i,'Insert in terminal')}<p><strong>Expected</strong> · ${esc(result)}</p><p><strong>Watch for</strong> · ${esc(trap)}</p><p><strong>Try</strong> · ${esc(task)}</p>`)).join(''))
  manual.forEach((r,i)=>$('insert'+i).onclick=()=>insert(r[3]))
}
const help=[
 ['Command not found','Check spelling and PATH. Use ./name for a local executable. This guest has BusyBox sh, not Bash. Try busybox --list to see installed applets.'],
 ['Permission denied','Inspect ls -l. For a trusted script try chmod +x script.sh then ./script.sh, or call sh script.sh. A directory needs x to traverse it.'],
 ['No such file or directory','Check pwd, spelling and letter case. Quote "second file.txt" at the prompt. Editor commands start in /work.'],
 ['File already exists','Choose a new output name or inspect and rename the old result. Reset starter restores code only. Restart Linux restores fixtures and discards all guest edits.'],
 ['Syntax error or argument count','Match quotes and close case with esac, if with fi and loops with done. Leave spaces beside [ and ]. In the editor separate arguments with | and omit shell quotes.'],
 ['Invalid input or compiler error','Check units and the first diagnostic. Verify required headers, punctuation and types. For C, read the input order in the first comment. Compile and Run rebuilds the binary.'],
 ['A command seems stuck','A program may be waiting for input. Press Enter after the data, Ctrl+D at an empty prompt for end of input, or Interrupt. Restart a frozen VM.']
]
export function guide(n){
  const [goal,prereq,concept,diagram,method,example,why,problem,first,hint,answer,second,hint2,answer2,end]=lessons[n-1]
  $('guide').innerHTML=`<h2>Learning objectives</h2><p>${esc(goal)}</p><p><strong>Before you start</strong> · ${esc(prereq)}</p>
  <h3>How it works</h3><p>${esc(concept)}</p>${flow(diagram.split(' > '))}
  <h3>Walk through the experiment</h3><ol>${method.split(' ~ ').map(x=>'<li>'+esc(x)+'</li>').join('')}</ol>
  <h3>Worked example · expected result</h3><p>${esc(example)}</p><h3>Reading the result and the code</h3><p>${esc(why)}</p>
  <h3>Troubleshooting</h3><p>${esc(problem)}</p>${n<15?detail('Error messages and recovery',help.map(x=>detail(x[0],'<p>'+esc(x[1])+'</p>')).join('')):''}
  <h3>Independent tasks</h3>`+[[first,hint,answer],[second,hint2,answer2]].map(([task,h,solution],i)=>
    `<article class="task"><h4>${i+1}. ${esc(task)}</h4>${detail('Hint',esc(h))}${detail('Worked solution',esc(solution))}</article>`).join('')+
  `<h3>Conclusion</h3><p>${esc(end)}</p>`
  $('viva').innerHTML='<h2>Viva practice</h2><p>Answer aloud before opening each explanation.</p>'+vivas[n-1].map(([q,a])=>detail(q,'<p>'+esc(a)+'</p>')).join('')
}
export function quiz(n){
  const bank=questions[n-1]
  let i=0,answers=[],submitted=false
  function show(){
    const [q,right,b,c,explanation]=bank[i],opts=[right,b,c],offset=(n+2*i)%3
    const score=bank.filter((_,j)=>answers[j]===0).length
    $('quiz').innerHTML=`<div class="bar"><h2>Question ${i+1} of ${bank.length}</h2><span>${answers.filter(x=>x!==undefined).length} answered</span></div>
    <progress aria-label="Quiz progress" value="${answers.filter(x=>x!==undefined).length}" max="${bank.length}"></progress>
    <fieldset><legend>${esc(q)}</legend>${opts.map((_,j)=>{
      const k=(j+offset)%3
      return `<label><input type="radio" name="answer" value="${k}" ${answers[i]===k?'checked':''} ${submitted?'disabled':''}>${esc(opts[k])}</label>`
    }).join('')}</fieldset><p id="feedback" role="status">${submitted?`<strong>Score ${score}/${bank.length} · ${answers[i]===0?'Correct':answers[i]===undefined?'Unanswered':'Incorrect'}</strong><br>${esc(right)}. ${esc(explanation)}`:''}</p>
    <div class="bar">${button('prev-q','Previous')}${button('next-q','Next question')}${button('submit',submitted?'Retry':'Submit quiz',true)}${button('reset-q','Reset quiz')}</div>
    <p class="muted">${submitted?'Review each question for its explanation.':'Submit grades the whole quiz. Unanswered questions count as zero.'} Your score stays here until you leave. Use Mark complete for your own progress record.</p>`
    $('quiz').querySelectorAll('input').forEach(r=>r.onchange=()=>{answers[i]=+r.value;$('quiz').querySelector('progress').value=answers.filter(x=>x!==undefined).length;$('quiz').querySelector('span').textContent=answers.filter(x=>x!==undefined).length+' answered'})
    $('prev-q').disabled=!i;$('next-q').disabled=i===bank.length-1
    function render(){show();const target=$('quiz').querySelector('legend');target.tabIndex=-1;target.focus()}
    $('next-q').onclick=()=>{i++;render()}
    $('prev-q').onclick=()=>{i--;render()}
    $('reset-q').onclick=()=>{answers=[];submitted=false;i=0;render()}
    $('submit').onclick=()=>{if(submitted){$('reset-q').click();return}submitted=true;i=0;render()}
  }
  show()
}
