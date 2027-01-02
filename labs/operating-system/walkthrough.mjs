import {detail,esc,flow} from './ui.mjs'
const blocks={
 shell:[
 ['Start the script','#!/bin/sh selects the interpreter. set -e stops on unhandled failure. set -u catches a missing variable. fail prints a diagnostic on standard error (>&2) and exits with a nonzero status.'],
 ['Read a value','read -r n reads one line without treating a backslash as an escape. n=5 assigns the text 5. "$n" expands it without splitting spaces. $((n + 1)) evaluates an integer expression.'],
 ['Choose a branch','[ "$a" -lt "$b" ] compares numbers. -eq, -le, -gt and -ge mean equal, at most, greater and at least. Use = for strings. A zero exit status makes if run the then branch.'],
 ['Repeat safely','while checks a condition before each pass. for x in "$@" visits each supplied argument. done closes a loop. If the stopping condition never changes, press Interrupt.'],
 ['Run from the prompt','Use sh followed by the filename and arguments. You can also grant owner execute permission with chmod u+x and run ./filename.sh. The ./ tells the shell to look here. Keep quotes around each filename with spaces.']
 ],
 processes:[
 ['Read the declarations','stdio.h provides printf and perror. unistd.h declares process calls. sys/wait.h supplies waitpid and status macros. pid_t stores a process ID. Return 0 from main to signal success.'],
 ['Check the split','Flush output before fork. A negative return calls perror. In the zero branch, run the child task, flush printed output and call _exit so only the original parent can keep creating children.'],
 ['Check the collection','&status passes the address where Linux stores termination information. A return of −1 with EINTR means a signal interrupted the wait. Retry in that case. WIFEXITED must succeed before extracting the code.'],
 ['Inspect actual results','Use tcc -Wall ids.c -o ids and then ./ids for the ID example. -Wall enables warnings and -o names the executable. Match each printed parent and child ID before interpreting the order.']
 ],
 cpu:[
 ['Read the first three numbers','Mode 0 means FCFS, 1 SJF, 2 SRTF, 3 Round Robin, 4 priority and 5 preemptive priority. Next come process count and quantum. Each job then supplies four fields in order, ID, arrival, burst and rank.'],
 ['Create a job record','scanf reads one row into a Job structure. left begins at burst. The special start value −1 means the process has never run. Each ready entry is an index into jobs.'],
 ['Dispatch one tick','Admit arrivals, then put any interrupted job back in the queue. Round Robin takes the first entry. Other modes compare keys with before. A negative current means the CPU is idle.'],
 ['Measure service','The first tick sets start. Decrement left once per tick. The last tick ends at t + 1. Read one printed ID per tick, then compare the final four columns with the completed table.']
 ],
 fit:[
 ['Read the arrays','Mode 0, 1 or 2 selects First, Best or Worst Fit. Read the block and request counts, all initial sizes, then one size per request. freeSpace holds reusable holes.'],
 ['Choose an index','A choice of −1 means no success yet. continue skips an undersized hole. First Fit keeps the first match. The other policies replace the choice only if the new size is strictly better.'],
 ['Update one entry','Subtract the requested size only when a candidate exists. A C index of 0 is displayed as B1. Add the allocated sizes and subtract from the initial sum to verify free memory.']
 ],
 pages:[
 ['Read the trace','Mode 0 selects FIFO, 1 LRU. The next two integers give frame count and reference count. Each remaining number is a page identifier. Only the first used slots contain pages.'],
 ['Find a frame','The while loop looks for an equal page. Reaching used means a miss. Fill the next empty slot or scan stamp for the earliest time.'],
 ['Update the timestamp','Store the reference index on each fault. Refresh it on a hit only in LRU mode. Subtract faults from the number of references to verify hits.']
 ],
 disk:[
 ['Read the head and queue','Modes 0 to 5 mean FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK. Read the lower and upper bounds, starting head, direction (1 up or −1 down), request count and queue.'],
 ['Find the next index','served records which entries are finished, so equal cylinders remain distinct. A negative directional difference lies behind the head. best tracks the next eligible index. far tracks the opposite extreme for a circular jump.'],
 ['Account for travel','move adds the absolute difference and sets the new head. Only a service decrements left. A boundary move or return leaves pending requests intact. Reversing the sign changes the sweep without moving the head.']
 ]
}
export function walkthrough(n) {
 const key=n<6?'shell':n===6?'processes':n<=9?'cpu':n===10?'fit':n===11?'pages':'disk'
 const stages=n<6?['Read','Check','Transform','Print']:n===6?['Build','Fork','Child work','Wait']:['Read data','Select','Update','Report']
 return detail(n<6?'Shell syntax and running a script':'Read the C program block by block',
  flow(stages)+blocks[key].map(([title,text])=>`<p><strong>${esc(title)}</strong> · ${esc(text)}</p>`).join('')+
  (n>6?'<p>The simulator fills Standard input for you. The C program reads whitespace-separated tokens with scanf. Its return value counts successful conversions. An exit code of 1 means the input failed a check. Use Compile and Run after changing source. Compiling alone does not execute the program.</p>':''))
}
