export const lessons=
[
 [
  "Navigate a directory tree, protect a file and compose a text pipeline.",
  "Know how to type a command and press Enter. A terminal carries text between you and a shell, the program that interprets commands.",
  "Linux has one tree starting at /. /bin holds commands, /tmp is temporary, /proc reports processes and /work is home here. An absolute path starts with /. A relative one starts at your current directory. A leading dot hides a name from plain ls. Permission groups belong to owner, group and others. Read, write and execute weigh 4, 2 and 1. On directories execute means traverse.",
  "Keyboard > shell > program > standard output",
  "Start Linux and run pwd. Use the command reference in order to create and clean a practice folder. ~ Set owner read and write, group read and no other permissions. Predict the octal digits. ~ Step through the filter. Send the sample, inspect the command, then type it in Linux.",
  "For 640, 4+2 gives owner 6. Group gets 4 and others 0. Of four sample lines two contain mint. Sorting leaves two and wc -l prints 2.",
  "Standard input normally comes from the keyboard. A pipe carries standard output to the next input. Errors use a separate stream. < reads a file, > replaces an output and >> appends. The starter limits the stream with head and tail before counting.",
  "Check pwd before changing files. Quote names with spaces. A process is a running instance of a program. ps lists even processes without a login.",
  "Make a copy readable and writable only by its owner.",
  "Use two zero digits.",
  "cp notes.txt private.txt then chmod 600 private.txt. Check -rw------- with ls -l.",
  "Count lines containing sky without a temporary file.",
  "Connect grep to wc.",
  "grep sky notes.txt piped into wc -l gives 1. Replace sky with mint and expect 2.",
  "Paths locate objects, permissions limit actions and streams connect programs."
 ],
 [
  "Use conditions, arithmetic and repetition to solve four numeric problems.",
  "An integer is a whole number. Learn the command prompt first.",
  "The first line #!/bin/sh tells Linux which shell runs an executable script. Assign x=5 without spaces. Read it as \"$x\". read -r accepts one line. echo prints a result. Arithmetic inside $(( )) uses integers. A test such as [ \"$x\" -gt 0 ] returns a status that if or while can use.",
  "Read > validate > choose or repeat > print",
  "Select each program. Change its input and predict the accumulator, a variable that carries a result between steps. ~ Use Step, then open the editor and compare the loop body. ~ Start Linux and Run. Clear standard input to type values at the prompt.",
  "For 5!, multiply 1 by 1, 2, 3, 4 and 5. The products are 1, 2, 6, 24 and 120. For division 7 / 2 prints 3.",
  "case selects one branch. while tests before each pass, so a loop may run zero times. The product starts at one, the sum at zero. A prime has exactly two positive divisors.",
  "Use -eq for numeric equality. Never divide by zero. Arithmetic has a finite range. Inputs are bounded and factorial stops at 12.",
  "Extend the calculator to report a remainder.",
  "Check the divisor first.",
  "Copy the division branch and replace / in the expression with %. For 17 and 5 the remainder is 2.",
  "Find the first factor of 49 and test the prime loop boundary.",
  "A square has equal factors.",
  "Test through d*d <= n. At 7 the remainder becomes zero. A strict inequality misses this factor.",
  "A loop needs a valid starting value, a stopping test and an update."
 ],
 [
  "Interpret shell arguments, process strings and order numbers.",
  "Use shell variables and simple tests. An argument is one value given to a program at launch.",
  "$0 names the script, $1 and $2 name arguments and $# counts them. \"$@\" preserves each argument separately. \"$*\" joins them into one string using the first separator, normally a space. Quote a phrase once at the terminal. The editor uses a vertical bar between arguments.",
  "Command line > argument positions > loop > result",
  "Inspect the numbered arguments. ~ Step through digit removal, a running summary, paired character checks and insertion into order. ~ Open each script and run it. Type sh palindrome.sh \"a a\" at the prompt.",
  "For 2, −1 and 8 the total is 9, so the average is 9/3 = 3. The smallest is −1 and largest 8. Text order puts 10 before 2. Numeric order reverses them.",
  "The scripts use string patterns to remove characters, test integers to keep extremes and use sort -n for numeric order. Comparisons include spaces and case. ASCII makes one character equal to one byte.",
  "Use one argument for a palindrome. Avoid leading zeroes for arithmetic arguments. Digit strings may keep them.",
  "Pass 0070 to digits.sh. Explain the result.",
  "Trace each character separately.",
  "sh digits.sh 0070 adds 0 + 0 + 7 + 0 = 7. No full-number conversion is needed.",
  "Modify the statistics program to show the range of −7, −2 and −4.",
  "Subtract the minimum.",
  "Append echo $((max - min)). The range is −2 − (−7) = 5.",
  "Arguments retain their intended meaning when quoting and comparison rules agree."
 ],
 [
  "Compare bytes and transform files while preserving the originals.",
  "Understand paths, streams and exit status. Status zero usually means success.",
  "A file is a sequence of bytes. cmp tests equality and diff explains text differences. tr translates characters from standard input. mv changes a name. cat joins byte streams without adding separators. An extension is a naming convention, so changing it does not convert the data.",
  "Check inputs > choose new name > transform > inspect",
  "Edit one sample line. Select each operation and inspect the preview. ~ Start Linux, send samples and open the script. Check argument order. ~ Run and refresh the tree. Use a new destination for another run.",
  "sky and sea differ on line 2. Uppercase turns sky into SKY. Renaming notes.txt to notes.log preserves all four lines. Joining the two original files gives eight newline characters.",
  "The file function tests readability. set -C protects existing regular files from redirection. Quoted names keep spaces. The comparison branch treats differences separately from read errors.",
  "Running the rename changes the original path. Send fresh samples to restore notes.txt. Avoid a target that already exists.",
  "Find out whether a final newline affects byte equality.",
  "Create files with printf and echo.",
  "printf sky > one and echo sky > two. cmp one two reports a difference because echo appended a newline.",
  "Combine two files whose names contain spaces.",
  "Quote each filename separately.",
  "Create \"part one\" and \"part two\" with echo. Run sh combine.sh joined \"part one\" \"part two\" and verify the order with cat joined.",
  "Always compare content separately from filenames and check a target before writing."
 ],
 [
  "Measure text, filter lines and compare sizes in a directory.",
  "Know redirection and loops. A byte is a storage unit. A newline ends a text line.",
  "wc -l counts newline characters. A whole word has boundaries around it, while a substring can occur inside another word. A regular expression is a pattern language. The model uses literal ASCII words. Directory tasks inspect direct regular files including hidden names and skip symbolic links, which are references to other paths.",
  "Select source > read lines or names > test > count or copy",
  "Change the last newline and compare line numbers with the count. ~ Remove mint, then try an absent word. Inspect the output copy. ~ Compare head and tail. For the last two scripts send fixtures and inspect samples in Linux.",
  "The initial directory has three regular files. a.txt contains 23 bytes. A one-line file with no final newline has one visible record and wc -l returns 0.",
  "Inverted grep keeps nonmatches. The count loop increases once per file. A two-pass maximum first measures every file, then prints every name with that maximum.",
  "Use a nonnegative count. An empty pattern matches too broadly. Additional guest files can change directory results relative to the three-file preview.",
  "Show why removing mint need not delete peppermint.",
  "Compare literal word and substring tests.",
  "Write both words on separate lines. grep -Fwv mint keeps peppermint. Omitting w removes both lines.",
  "Produce a tie for the largest file.",
  "Copy a.txt inside samples.",
  "cp samples/a.txt samples/twin then sh largest.sh samples. Both 23-byte names appear.",
  "Specify exactly what counts as a line, match or file before interpreting a total."
 ],
 [
  "Create Linux child processes and collect their termination status.",
  "Read a C function call. A program is stored code. A process is one running instance with a process identifier or PID.",
  "fork gives each process its own logical address space. Changes in a child variable do not change the parent copy. A ready process waits for CPU time. A running process can block while waiting for an event. A terminated child whose status has not been collected is a zombie. A live child whose parent exits is an orphan and is reparented.",
  "Parent runs > fork > two paths > child exits > parent collects",
  "Choose each example. Switch path order and compare the wait timeline. ~ Start Linux and Compile and Run. Identify the parent and child lines. ~ Run the exec example. Match each created PID to a reaped PID.",
  "For three requested siblings the parent creates exactly three children, one after another. If a child exits with 7, WEXITSTATUS reports 7. The parent can still return 0.",
  "fork copies the process, exec replaces its code while keeping its PID, and waitpid collects a specific child. The scheduler may choose either process first. Waiting orders collection after exit. The conceptual model never predicts actual IDs.",
  "Check fork for a negative result. Successful exec never returns. A wait interrupted by a signal can be retried. Print or flush before _exit.",
  "Verify the relationship between a printed PID and PPID.",
  "Look at the IDs example.",
  "Compile ids.c and compare its parent line with the child PPID. The values agree while the parent waits.",
  "Change the wait example to pass status 4 instead of 7.",
  "Check both the child and the parent.",
  "Change _exit(7) and the comparison against 7 to 4. The collected status becomes 4 and the parent still exits successfully.",
  "Process identity, program image and termination status are different pieces of information."
 ],
 [
  "Draw a CPU timeline and calculate four timing measures.",
  "A burst is the CPU time a job needs. Arrival is the first time it can enter the ready queue.",
  "One CPU serves one job at a time. First Come, First Served takes the earliest arrival. Shortest Job First chooses the smallest burst among jobs already ready. Both let the chosen job finish. A long first job can hold up many short jobs. SJF needs a burst estimate and long jobs may be delayed.",
  "Arrival > ready queue > CPU > completed",
  "Enter A at 0 for 5 units, B at 1 for 2 and C at 2 for 1. ~ Step across the first completion and compare both policies. ~ Read each Gantt segment as a time interval. Compile the shared C program for each mode.",
  "FCFS runs A 0–5, B 5–7 and C 7–8. B waits 5−1 = 4 and C waits 7−2 = 5. The mean wait is (0+4+5)/3 = 3.00. In SJF, A finishes at 5 and the shorter job C runs 5–6. B then runs 6–8. B waits 6−1 = 5 and C waits 5−2 = 3. The mean wait is (0+5+3)/3 ≈ 2.67.",
  "Completion CT is the interval end. Turnaround TAT = CT − arrival. Waiting WT = TAT − burst. Response RT = first start − arrival. The C loop enqueues arrivals, compares keys and decrements the chosen job. No switching cost is charged.",
  "Do not choose a short job before it arrives. Equal keys use earlier arrival, then table order. Idle ticks are real elapsed time.",
  "Add D at time 12 with burst 1.",
  "Inspect the gap after C or B.",
  "All original jobs finish by 8. Time 8–12 is idle and D finishes at 13 with zero wait.",
  "Make all three original arrivals zero. Calculate mean SJF wait.",
  "Order bursts 1, 2, 5.",
  "C starts at 0, B at 1 and A at 3. Mean wait is 4/3.",
  "The order of the same work changes individual waiting times even when the finish time is identical."
 ],
 [
  "Explain when a shorter job can interrupt a running job.",
  "Read a Gantt chart. Remaining time is the original burst minus CPU time already received.",
  "Shortest Remaining Time First is preemptive SJF. Preemption pauses an unfinished task to serve another. At each tick compare the remaining times of all eligible jobs. A context switch changes the running job. The model assigns switches zero cost. Short tasks can respond quickly, but repeated arrivals may delay a long task.",
  "Admit arrivals > compare remaining > run one unit > repeat",
  "Use the staggered preset. Step to B’s arrival. ~ Inspect the tie when C arrives. ~ Change B’s burst and compare SJF. Compile the C mode using the same input.",
  "A runs 0–1, leaving 4. B needs 2 so it preempts A. At 2, B and C each need 1. Earlier B wins. B finishes at 3, C at 4 and A at 8. A waits 8−0−5 = 3.",
  "The C loop returns the running job to consideration every tick. It records start only once. Response is first start minus arrival, while total wait includes every later interruption. Turnaround equals completion minus arrival.",
  "Comparing original bursts after a partial run gives the wrong job. A tied remaining time uses arrival then original row, even at a boundary.",
  "Use A(0,6) and B(2,2). Find B’s response under SJF and SRTF.",
  "Compare first start with time 2.",
  "SJF starts B at 6 so response is 4. SRTF starts B immediately so response is 0.",
  "Change B’s burst to 4. Predict the tie.",
  "A has used two units by time 2.",
  "Both have 4 remaining. A arrived earlier and finishes at 6. B finishes at 10.",
  "Preemption changes both the order and the difference between first response and total wait."
 ],
 [
  "Compare time sharing with decisions based on urgency.",
  "A quantum is a maximum uninterrupted time slice. A priority is a numerical rank.",
  "Round Robin takes the front job, runs it for at most one quantum and returns unfinished work to the tail. Boundary arrivals enter before the expired job. A small slice improves sharing but can increase switch overhead. Priority chooses the smallest rank. Non-preemptive priority waits for completion. Preemptive priority checks each tick.",
  "Ready > dispatch > run > complete or requeue",
  "Set quantum 2 and step to time 2. ~ Compare priority with and without interruption. ~ Try Priority delay and observe Low’s first response. Compile each mode.",
  "With A(0,5), B(1,2), C(2,1) and quantum 2, the queue at time 2 is B, C, A. B finishes at 4, C at 5 and A at 8. A’s response is zero but its wait is 3.",
  "The C ready array preserves insertion order for Round Robin. Other modes compare rank then arrival then row. CT − arrival gives turnaround. Subtract burst for waiting. First start − arrival gives response.",
  "Quantum must be positive. A very large quantum approaches FCFS. The finite delay example illustrates starvation risk under continuous arrivals. Every job here eventually completes.",
  "Use two simultaneous jobs A and B of length 3. Compare quantum 1 with 3.",
  "Watch B’s first start.",
  "B first runs at 1 with quantum 1 and at 3 with quantum 3. Both runs finish at time 6.",
  "Run the delay preset with priority and change Low’s priority to 0.",
  "Smaller ranks run first.",
  "Low initially waits for six bursts of 2, or 12 units. With priority 0 it starts at 0.",
  "Fairness and urgency lead to different dispatch choices. State the queue convention when comparing results."
 ],
 [
  "Allocate requests and explain why a request can fail despite free space.",
  "A block is a contiguous range of memory. A hole is an unused range. KiB means 1024 bytes.",
  "Each block starts as a separate hole. A request must fit in one hole. Allocate exactly the requested size and reuse the remaining tail. First Fit stops at the first adequate hole. Best Fit takes the smallest adequate hole. Worst Fit takes the largest. Ties use block order. There is no release, merging or compaction.",
  "Request > eligible holes > select > split > next request",
  "Enter the five sample blocks. ~ Step through all requests. Check the remaining hole after each choice. ~ Compare the three policies and run the C program.",
  "For 212, candidates are 500, 300 and 600. First Fit leaves 288 in B2. Best Fit leaves 88 in B4. Worst Fit leaves 388 in B5. Best Fit then places 417 in B2, 112 in B3 and 426 in B5.",
  "The loop skips undersized holes and updates the chosen index. Used = sum of successful sizes. Free = initial total − used. External fragmentation means total free is sufficient but no single hole fits. Internal waste is unused space inside an allocation. Exact splitting introduces none here.",
  "First Fit can stop early. Best Fit may create tiny holes. Worst Fit consumes large opportunities. Never count a rejected request as allocated.",
  "Use blocks 40 and 60 with a request for 80.",
  "Compare total capacity with the largest hole.",
  "All policies fail. 100 is free but 60 is the largest contiguous area.",
  "Try one block of 100 with requests 30, 70 and 1.",
  "Reuse the tail.",
  "The first placement leaves 70. The second is exact. The third fails for insufficient capacity.",
  "Placement order determines the shape of free space and future success."
 ],
 [
  "Trace hits and faults and translate a byte address.",
  "A virtual page is a fixed-size piece of an address space. A frame is an equally sized physical slot.",
  "A page table maps pages to frames. An offset is a byte position within a page. A hit finds the page resident. A fault requires loading it. Use an empty frame first. FIFO evicts the oldest arrival. Least Recently Used evicts the page whose last use is earliest. LRU needs access tracking, while FIFO needs only insertion order.",
  "Address > page and offset > frame lookup > physical byte",
  "Translate address 19 with size 8 and frame 5. ~ Step through the references and watch the victim order after a hit. ~ Compare the three- and four-frame presets, then compile both modes.",
  "19 = 2×8 + 3, so page 2 maps to 5×8 + 3 = 43. With two frames, 1 2 1 3 gives three faults. FIFO evicts 1, LRU evicts 2.",
  "The C stamp records load time for FIFO and last access for LRU. A hit refreshes only LRU. Hit ratio = hits / references. Fault ratio = faults / references. The two ratios sum to 1.",
  "Frame number and page number are independent. The translation tool assumes the given mapping is present. More frames need not help FIFO.",
  "Reproduce Belady’s anomaly using the default string.",
  "Keep the reference string unchanged.",
  "FIFO has 9 faults at three frames and 10 at four. More frames change the eviction order.",
  "Enter 4 4 4 4 with one frame. Calculate both ratios.",
  "Only the first reference needs loading.",
  "One fault and three hits give fault ratio 25% and hit ratio 75%.",
  "A replacement policy is defined by which history it remembers."
 ],
 [
  "Compare fixed queue order with nearest-request selection.",
  "A cylinder identifies a head position. Seek distance measures movement between cylinders.",
  "A magnetic disk head moves to service requests. FCFS follows input order. Shortest Seek Time First chooses the smallest absolute distance from the current head and breaks ties by original queue order. SSTF can reduce travel but repeatedly postpone distant work. This model excludes rotational delay and transfer time.",
  "Current head > choose request > travel > serve",
  "Set head 50 and requests 90 45 60. ~ Step through each policy and read the movement graph. ~ Compile both C modes using the same queue.",
  "FCFS travels 40 + 45 + 15 = 100. SSTF travels 5 + 15 + 30 = 50. Average travel per request is 100/3 or 50/3.",
  "The C loop scans unserved entries. abs(target − head) gives each distance. Sum distances, then divide by number of requests including duplicates. FCFS is simple and predictable. SSTF depends on the current position.",
  "Do not sort the queue just once. Recompute distances after every service. A request at the head costs zero.",
  "Use 50 50 60 from 50.",
  "Service every entry, including repeats.",
  "Both policies travel 10, averaging 10/3. The first two requests cost zero.",
  "Compare 40 60 39 with 60 40 39 from 50 using SSTF.",
  "Find the first equal-distance choice.",
  "The first queue starts at 40 and totals 10+1+21 = 32. The second starts at 60 and totals 10+20+1 = 31.",
  "A local nearest choice can depend on input order and is not a global optimum."
 ],
 [
  "Calculate boundary and return travel for elevator policies.",
  "Know absolute distance. A sweep serves pending requests in one direction.",
  "SCAN continues to the physical edge if requests remain behind it, then reverses. Circular SCAN travels to the edge and returns to the opposite boundary without serving along the return. It resumes in the original direction. Both stop immediately after the final service. A request at the head is served first.",
  "Sweep > boundary if needed > reverse or return > finish",
  "Set minimum 0, maximum 99, head 50, requests 20 70 90 and direction Up. ~ Step until the boundary event. ~ Compare SCAN with C-SCAN and switch direction.",
  "SCAN travels 50→70→90→99→20 for 20+20+9+79 = 128. C-SCAN takes 20+20+9+99+20 = 168. The return counts even with no service.",
  "The C search accepts candidates ahead of the head. If none remain in that direction, move to the boundary and reverse the sign or jump. Only a Serve event reduces pending count. A dashed line shows the return.",
  "Never add a final trip to the edge after the queue empties. SCAN bounds repeated sweeps. C-SCAN gives one-way service at the cost of return travel.",
  "Reverse direction on the worked example. Calculate SCAN.",
  "Visit 20 and then 0.",
  "50→20→0→70→90 costs 30+20+70+20 = 140.",
  "Keep only requests 70 and 90 and start upward.",
  "Check the termination rule.",
  "Both stop at 90 after moving 40. No edge or return is needed.",
  "Stating the direction, final stopping rule and return cost makes results reproducible."
 ],
 [
  "Locate the last pending request and compare all six disk policies.",
  "Understand SCAN, C-SCAN and a sorted sweep.",
  "LOOK reverses at the last pending cylinder in the chosen direction. C-LOOK jumps from there to the farthest pending request on the other side, then continues in the original direction. No physical edge is required unless requested. Both count the entire travel distance, including jumps.",
  "Sweep > final request ahead > turn or jump > continue",
  "Use head 50, range 0–99 and requests 20 35 70 90. ~ Step upward and identify the reversal or jump. ~ Read the six-policy comparison and execute the two LOOK modes.",
  "LOOK travels 20+20+55+15 = 110 on 50→70→90→35→20. C-LOOK travels 20+20+70+15 = 125 on 50→70→90→20→35. The corresponding SCAN reaches 99 and costs 128.",
  "The C scan tracks the extreme opposite request as well as the nearest eligible one. A return moves the head without removing a request. The next service can have zero travel. Avoiding empty edges helps on sparse queues but adds selection work.",
  "Direction changes the eligible set. The last cylinder in input order need not be the greatest cylinder.",
  "Use requests 0 and 99 with head 50 going up.",
  "Both physical boundaries are requested.",
  "LOOK and SCAN each move 49+99 = 148. The edge saving disappears.",
  "Repeat the worked example downward for C-LOOK.",
  "Finish low, jump high and continue downward.",
  "50→35→20→90→70 costs 15+15+70+20 = 120.",
  "An algorithm comparison is meaningful only when all six policies use identical inputs and movement accounting."
 ],
 [
  "Distinguish process isolation from a guest OS and manage a disposable container.",
  "A kernel manages CPU, memory and devices. A host is the system supplying those resources.",
  "A hypervisor presents virtual hardware to each VM and its guest kernel. Linux containers instead isolate processes on one host kernel. Namespaces give separate views of resources such as processes and mounts. Control groups account for and limit resources. The Docker client requests work from the daemon, the background service in Docker Engine.",
  "Client > daemon > image > container process",
  "Switch architecture and change the workload count. ~ Build an image, create a container, start it, run Exec and inspect the result. ~ Stop, restart and remove it. Use the provided procedure only on a Docker-enabled Linux system.",
  "Three VMs have three guest kernels. Three containers share one host kernel. A created container has a writable layer but no running main process. Start runs it and stop retains its changes.",
  "An image is a read-only template with shared layers and metadata. A container adds its own writable layer. Removal discards that layer. A managed volume stores data separately. Containers start with less duplication, but shared kernel isolation differs from a full VM.",
  "The browser model does not launch a daemon. A client alone cannot start containers. In real Docker a stopped container requires start before exec.",
  "Change the message before building. Test stop and restart.",
  "Exec reads the built message.",
  "Build, Create, Start, Exec, Stop, Start and Exec. The same message survives because the image is unchanged.",
  "Try to remove the image while a container still uses it.",
  "Observe which actions are available.",
  "Stop the container, remove it and then remove the image. Rebuild with different text to create a new template.",
  "Image creation, process execution and persistent storage have separate lifecycles."
 ]
]
export const manual=
[
 [
  "pwd",
  "Locate yourself before using a relative path",
  "pwd [-P] needs no filename. -P resolves symbolic links.",
  "pwd",
  "/work",
  "A prompt may abbreviate the home directory as ~.",
  "Change to samples, check pwd and return with cd .."
 ],
 [
  "ls",
  "List names and inspect ownership",
  "ls [-la] [directory]. -l shows mode and size. -a includes dot names.",
  "ls -la samples",
  "Includes .green, a.txt and small file.",
  "Plain ls hides names starting with a dot.",
  "Compare ls -l with ls -la in samples."
 ],
 [
  "mkdir",
  "Create an empty directory",
  "mkdir [-p] path. -p also creates missing parents.",
  "mkdir practice",
  "No output on success. ls now includes practice.",
  "A duplicate name normally fails.",
  "Create practice/a/b using -p, then remove the empty levels using rmdir."
 ],
 [
  "cd",
  "Change the shell’s current directory",
  "cd [path]. .. means parent, ~ means home, - returns to the previous directory.",
  "cd practice",
  "The shell moves into /work/practice.",
  "A relative name is resolved from the current location.",
  "Run pwd and identify the absolute path."
 ],
 [
  "cp",
  "Duplicate a file before editing it",
  "cp [-i] source destination. -i asks before replacing an existing file.",
  "cp -i ../notes.txt draft",
  "draft contains four lines. The original stays unchanged.",
  "Reversing the operands risks replacing the original.",
  "Copy draft to spare. Rename spare to spare2 and remove that copy."
 ],
 [
  "cat",
  "Read a short file or join several",
  "cat [-n] file ... writes the contents in order. -n numbers lines.",
  "cat -n draft",
  "Four numbered lines starting with mint.",
  "With no argument it waits for input.",
  "Print draft twice with one invocation."
 ],
 [
  "chmod",
  "Set file access permissions",
  "chmod mode path. Use u, g, o with + or - and r, w, x, or give three octal digits.",
  "chmod 640 draft",
  "ls -l starts with -rw-r-----.",
  "Do not add execute just to read text.",
  "Use chmod g-w draft and then chmod u+x draft. Inspect the result."
 ],
 [
  "mv",
  "Rename a file or move it",
  "mv [-i] source target. -i prompts on conflicts.",
  "mv -i draft edited",
  "Only edited remains under the new name.",
  "An existing directory as target receives the file.",
  "Move edited to ../edited and back."
 ],
 [
  "rm",
  "Remove one disposable file",
  "rm [-i] file. -i asks for confirmation.",
  "rm -i edited",
  "Answer y after checking the path. The copy disappears.",
  "There is no trash folder here. Never use a wildcard for this task.",
  "Create a temporary copy and answer n to keep it. Remove only that copy afterwards."
 ],
 [
  "rmdir",
  "Remove an empty folder",
  "rmdir directory. -p also attempts to remove empty parents.",
  "cd .. && rmdir practice",
  "Back in /work, the empty practice folder disappears.",
  "Hidden entries also prevent removal.",
  "Make and remove an empty folder called check."
 ],
 [
  "ps",
  "Inspect running processes",
  "ps [-o fields]. Request pid,ppid,comm for identifiers and program names.",
  "ps",
  "A snapshot includes the shell and ps. IDs vary.",
  "A short-lived program may finish before the snapshot.",
  "Find the interactive sh -i row."
 ],
 [
  "who",
  "Check login accounting",
  "who [file] reads login records. Use the plain applet here.",
  "who",
  "Normally no rows because this VM starts sh without a login service.",
  "An empty list does not mean the shell has no user.",
  "Compare who with id and examine echo $? immediately after each."
 ],
 [
  "date",
  "Read the guest clock",
  "date [-u] [+format]. -u displays UTC. %Y means four-digit year.",
  "date -u +%Y",
  "The guest clock’s current year.",
  "Format letters are case-sensitive.",
  "Print hours and minutes with +%H:%M."
 ],
 [
  "find",
  "Walk a directory tree",
  "find path -type f -name pattern. -type f limits results to regular files.",
  "find samples -name '*.txt'",
  "samples/a.txt",
  "Quote patterns so the shell does not expand them too early.",
  "List all regular files including hidden ones."
 ],
 [
  "grep",
  "Select lines that match",
  "grep [-inF] pattern file. -i ignores case, -n adds numbers, -F treats the pattern literally.",
  "grep -n mint notes.txt",
  "Lines 1 and 3 match.",
  "A no-match exit status of 1 is normal.",
  "Try -i with MINT and compare the result."
 ],
 [
  "sort",
  "Order lines for a report",
  "sort [-nr] [file]. -n compares numbers, -r reverses.",
  "sort notes.txt",
  "mint appears first and sky last.",
  "Default ordering treats numbers as text.",
  "Reverse the order with -r."
 ],
 [
  "head",
  "Inspect the beginning of a stream",
  "head -n count [file]. The default is ten lines.",
  "head -n 2 notes.txt",
  "mint followed by sky.",
  "A count is a length, not a line number to skip.",
  "Show just the first matching mint line from grep."
 ],
 [
  "tail",
  "Read the end of a file",
  "tail -n count [file]. A leading + starts at a specified line.",
  "tail -n 1 notes.txt",
  "sand",
  "If the count is larger than the file, all lines appear.",
  "Display everything starting at line 3."
 ],
 [
  "wc",
  "Measure text",
  "wc [-lwc] [file]. Select newline, word or byte counts.",
  "wc -l < notes.txt",
  "4 without a filename label.",
  "An unterminated last line contributes no newline.",
  "Predict the count after piping grep mint into wc -l."
 ],
 [
  "echo",
  "Print simple values",
  "echo [-n] text. -n omits the newline.",
  "echo \"Hello lab\"",
  "Hello lab",
  "Single quotes suppress variable expansion.",
  "Set name=mint and print \"$name\"."
 ],
 [
  "touch",
  "Create an empty fixture",
  "touch [-c] path. -c prevents creation if missing.",
  "touch empty.txt",
  "A new zero-byte file on a fresh disk.",
  "Existing files keep their contents.",
  "Inspect its size with wc -c."
 ],
 [
  "diff",
  "Locate changed lines",
  "diff [-u] old new. -u shows surrounding context.",
  "diff -u notes.txt \"second file.txt\"",
  "A minus line for sky and a plus line for sea.",
  "Exit 1 indicates differences.",
  "Compare notes.txt to a copy."
 ],
 [
  "clear",
  "Clear the visible terminal",
  "clear takes no arguments for this exercise.",
  "clear",
  "The prompt returns on a clean screen.",
  "Files and shell history are unaffected.",
  "Use Up to retrieve the previous command."
 ],
 [
  "busybox",
  "Find built-in command help",
  "busybox --list lists applets. Use applet --help for options.",
  "busybox ls --help",
  "A usage summary for ls.",
  "Full man pages are absent from the minimal guest.",
  "Find the option for showing hidden files."
 ]
]
export const questions=
[
 [
  [
   "Which command reveals the absolute working path?",
   "pwd",
   "ls -a",
   "who",
   "The shell resolves its current directory to a path."
  ],
  [
   "Which path is absolute?",
   "/work/notes.txt",
   "work/notes.txt",
   "../work/notes.txt",
   "An initial slash starts at the root."
  ],
  [
   "How do you see hidden entries with permissions?",
   "ls -la",
   "ls -l",
   "ls -t",
   "The a flag includes dot entries and l requests long output."
  ],
  [
   "What does chmod 640 grant the group?",
   "Read only",
   "Write only",
   "Read and write",
   "The middle digit 4 is the read bit."
  ],
  [
   "Why can rmdir fail on an apparently empty folder?",
   "A hidden file remains",
   "The name contains a digit",
   "The folder was created with mkdir",
   "rmdir requires no entries other than dot and dot-dot."
  ],
  [
   "What does a pipe pass by default?",
   "Standard output",
   "Both output and errors",
   "A filename argument",
   "The next process reads that stream as standard input."
  ],
  [
   "Which redirection appends to a log?",
   ">>",
   ">",
   "<",
   "Two right angles preserve existing bytes and write at the end."
  ],
  [
   "How many lines match grep mint in the fresh notes file?",
   "2",
   "1",
   "3",
   "Both mint and mint tea contain the pattern."
  ],
  [
   "Why might who succeed silently?",
   "No login records",
   "The kernel has no processes",
   "All accounts are hidden files",
   "This shell starts without registering a login."
  ],
  [
   "Which operation retains the source when making a second file?",
   "cp a b",
   "mv a b",
   "chmod 600 a",
   "A copy creates a separate destination."
  ]
 ],
 [
  [
   "Which statement assigns 5 in sh?",
   "n=5",
   "n = 5",
   "set n=5",
   "Spaces would split the assignment into command words."
  ],
  [
   "What value should initialize a factorial product?",
   "1",
   "0",
   "n+1",
   "One preserves the first factor and gives the empty product."
  ],
  [
   "What is 0! in the starter?",
   "1",
   "0",
   "Rejected",
   "No loop iteration changes the initial product."
  ],
  [
   "Why is 13! rejected?",
   "It exceeds signed 32-bit range",
   "It cannot be represented in decimal",
   "13 is prime",
   "6227020800 exceeds 2147483647."
  ],
  [
   "Which case pattern matches only multiplication?",
   "'*')",
   "*)",
   "?)",
   "Quoting stops the star from acting as a wildcard."
  ],
  [
   "What does integer division of −7 by 2 produce?",
   "-3",
   "-4",
   "-3.5",
   "The shell drops the fractional part toward zero."
  ],
  [
   "What check must precede division?",
   "Divisor is nonzero",
   "Dividend is positive",
   "Both inputs are even",
   "An integer zero divisor makes the operation invalid."
  ],
  [
   "Which divisor demonstrates that 49 is composite?",
   "7",
   "6",
   "8",
   "The pair 7 times 7 lies exactly at the square-root boundary."
  ],
  [
   "Why does 1 fail the prime test?",
   "It has only one positive divisor",
   "It is divisible by 2",
   "It has three divisors",
   "A prime needs exactly two distinct positive divisors."
  ],
  [
   "A sum loop starts at 1 and runs while i < 5. What does it total?",
   "10",
   "15",
   "9",
   "The strict test excludes 5, leaving 1+2+3+4."
  ]
 ],
 [
  [
   "In sh sort.sh 9 4 what is $2?",
   "4",
   "9",
   "sort.sh",
   "Positional numbering starts at 1 for user arguments."
  ],
  [
   "What does $# report for sh p.sh \"two words\" x?",
   "2",
   "3",
   "4",
   "The quoted phrase is one argument and x another."
  ],
  [
   "Which expansion preserves separate arguments containing spaces?",
   "\"$@\"",
   "\"$*\"",
   "$#",
   "The quoted at-sign expands each parameter independently."
  ],
  [
   "What is $0 in sh demo.sh 42?",
   "demo.sh",
   "42",
   "1",
   "The script name occupies position zero."
  ],
  [
   "What is the digit sum of 5070?",
   "12",
   "57",
   "507",
   "The two zero digits add nothing to 5+7."
  ],
  [
   "Why initialize maximum to the first value?",
   "It works for all-negative inputs",
   "It sorts the remaining arguments",
   "It avoids comparing values",
   "Zero can exceed every value without belonging to the list."
  ],
  [
   "What is the average of 2 3 5 to two decimal places?",
   "3.33",
   "3.00",
   "5.00",
   "Divide 10 by 3 using fractional division."
  ],
  [
   "Which text fails the exact palindrome test?",
   "Level",
   "level",
   "a a",
   "Capital L differs from the final lowercase l."
  ],
  [
   "Which argument appears first in plain text order among 2 and 10?",
   "10",
   "2",
   "They compare equal",
   "The first character 1 precedes 2."
  ],
  [
   "How do you sort numeric lines in descending order?",
   "sort -nr",
   "sort -r",
   "sort -u",
   "Numeric comparison needs n and reverse needs r."
  ]
 ],
 [
  [
   "Which cmp status indicates unequal readable files?",
   "1",
   "0",
   "2",
   "Zero means equal and larger error statuses need separate handling."
  ],
  [
   "Which command shows changed lines in context?",
   "diff -u a b",
   "cmp -s a b",
   "wc -l a b",
   "Unified diff displays removed and added lines with context."
  ],
  [
   "Why can two files with the same visible text differ?",
   "One lacks a final newline",
   "Their names differ",
   "Their timestamps differ",
   "A newline is a byte in the contents."
  ],
  [
   "Which transformation makes a fresh uppercase copy?",
   "tr a-z A-Z < a > b",
   "tr A-Z a-z < a > b",
   "mv a b",
   "The first alphabet maps lowercase input to uppercase output."
  ],
  [
   "Why avoid redirecting a command into its own input file?",
   "Opening the output can truncate the source",
   "The shell always appends",
   "mv automatically runs",
   "Redirections can take effect before the command reads the data."
  ],
  [
   "What does renaming data.txt to data.csv do?",
   "Changes the name only",
   "Adds commas",
   "Changes the text encoding",
   "A filename extension does not specify a conversion operation."
  ],
  [
   "What does the rename script do with a.b.txt and extension log?",
   "a.b.log",
   "a.log",
   "a.b.txt.log",
   "The shortest matching final suffix is removed."
  ],
  [
   "What does set -C help prevent?",
   "Overwriting existing regular files using >",
   "Reading files with spaces",
   "Renaming directories",
   "The shell refuses a clobbering output redirect."
  ],
  [
   "What does cat join from files containing A and B without newlines?",
   "AB",
   "A space B",
   "Two separate lines",
   "No separator is inserted between file streams."
  ],
  [
   "Why call shift before joining files?",
   "Remove the output name from the input list",
   "Reverse all arguments",
   "Sort filenames",
   "The first positional argument has already been stored as the destination."
  ]
 ],
 [
  [
   "How many newlines are in a one-line file with no terminator?",
   "0",
   "1",
   "2",
   "wc -l counts newline bytes only."
  ],
  [
   "Which grep flag inverts the selected lines?",
   "-v",
   "-i",
   "-n",
   "Inversion keeps the lines that did not match."
  ],
  [
   "Which flag treats a dot as literal text in grep?",
   "-F",
   "-E",
   "-n",
   "Fixed strings disable regular expression interpretation."
  ],
  [
   "Which pattern rule excludes mint inside peppermint?",
   "Whole word",
   "Substring",
   "Ignore case",
   "The preceding letter prevents a word boundary."
  ],
  [
   "How many lines does head -n 9 return from four lines?",
   "4",
   "9",
   "0",
   "It stops at end of input."
  ],
  [
   "Which operation prints the last two lines?",
   "tail -n 2",
   "head -n 2",
   "tail -n +2",
   "A plain count selects the end, while +2 starts at line 2."
  ],
  [
   "How many regular files are in fresh samples including dot names?",
   "3",
   "2",
   "4",
   "The directory holds a.txt, .green and small file."
  ],
  [
   "Which measurement compares byte sizes?",
   "wc -c",
   "wc -w",
   "wc -l",
   "Words and lines can have different lengths."
  ],
  [
   "How does the largest script handle two equal maxima?",
   "Prints both paths",
   "Chooses the last only",
   "Adds both sizes",
   "A second pass selects every size equal to the maximum."
  ],
  [
   "What if grep selects no lines without an error?",
   "Status 1",
   "Status 0",
   "Status 127",
   "No selected records is distinct from a failed command."
  ]
 ],
 [
  [
   "Which fork result identifies the child branch?",
   "0",
   "A positive PID",
   "-1",
   "The parent receives the child PID and failure returns a negative value."
  ],
  [
   "How many new processes does one successful fork create?",
   "1",
   "2",
   "0",
   "The calling process already existed."
  ],
  [
   "Which call gives the current parent’s ID?",
   "getppid()",
   "getpid()",
   "waitpid()",
   "The extra p denotes the parent."
  ],
  [
   "After a successful execlp what executes next?",
   "The new program",
   "The line after execlp",
   "A second parent",
   "Success replaces the process image and preserves its ID."
  ],
  [
   "Why does the child exit inside the creation loop?",
   "To prevent it creating more siblings",
   "To release the parent’s memory",
   "To make its PID zero",
   "Only the original parent should repeat fork."
  ],
  [
   "What must be checked before WEXITSTATUS?",
   "WIFEXITED",
   "The child PID is zero",
   "getppid equals 1",
   "Only normal termination supplies the intended exit status."
  ],
  [
   "A child assigns 8 to its private variable. What happens to the parent’s copy?",
   "It keeps its previous value",
   "It becomes 8",
   "It is deleted",
   "Ordinary variables occupy separate logical address spaces after fork."
  ],
  [
   "What is a terminated child awaiting collection called?",
   "Zombie",
   "Orphan",
   "Ready process",
   "Its status is retained for the parent."
  ],
  [
   "Why flush stdout before fork?",
   "Avoid duplicating buffered output",
   "Guarantee parent runs first",
   "Synchronize the CPU clock",
   "An unflushed buffer can be copied into both processes."
  ],
  [
   "What does waitpid on a specific child collect?",
   "That child’s termination information",
   "Every process currently running",
   "The executable filename",
   "The supplied PID selects which child to wait for."
  ]
 ],
 [
  [
   "Which process does FCFS choose from ready jobs?",
   "Earliest arrival",
   "Shortest remaining time",
   "Largest priority number",
   "FCFS preserves arrival order."
  ],
  [
   "A arrives at 3 and runs alone for 4. When does it finish?",
   "7",
   "4",
   "6",
   "The interval begins at 3 and covers four units."
  ],
  [
   "With arrival 2 and completion 11 what is turnaround?",
   "9",
   "11",
   "13",
   "Subtract arrival from completion."
  ],
  [
   "A job has turnaround 9 and burst 4. What is its wait?",
   "5",
   "9",
   "4",
   "The non-running portion is 9 minus 4."
  ],
  [
   "A first runs at 6 after arriving at 2. What is response?",
   "4",
   "6",
   "8",
   "Only the initial delay counts."
  ],
  [
   "At time 0 only A is ready for 8 units. B arrives at 1 for 1. What does SJF do?",
   "Completes A first",
   "Interrupts A at 1",
   "Idles until 1",
   "Non-preemptive SJF considers only ready jobs at dispatch."
  ],
  [
   "Two equal SJF bursts arrive together. Which wins here?",
   "Earlier input row",
   "Alphabetically first ID",
   "Last entered row",
   "Row order breaks a remaining arrival tie."
  ],
  [
   "What appears between a finish at 4 and the next arrival at 7?",
   "Three idle units",
   "Four idle units",
   "A negative wait",
   "No job can run in the interval from 4 to 7."
  ],
  [
   "For simultaneous bursts 5, 2 and 1 what is mean SJF wait?",
   "1.33",
   "2.67",
   "4.00",
   "Start times are 0, 1 and 3, so the mean is 4/3."
  ],
  [
   "Which workload exposes the convoy effect?",
   "Long job before many short jobs",
   "Only one job",
   "All jobs arrive after a long idle period",
   "A long first service holds up the queue behind it."
  ]
 ],
 [
  [
   "What does SRTF minimize at a dispatch point?",
   "Remaining CPU demand",
   "Original burst only",
   "Response so far",
   "It considers how much service each ready job still needs."
  ],
  [
   "A runs 3 units of a 7-unit burst. What remains?",
   "4",
   "3",
   "7",
   "Subtract service received from original demand."
  ],
  [
   "A has 4 left. B arrives needing 2. Which job runs?",
   "B",
   "A",
   "Neither",
   "The newly ready job needs less remaining work."
  ],
  [
   "A arrived first and has 2 left. B arrives needing 2. Who wins here?",
   "A",
   "B",
   "The larger ID",
   "An equal remaining time is resolved by earlier arrival."
  ],
  [
   "What is preemption?",
   "Pausing unfinished work to run another job",
   "Destroying a process",
   "Delaying every new arrival",
   "The interrupted process retains its remaining burst."
  ],
  [
   "A(0,6) and B(2,2) run under SRTF. When does B finish?",
   "4",
   "6",
   "8",
   "B starts at 2 and occupies the next two ticks."
  ],
  [
   "In that same pair when does A finish?",
   "8",
   "6",
   "4",
   "A resumes at 4 with four units still needed."
  ],
  [
   "A starts at arrival, then waits 3 after a switch. What is response?",
   "0",
   "3",
   "Its full turnaround",
   "Response ends on the first dispatch."
  ],
  [
   "Why can a long job suffer with SRTF?",
   "New short jobs repeatedly preempt it",
   "SRTF always favors the oldest job",
   "Its arrival time changes after each tick",
   "An unending stream can keep it ready but unscheduled."
  ],
  [
   "When no job is ready what happens to remaining bursts?",
   "They stay unchanged",
   "Each decreases by one",
   "All become zero",
   "Idle time supplies no CPU service to pending work."
  ]
 ],
 [
  [
   "Why must the quantum be positive?",
   "A turn must make progress",
   "It must exceed every burst",
   "Priority must be positive too",
   "Zero time cannot reduce remaining service."
  ],
  [
   "With quantum 2 how many turns does a burst of 5 need?",
   "3",
   "2",
   "5",
   "The job uses slices 2, 2 and 1."
  ],
  [
   "B arrives exactly when A’s slice ends. Who queues first here?",
   "B",
   "A",
   "The larger burst",
   "Boundary arrivals enter before expired work."
  ],
  [
   "A and B arrive together with burst 3. With quantum 1 when does B start?",
   "1",
   "2",
   "3",
   "A receives one tick before B."
  ],
  [
   "Which policy does Round Robin approach for a very large quantum?",
   "FCFS",
   "SRTF",
   "Preemptive priority",
   "Every job can finish on its first turn in queue order."
  ],
  [
   "Which priority outranks 3 in this model?",
   "1",
   "4",
   "9",
   "Smaller numbers represent higher rank."
  ],
  [
   "A rank 5 is running when B rank 1 arrives. What does non-preemptive priority do?",
   "Finishes A",
   "Runs B now",
   "Alternates every tick",
   "It checks rank only at a free dispatch point."
  ],
  [
   "What changes in preemptive priority for the same pair?",
   "B interrupts A",
   "Both jobs finish together",
   "B waits for A to exit",
   "The new job outranks the running one."
  ],
  [
   "What is a possible cost of very short slices?",
   "More context switches",
   "A guaranteed shorter total burst",
   "Fewer queue visits",
   "More handoffs can consume actual machine time."
  ],
  [
   "How could aging help a job waiting too long?",
   "Gradually raise its rank",
   "Increase its burst",
   "Set its quantum to zero",
   "Improving effective priority can eventually give it service."
  ]
 ],
 [
  [
   "First Fit sees holes 40, 80, 60 and request 50. Which block?",
   "B2",
   "B1",
   "B3",
   "The first sufficient size is 80."
  ],
  [
   "Best Fit sees 40, 80, 60 and request 50. Which block?",
   "B3",
   "B2",
   "B1",
   "60 leaves the smallest adequate remainder."
  ],
  [
   "Worst Fit sees 100, 90, 50 and request 45. Which block?",
   "B1",
   "B2",
   "B3",
   "The largest eligible hole is 100."
  ],
  [
   "What remains after allocating 30 and 20 from 80?",
   "30",
   "50",
   "0",
   "Each request splits the remaining hole."
  ],
  [
   "What happens to a hole exactly equal to a request?",
   "Zero free space remains",
   "It is skipped",
   "Its size doubles",
   "Equality satisfies the capacity test."
  ],
  [
   "Why can 80 fail with free holes 40 and 60?",
   "External fragmentation",
   "Internal waste of 20",
   "The request is negative",
   "The request needs one contiguous region."
  ],
  [
   "Which condition describes internal fragmentation?",
   "Unused space within a reserved partition",
   "Unallocated gaps between regions",
   "Insufficient total physical memory",
   "It belongs to an already assigned area."
  ],
  [
   "If a request fails what happens to total free space?",
   "Unchanged",
   "Reduced by the request size",
   "Reset to initial size",
   "No block is assigned."
  ],
  [
   "Two adequate holes have identical sizes. Which does Best Fit select here?",
   "Earlier block",
   "Later block",
   "Both together",
   "The model preserves the first index on ties."
  ],
  [
   "Which data show whether a request can fit right now?",
   "Largest free hole and requested size",
   "Total allocated alone",
   "Number of units ever requested",
   "One hole must be at least as large as the request."
  ]
 ],
 [
  [
   "For page size 8 which page contains address 19?",
   "2",
   "3",
   "5",
   "Integer division of 19 by 8 gives 2."
  ],
  [
   "What is the offset of address 19 with page size 8?",
   "3",
   "2",
   "8",
   "The remainder after two full pages is 3."
  ],
  [
   "Frame 5 and offset 3 with size 8 map to which address?",
   "43",
   "40",
   "19",
   "Multiply the frame by 8 and add 3."
  ],
  [
   "A resident page is referenced again. What happens?",
   "Hit",
   "Fault",
   "Mandatory eviction",
   "The translation already has a resident frame."
  ],
  [
   "Two empty frames receive 1 2 1 3. Which page does FIFO evict?",
   "1",
   "2",
   "3",
   "A hit does not renew the FIFO insertion time."
  ],
  [
   "Which page does LRU evict on that same trace?",
   "2",
   "1",
   "3",
   "Page 1 was used again after page 2."
  ],
  [
   "Eight references cause two faults. What is the hit ratio?",
   "75%",
   "25%",
   "50%",
   "Six hits divided by eight gives 0.75."
  ],
  [
   "Which event demonstrates Belady’s anomaly?",
   "More frames cause more FIFO faults",
   "A first access causes a fault",
   "A hit avoids an eviction",
   "Some FIFO orders worsen with extra capacity."
  ],
  [
   "With four empty frames and two distinct pages, how many compulsory faults occur?",
   "2",
   "4",
   "0",
   "Each distinct page must be loaded once."
  ],
  [
   "Which timestamp changes on an LRU hit?",
   "Time of last use",
   "Time of first arrival",
   "Current page size",
   "Recency follows every access."
  ]
 ],
 [
  [
   "What is the travel from cylinder 83 to 51?",
   "32",
   "134",
   "-32",
   "Movement is an absolute distance."
  ],
  [
   "From 50 with requests 90 45 60 which does FCFS serve first?",
   "90",
   "45",
   "60",
   "It follows the queue regardless of distance."
  ],
  [
   "Which request does SSTF serve first for that queue?",
   "45",
   "60",
   "90",
   "Distances are 40, 5 and 10."
  ],
  [
   "From 50 with requests 60 40 how is the SSTF tie resolved?",
   "60 first",
   "40 first",
   "Head remains idle",
   "The first queue entry wins a tie."
  ],
  [
   "What is the FCFS movement for 50 to 90 to 45?",
   "85",
   "5",
   "45",
   "Add 40 and 45 instead of taking net displacement."
  ],
  [
   "What is the cost of a request at the current cylinder?",
   "0",
   "1",
   "The cylinder number",
   "The head is already in position."
  ],
  [
   "How many services occur for queue 40 40 40?",
   "3",
   "1",
   "0",
   "Each entry is a distinct request even if the head stays still."
  ],
  [
   "Total movement is 120 for four requests. What is the average?",
   "30",
   "40",
   "24",
   "Divide by the number of serviced requests."
  ],
  [
   "What is one SSTF risk under continuing arrivals?",
   "Postponing distant requests",
   "Never serving the closest request",
   "Always moving to an edge",
   "Nearby arrivals can repeatedly win."
  ],
  [
   "Which delay is excluded by this model?",
   "Rotational latency",
   "Travel between requests",
   "Initial seek",
   "The trace measures cylinders rather than elapsed disk time."
  ]
 ],
 [
  [
   "SCAN is moving up toward 99 with lower requests still pending. Where does it reverse?",
   "99",
   "Last higher request",
   "0",
   "SCAN reaches the physical edge before returning."
  ],
  [
   "After reaching 99 what does upward C-SCAN do if lower requests remain?",
   "Return to 0",
   "Serve them while moving down",
   "Stop at 99",
   "Circular service resumes from the low end."
  ],
  [
   "How much movement counts for a circular return from 99 to 0?",
   "99",
   "0",
   "100",
   "The model includes the full difference."
  ],
  [
   "How many requests are served during the circular jump itself?",
   "0",
   "All those crossed",
   "One at each edge",
   "Service events are distinct from travel events."
  ],
  [
   "From 50 upward with only request 70 what is SCAN travel here?",
   "20",
   "49",
   "69",
   "The run ends as soon as the queue empties."
  ],
  [
   "With range 0–99, head 50 upward and only request 20 what is SCAN travel?",
   "128",
   "30",
   "148",
   "Travel 49 to the edge and then 79 to 20."
  ],
  [
   "What is C-SCAN travel for that same case?",
   "168",
   "128",
   "69",
   "The route costs 49+99+20."
  ],
  [
   "A request equals the head at startup. Which action comes first?",
   "Serve it",
   "Reverse direction",
   "Seek to the maximum",
   "A zero-distance request is eligible immediately."
  ],
  [
   "What determines the first sweep in SCAN?",
   "Selected initial direction",
   "Smallest request",
   "Original queue order",
   "The sweep follows the direction control."
  ],
  [
   "Why distinguish an edge marker from a service?",
   "Travel can occur without satisfying a request",
   "Edges always contain data",
   "Markers have no movement cost",
   "Boundary visits do not necessarily remove queue entries."
  ]
 ],
 [
  [
   "LOOK is moving up from 50 with requests 20 70 90 and maximum 99. Where does it turn?",
   "90",
   "99",
   "70",
   "It stops sweeping at the last outstanding request ahead."
  ],
  [
   "What does upward C-LOOK target after the highest request?",
   "Lowest pending request",
   "Physical minimum unconditionally",
   "Nearest lower request",
   "The circular jump lands at the opposite demand extreme."
  ],
  [
   "From 50 through 70 and 90 to 20 what is movement?",
   "110",
   "70",
   "90",
   "The three legs cost 20+20+70."
  ],
  [
   "Which policy visits the physical edge when turning even if it is unrequested?",
   "SCAN",
   "LOOK",
   "SSTF",
   "The elevator sweep includes the edge when returning for pending work."
  ],
  [
   "How does this model count a C-LOOK jump from 90 to 20?",
   "70 cylinders",
   "Zero cylinders",
   "110 cylinders",
   "It counts actual travel without servicing intermediate requests."
  ],
  [
   "When can LOOK and SCAN travel be identical?",
   "The turning edge is requested",
   "All requests are duplicates at a lower interior cylinder with an upward sweep",
   "The physical boundary is very distant and empty",
   "A required edge visit removes the opportunity to turn earlier."
  ],
  [
   "What happens if LOOK has no work ahead but some behind?",
   "Reverse at the current head",
   "Always visit the edge",
   "Ignore remaining requests",
   "No further forward travel is needed."
  ],
  [
   "Which quantity is held constant in a fair six-way comparison?",
   "Initial head and request queue",
   "Service order",
   "Total movement",
   "Changing the workload confounds policy effects."
  ],
  [
   "Which policy chooses the nearest job regardless of sweep direction?",
   "SSTF",
   "LOOK",
   "C-SCAN",
   "SSTF compares all pending distances."
  ],
  [
   "What distinguishes C-LOOK from LOOK?",
   "One-way service after a circular jump",
   "Ignoring travel between requests",
   "Using a fixed time slice",
   "LOOK reverses service direction instead."
  ]
 ],
 [
  [
   "What do Linux containers normally share?",
   "Host kernel",
   "Each process ID namespace",
   "One writable layer",
   "Isolated processes still make calls into the same kernel."
  ],
  [
   "Which component receives Docker client requests?",
   "Docker daemon",
   "Dockerfile",
   "Image tag",
   "The engine service manages images and containers."
  ],
  [
   "What does docker build produce?",
   "An image",
   "A running VM",
   "A named volume only",
   "Build instructions create a reusable template."
  ],
  [
   "Which command shows stopped containers too?",
   "docker ps -a",
   "docker images",
   "docker ps",
   "The all flag includes entries outside the running state."
  ],
  [
   "Why can docker exec fail on an existing container?",
   "Its main process is stopped",
   "The image has a tag",
   "It has a writable layer",
   "Exec requires a running container."
  ],
  [
   "What does docker stop preserve?",
   "Container’s writable layer",
   "The active process running unchanged",
   "Only the client executable",
   "Stopping ends execution while retaining the container object."
  ],
  [
   "What normally disappears with docker rm?",
   "Container writable layer",
   "All named volumes",
   "Host kernel",
   "Separate volumes can outlive the removed container."
  ],
  [
   "What limits CPU or memory use in Linux?",
   "Control groups",
   "Image tags",
   "Directory extensions",
   "Cgroups account for and constrain resource use."
  ],
  [
   "Which mechanism separates views of process IDs?",
   "PID namespaces",
   "Docker logs",
   "File mode bits",
   "Processes can see distinct process trees through namespaces."
  ],
  [
   "What proves that the browser activity started a real Docker daemon?",
   "Nothing in the simulation",
   "A displayed Running state",
   "Changing the selected base",
   "The browser model changes educational state only. Actual Docker requires an engine."
  ]
 ]
]
export const vivas=
[
 [
  [
   "What does the shell do with a command line?",
   "It parses words, expands variables and redirects streams before running a built-in or starting a program."
  ],
  [
   "Why does changing directory affect later commands?",
   "The working directory provides the starting point for every relative path used by that shell."
  ],
  [
   "What does execute mean for a directory?",
   "It permits searching through the directory to access a named entry, subject to other permissions."
  ],
  [
   "How could you count errors without saving an intermediate file?",
   "Pipe lines selected by grep into wc -l. Redirect standard error separately if it is the stream being studied."
  ],
  [
   "How is a PID different from a user ID?",
   "A PID identifies a live process. A user ID identifies the account under which it runs."
  ]
 ],
 [
  [
   "Why include a shebang?",
   "It tells Linux which interpreter to invoke when the script itself is executed."
  ],
  [
   "When is case easier to follow than nested if statements?",
   "A menu with several choices on the same variable can use one explicit branch per pattern."
  ],
  [
   "How do you justify stopping the divisor loop at the square root?",
   "If both factors were larger than the square root their product would exceed the number."
  ],
  [
   "What causes an off-by-one sum?",
   "Testing less than n when the last required addend is n skips that term."
  ],
  [
   "Why check bounds before multiplying?",
   "Overflow can wrap a large mathematical answer into a misleading machine value."
  ]
 ],
 [
  [
   "How does quoting affect a phrase?",
   "It prevents the shell from breaking a single argument at its spaces."
  ],
  [
   "Why test the number of arguments before computing a mean?",
   "An empty list has no first value and division by its count would divide by zero."
  ],
  [
   "Why can a digit string begin with zero?",
   "The script treats each symbol separately so the whole string never needs to be parsed as an integer."
  ],
  [
   "How could a palindrome check use less extra space?",
   "Compare symmetric positions from the ends inward without constructing a reversed copy."
  ],
  [
   "When is lexical order useful?",
   "Names or fixed-width labels often need character order instead of numeric interpretation."
  ]
 ],
 [
  [
   "Why check cmp status before claiming a difference?",
   "An inaccessible file causes an error and says nothing about whether its bytes match."
  ],
  [
   "What information does unified diff add?",
   "It shows changed lines and nearby context so you can locate an edit."
  ],
  [
   "How do you preserve the input during translation?",
   "Redirect the transformed stream to a distinct, unused filename."
  ],
  [
   "How is an extension usually identified?",
   "Take the suffix after the final dot of the last path component, with an explicit rule for hidden files."
  ],
  [
   "Why check every input before starting a join?",
   "A missing later source could otherwise leave an incomplete output."
  ]
 ],
 [
  [
   "Why might a text editor show one more line than wc -l?",
   "An unterminated final record has visible text but no newline byte."
  ],
  [
   "When is a literal search preferable?",
   "Use fixed strings when punctuation such as a dot must match itself."
  ],
  [
   "How can head and tail extract middle lines?",
   "Select a prefix with head and then keep the required suffix of that prefix with tail."
  ],
  [
   "Why exclude symbolic links from the count?",
   "A link can point to another file or outside the sample directory and double-count content."
  ],
  [
   "Why use two passes for the largest file?",
   "One finds the maximum and the next reports every file of that size without retaining all names."
  ]
 ],
 [
  [
   "Why can two runs print different line orders?",
   "The kernel chooses which runnable process executes next unless synchronization constrains it."
  ],
  [
   "What distinguishes exec from fork?",
   "Exec replaces code in an existing process. Fork creates another process."
  ],
  [
   "Why prefer waitpid in a program with siblings?",
   "It can select the exact child whose status the parent needs."
  ],
  [
   "How do zombie and orphan differ?",
   "A zombie has exited and awaits collection. An orphan is still alive after losing its parent."
  ],
  [
   "Why call _exit after a failed exec in a child?",
   "It prevents the child from falling through to the parent logic or flushing inherited buffers."
  ]
 ],
 [
  [
   "What does one Gantt segment represent?",
   "A continuous interval assigned to a process or an idle period."
  ],
  [
   "Can a job wait even if the CPU is never idle?",
   "Yes. It may be ready while other jobs hold the CPU."
  ],
  [
   "Why might SJF be hard to implement exactly?",
   "The scheduler rarely knows the next CPU burst in advance."
  ],
  [
   "When are waiting and response equal here?",
   "If the process completes its only burst without preemption, all waiting occurs before first service."
  ],
  [
   "Why keep the same inputs for both policies?",
   "It isolates the effect of the dispatch rule from workload changes."
  ]
 ],
 [
  [
   "Why update remaining time after each tick?",
   "It determines whether a new arrival is now shorter than the current job."
  ],
  [
   "When can SRTF match SJF?",
   "If all jobs arrive together, continuing the shortest one keeps it shortest until completion."
  ],
  [
   "Why is a context switch not free in hardware?",
   "Registers and other execution state must be saved and restored."
  ],
  [
   "How can an interrupted job have zero response time?",
   "It started at arrival even though it waited later."
  ],
  [
   "Why specify a tie policy?",
   "It makes an equal-time dispatch reproducible and prevents unexplained changes in the trace."
  ]
 ],
 [
  [
   "What is a time slice?",
   "A maximum interval of CPU service before an unfinished job must yield its turn."
  ],
  [
   "Why does RR require a queue?",
   "FIFO order ensures an expired job returns behind others already waiting."
  ],
  [
   "What distinguishes priority from arrival time?",
   "Priority is a supplied urgency rank. Arrival tells when a job becomes eligible."
  ],
  [
   "How can priority cause starvation?",
   "A stream of higher-ranked arrivals may repeatedly delay a ready lower-ranked job."
  ],
  [
   "What does the finite delay preset prove?",
   "It exhibits a long wait. A finite example alone cannot establish indefinite starvation."
  ]
 ],
 [
  [
   "Why can First Fit inspect fewer holes?",
   "It can stop at the first sufficient hole without checking later candidates."
  ],
  [
   "Why is Best Fit not always best overall?",
   "The smallest immediate remainder can leave tiny holes that future requests cannot use."
  ],
  [
   "How does splitting differ from fixed partitions?",
   "Splitting leaves a reusable tail. A fixed partition can reserve its whole size for one process."
  ],
  [
   "What could compaction accomplish?",
   "Relocating live regions can combine scattered holes into one larger gap at a movement cost."
  ],
  [
   "What conservation check catches arithmetic errors?",
   "Initial capacity must equal allocated size plus remaining free capacity."
  ]
 ],
 [
  [
   "Why is the offset unchanged by paging?",
   "Pages and frames have the same size, so the byte retains its position inside the mapped region."
  ],
  [
   "How do a page and frame differ?",
   "One is a virtual unit, the other a physical slot."
  ],
  [
   "Does every page fault require eviction?",
   "No. A free frame can receive the incoming page directly."
  ],
  [
   "Why might LRU exploit locality?",
   "Recently accessed pages may be accessed again soon."
  ],
  [
   "What makes exact LRU expensive?",
   "It needs recency updates for hits as well as page loads."
  ]
 ],
 [
  [
   "Why use absolute differences?",
   "Travel in either direction consumes movement even when displacements cancel."
  ],
  [
   "How does FCFS handle a distant first request?",
   "It serves it immediately because arrival order determines service."
  ],
  [
   "Why can SSTF fail to minimize the entire route?",
   "The nearest next choice does not evaluate future legs."
  ],
  [
   "What is missing from a cylinder-only performance estimate?",
   "Rotation, transfer, controller behavior and concurrent arrivals are omitted."
  ],
  [
   "Why retain duplicate requests?",
   "They represent separate operations even when the head need not move between them."
  ]
 ],
 [
  [
   "Why is SCAN called an elevator policy?",
   "It serves requests along one direction before reversing, like an elevator visiting floors."
  ],
  [
   "How does C-SCAN distribute service differently?",
   "It offers service in one direction and returns without accepting intermediate requests."
  ],
  [
   "What is the role of the disk bounds?",
   "They define valid cylinder numbers and the physical ends of a full sweep."
  ],
  [
   "Why is the terminal rule important?",
   "Unconditionally adding the final edge can change total movement even after every request is served."
  ],
  [
   "How can a boundary have zero extra cost?",
   "The last served request can already be at the physical end."
  ]
 ],
 [
  [
   "Why can LOOK reduce movement?",
   "It avoids travelling beyond the furthest pending request in a direction."
  ],
  [
   "What happens at a circular landing point?",
   "The head arrives after a counted jump and then services a pending request at zero additional distance."
  ],
  [
   "How does C-LOOK choose its return target when moving down?",
   "It jumps from the lowest served position to the highest pending request."
  ],
  [
   "Why report service sequence as well as distance?",
   "Equal totals can hide different service orders and delays."
  ],
  [
   "Why might a real drive behave differently?",
   "Caching, internal reordering and physical layout may differ from the ideal model."
  ]
 ],
 [
  [
   "What is an image layer?",
   "A reusable filesystem change that can be shared between images. Some instructions only change metadata."
  ],
  [
   "What is the difference between start and run?",
   "Start reuses a container. Run creates a new one from an image and starts it."
  ],
  [
   "Why use a volume?",
   "It separates data lifetime from the container’s temporary writable layer."
  ],
  [
   "Why is a daemon socket sensitive?",
   "It can authorize management of host resources. The lab never connects to one."
  ],
  [
   "How does a VM differ from this Docker model?",
   "A VM boots a guest kernel. The Docker model represents isolated processes on a shared kernel without executing them."
  ]
 ]
]
