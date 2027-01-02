# Operating System · pre-release acceptance

**Reconciled locally for maintainer review.** On 2 January 2027, `git fetch --no-tags origin main` returned ed8f816, which includes approved Machine Learning V2 (744606f). The [upstream workflow](https://github.com/sunnymac/virtual-lab-hub/actions/runs/53169241062) succeeded on that commit. The feature branch had no commits ahead of its original base f88797a. After verifying the backup, `git merge --ff-only origin/main` advanced only `feature/operating-system-lab`. Local main remained at ed8f816. No new commit, push, remote workflow or deployment was made. The combined changes are unstaged.

### Preservation and reconciliation

- The checkpoint contains the 20 modified files, 94 additions, the remaining project files eligible for Git and six generated guest files. All 896 archived files were read back and compared by SHA-256. The ignored directory `.os-work/checkpoint-f88797a/` holds before.zip, sha256.json, the original status, diff, commit IDs and saved copies of the 15 overlapping paths. The older backup ref d91ab74 also remained intact.
- The fast-forward had no divergent commits or unmerged index entries. The working changes overlapped the ML V2 workflow, docs, generator, tests, shared styles, line-ending rules and generated catalog. The approved build, scaffold, styles, browser suite, ML tree, Python worker and Windows fixture fix are retained. The shared workflow runs both ML and OS tests. Original instructions and developer guidance remain intact, with OS conventions appended.
- All existing catalog objects, including IDs, paths and metadata, match origin/main exactly after removing the single new subject from the comparison. The search, dashboard, activity picker, bookmarks and counts use this generated data. No separate search index is required. All 91 OS files including generated guest assets matched the checkpoint immediately after reconciliation.
- The subsequent educational review corrected the Practical 7 guide. With the staggered inputs, SJF waits are 0, 5 and 3, averaging 2.67. Regression checks compare the worked result, JavaScript metrics, rendered table and TinyCC output. The old guide counted B’s FCFS wait in the SJF result.
- The first local redirect run found 10 mismatches for explicit index filenames among 267 mappings. The review generator now keeps the mapped filename when an old URL ends in /index.html. Directory forms, queries and fragments continue to use the existing routing rules. No legacy site was edited.

- [Hub preview](http://127.0.0.1:8000/virtual-lab-hub/) · [Operating System](http://127.0.0.1:8000/virtual-lab-hub/labs/operating-system/) · [Linux workspace](http://127.0.0.1:8000/virtual-lab-hub/labs/operating-system/practical-1.html#workspace) · [Machine Learning V2](http://127.0.0.1:8000/virtual-lab-hub/labs/machine-learning/)
- [Student and runtime guide](../labs/operating-system/README.md) · [Implementation record](OS-PROGRESS.md) · [Release audit](VIRTUAL_LAB_HUB_V2_AUDIT_REPORT.md)
- The enabled catalog has **14 laboratories, 285 primary activities and 35 extras**. The OS directory contains 15 primary records in syllabus order and no extras. Every practical has explanations, guided work, a worked example, hints, expandable solutions, downloads, a conclusion and self-assessment.

## Practical acceptance matrix

The guide column covers explanations and worked examples. The interactive column identifies the rendered workbench. The check column records representative verified calculations or state transitions. Linux results are from a real guest. Desktop and mobile indicate local Chromium and Firefox layout checks, with interactions primarily on desktop. Mobile coverage means viewport emulation. Quiz, viva and task counts are separate.

| No. | Title and syllabus coverage | Guide | Interactive workbench | Verified result | Execution | Quiz | Viva | Tasks | Desktop | Mobile | Limits |
|---|---|---|---|---|---|---:|---:|---:|---|---|---|
|1|UNIX/Linux commands and filters, all 19 required utilities|Yes|Permission bits, filters, live explorer|640 gives rw-r----- and two mint matches|Linux sh|10|5|2|Pass|Pass|BusyBox subset. who can print nothing|
|2|Calculator, factorial, prime and sum|Yes|Operator, running product, divisors and totals|4+5 = 9, 5! = 120, 17 prime, sum to 5 = 15|Four shell scripts|10|5|2|Pass|Pass|Integer arithmetic and bounded inputs|
|3|Digits, extrema and average, palindrome and sort|Yes|Argument inspector, comparisons and insertion steps|309 gives 12, mean of 2 −1 8 is 3, −1 2 10 sorted|Four shell scripts|10|5|2|Pass|Pass|Exact printable ASCII palindrome|
|4|Compare, uppercase, extension and join|Yes|Line differences, before and after, rename and file selection|sky versus sea, MINT, .log and ordered join|Four shell scripts|10|5|2|Pass|Pass|New output names required|
|5|Newlines, safe line removal, ends, count and largest|Yes|Line selection and directory fixtures|Four newlines, three direct files, 23-byte maximum, ties retained|Five shell scripts|10|5|2|Pass|Pass|Nonrecursive regular files including dot names|
|6|Fork, bounded siblings, PIDs, exec and wait|Yes|Branch timeline, tree and serial record display|Three children, successful who and ls, child status 7|Five native C starters|10|5|2|Pass|Pass|IDs and first branch vary. No-wait is conceptual|
|7|CPU FCFS and SJF|Yes|Ready queue, Gantt chart and four per-job measures|Default mean waits 3.00 and 2.67|Native C modes 0–1|10|5|2|Pass|Pass|One burst per job|
|8|SRTF and comparison with SJF|Yes|Per-tick preemption and remaining demand|A B B C A A A A, A completes at 8|Native C mode 2|10|5|2|Pass|Pass|Zero switch overhead|
|9|Round Robin and two priority policies|Yes|Slice, priorities, queue and finite delay|Quantum 2 gives A A B B C A A A|Native C modes 3–5|10|5|2|Pass|Pass|Finite delay illustrates starvation risk|
|10|First, Best and Worst Fit|Yes|Candidate blocks, reusable holes and failed requests|Best Fit places 426 in B5. 40 and 60 cannot fit 80|Three native C modes|10|5|2|Pass|Pass|Variable splitting only, no compaction|
|11|FIFO, LRU and paging|Yes|Frame trace, victims, policy order and translation|FIFO 9 to 10 faults, LRU 10 to 8 for 3 to 4 frames. Address 19 maps to 43 in example|Two native C modes|10|5|2|Pass|Pass|Translation uses an assumed resident mapping|
|12|Disk FCFS and SSTF|Yes|Head plot, pending queue and travel|640 and 236 cylinders|Native C modes 0–1|10|5|2|Pass|Pass|Seek distance only|
|13|Disk SCAN and C-SCAN|Yes|Boundary, reversal and circular return|Up 331 and 382, down 236 and 386|Native C modes 2–3|10|5|2|Pass|Pass|Return counts, stop after final service|
|14|Disk LOOK and C-LOOK|Yes|Request extremes and six-policy comparison|Up 299 and 322, down 208 and 326|Native C modes 4–5|10|5|2|Pass|Pass|Static queue|
|15|OS-level virtualization with Docker|Yes|Architecture, image layers, creation, start, exec, inspect, stop, restart and removal|Invalid actions disabled, stopped state retained and cleanup returned to no image|**Simulation only**|10|5|2|Pass|Pass|Real Docker requires a separate configured Linux or WSL2 environment|

The disk checks use head 53, bounds 0–199 and requests 98, 183, 37, 122, 14, 124, 65, 67. SSTF ties keep input order. CPU comparisons use arrival, then input order for equal policy keys. Round Robin admits exact-boundary arrivals before requeuing an unfinished job. Smaller priority numbers win. C and JavaScript implementations use the same conventions.

## Linux execution capabilities

The proof of concept booted Linux 6.12.123 under the project path with v86. The release image instead uses the versioned Alpine 3.22.8 ISO for repeatable availability. The final tests reran on Linux 6.12.115-0-virt, i686, BusyBox 1.37.0 ash and TinyCC reporting 0.9.28rc (Alpine package 0.9.27_git20250106-r0). The guest user is student, UID 1000. The observed shell result of the input/loop test was 10. The native child printed its actual process identifiers, replaced itself with ls and returned status 0 to its waiting parent.

| Capability | Status | Observation or exercised form |
|---|---|---|
|pwd|Genuine|/work on entry|
|ls|Genuine|ls -la, sizes, modes and hidden entries|
|cd|Genuine|Relative directory and subsequent pwd|
|mkdir|Genuine|New folder from shell and explorer|
|rmdir|Genuine|Removed an empty directory|
|cp|Genuine|Copied text without changing original|
|mv|Genuine|Renamed a guest file|
|rm|Genuine|Deleted a disposable copy|
|cat|Genuine|Read files and joined inputs|
|chmod|Genuine|640 and symbolic execute permission|
|ps|Genuine|Found the running interactive shell|
|who|Genuine|Exit 0 with an empty login list|
|date|Genuine|Guest clock, UTC|
|find|Genuine|Name and regular-file predicates|
|grep|Genuine|Pattern, fixed text, word, selection inversion and line numbers|
|sort|Genuine|Default, numeric and reverse order|
|head|Genuine|First N lines and bounded byte reads|
|tail|Genuine|Last N lines and positive starting line|
|wc|Genuine|Newline and byte counts|
|Variables and quoting|Genuine|Assignment, expansion and spaces in filenames|
|Command-line arguments|Genuine|Positional arguments, count, shift and separately quoted values|
|Pipes|Genuine|grep through sort, head, tail and wc|
|Input and output redirection|Genuine|Read, create, append, stderr and exit status|
|Shell syntax|Genuine|BusyBox ash, explicit sh and executable shebang|
|Conditions and case|Genuine|Tests, branching and calculator menu|
|Loops and arithmetic|Genuine|for, while, integer operations and remainder|
|Input and script execution|Genuine|read from keyboard and stream, saved script with execute bit|
|File creation and modification|Genuine|Native commands, edited script, upload and rename|
|C compilation|Genuine|tcc -Wall, malformed program rejected with diagnostics|
|Compiled execution|Genuine|Modified C gave 279 in the terminal and 63 in the guest harness|
|fork()|Genuine|Single and bounded sibling examples|
|getpid()|Genuine|Printed caller ID|
|getppid()|Genuine|Printed current parent ID|
|exec family|Genuine|execlp ran who and ls in separate children|
|wait family|Genuine|waitpid, WIFEXITED and WEXITSTATUS|
|Interrupt and restart|Genuine|Interrupted sleep, ran another command, discarded the previous disk|
|Bash, GCC, man, Docker daemon|Unsupported|Use BusyBox help, sh and tcc where appropriate|
|Firefox and Chromium|Genuine|Both completed four guest boots, interruption, file operations, changed shell and native C code and the process display.|
|Other GNU flags, other exec variants, WebKit and physical phones|Untested|Do not assume GNU behavior or a specific mobile keyboard|

### Runtime choice, assets and privacy

[WebVM](https://github.com/leaningtech/webvm) and [CheerpX](https://cheerpx.io/docs/overview) were reviewed as alternatives. Their browser virtualization and licensing model would require separate integration verification. Neither was benchmarked. [v86](https://github.com/copy/v86) passed the actual kernel, process and compiler tests on ordinary static files. [xterm.js](https://xtermjs.org/) renders its serial console. It does not emulate utilities. See [sources, versions and licenses](../THIRD_PARTY_NOTICES.md) and [reproduction instructions](../labs/operating-system/README.md).

There is no host disk mount, Docker socket, relay, network adapter or server-side program execution. Guest tests checked for /mnt/c, /host, /var/run/docker.sock and eth0. Terminal data and code remain in the tab unless the student explicitly downloads or copies them. Only the hub self-assessment, preferences and bookmarks use existing platform storage. These functional tests cover the configured interfaces. Formal security certification is outside their scope. Work only with trusted examples. A runaway program can still consume browser CPU. Stop terminates the worker. Guest files are temporary, including when changing practical documents.

### Docker capability report

The Linux guest exposed namespace entries and cgroup facilities. Neither docker nor dockerd was installed. The running filesystem list did not show overlay, the disk was an 8 MiB tmpfs and the guest had 128 MiB configured RAM. No real image pull, build, run, inspect, stop or removal was performed. Practical 15 changes local model state and includes a downloadable Dockerfile and message file. Its external Linux/WSL2 procedure requires a working Docker Engine and remains unverified on a real daemon.

## Local verification and release conditions

See the [implementation log](OS-PROGRESS.md) for the branch and continuation notes. The workflow adds browser execution checks before packaging and assembles the verified guest and corresponding source before copying labs into the Pages tree. The existing deployment gate is unchanged.

### Commands and observed results

Commands ran on Windows with Python 3.13.5, Node 24.13.0 and Playwright 1.56.0. Browser checks used local static HTTP servers. The Linux tests used the same worker, kernel, console and compiler as the lab. Isolated builds used the publication allowlist. Local workflow runs replaced external site origins and runner paths with loopback equivalents.

| Command or check | Result |
|---|---|
|`python scripts/build.py`|Passed. Two builds in an isolated copy had zero file changes by byte comparison. Generated one OS entry, 14 subjects and 320 activities. The remote clean-diff gate remains in place.|
|`python scripts/os_runtime.py` and `python scripts/os_runtime.py --sources`|Passed. Verified digests, assembled the guest and included kernel source and patch in the release tree.|
|`python tests/validate.py`|Passed. 167 HTML files, zero link or metadata errors. Catalog and case checks, JavaScript syntax, subject tests and 50 Python sample traces passed.|
|`node tests/engine.test.js` inside the OS directory via validation|Passed. Hand-worked timelines and per-job calculations, ties, idle time, time-slice boundaries, allocation reuse, exact fits, fragmentation, FIFO anomaly, LRU hits and victims, disk travel both ways, duplicate and out-of-range requests, and assessment structure.|
|`python tests/browser.py`|932 checks with zero issues. Covered topic navigation, search, mobile menu, all seeded bookmarks, dashboard, teaching view, progress export, reset, cancellation, import, existing quizzes and simulators, Python execution and SQL control invocation.|
|`python tests/os_linux.py`|Passed. Ran 18 shell files and compiled nine C files, including five process examples and four programs with 17 policy modes. Verified edited programs, invalid inputs, boundary cases, exit statuses and diagnostics.|
|`python tests/os_browser.py`|Passed. Loaded all 15 pages and changed inputs on rendered controls. Checked selectors, real step transitions, playback, prediction, reset, Docker state, quiz review, direct URLs, keyboard actions, local progress and guest interactions. No console errors, unhandled rejections or failed local requests recorded.|
|`python tests/ml_browser.py --axe <axe.min.js>`|All 15 ML pages passed in Chromium, including PROLOG, modified datasets, computed results, assessment interactions, search, keyboard, saved state and reload. The approved suite checks serious and critical axe findings.|
|`python tests/ml_browser.py --python`|Passed all 13 Python activities using the configured CDN. Verified changed output, chart, CSV, imports, exception diagnostics, cancellation, recovery and download.|
|`python tests/ml_browser.py --chrome --vision --only 11`|Passed. The optional EfficientDet model detected a clock with score 0.9102. Threshold changes and re-upload also passed.|
|`python tests/os_browser.py --firefox` and `python tests/ml_browser.py --firefox`|Passed all 15 pages of each subject. An initial Firefox OS run canceled two imports when leaving search too early. The test now waits for the actual SRTF chart and C source before navigating. Both browser reruns passed with the original request failure assertions active.|
|Workflow accessibility and links|The axe-core 4.10.3 workflow reported zero findings on 32 representative views. All 267 mapped destinations loaded. The OS sweep found zero violations across 150 states covering all tabs in both themes plus the running terminal.|
|Workflow route and bookmark checks|279 unique routes passed on the locally packaged site at 375 px. Generated 128 redirect documents in an isolated copy with `python scripts/redirects.py`. On the corrected run all 267 old URLs reached their exact intended targets using local origins. Production URLs await publication checks.|
|Java and Pages packaging|Ran `bash labs/java-programming/scripts/install-browser-runtime.sh` in the isolated copy with npm scripts disabled. Verified the bundled Java source revision and notices. The workflow’s edited Java program printed 861 in the browser. A copy of the full verified runtime is available locally and ignored by Git.|
|`git diff --check` and file inventory|Passed. Checked new paths, case collisions, Windows-reserved names, dynamic count logic and fixture-derived bookmark expectations. The local build uses existing upstream lab IDs and keeps every pre-existing lab file unchanged.|

The OS browser sweep opened every section at widths 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px in both themes with reduced motion. No page-level horizontal overflow was detected. These checks do not establish physical phone performance or assistive technology compatibility.

The editor produced 156 from a modified shell script, accepted typed input, interrupted a waiting program, ran changed C producing 279, and showed compiler errors. Upload, rename, cancellation, deletion, folder creation, download, JSON export and loss of guest files on restart were exercised. Repeated boots exposed a race between the two serial ports. The bridge now waits for shell registration. The rerun confirmed both the initial working directory and first sample file, then checked the selected directory fixtures and three distinct child PIDs collected by one parent.

The 150 distinct quiz prompts and keys were reviewed against the stated conventions and examples. The browser suite selects options by displayed text, matches the prompts, keys and explanations to the selected lesson, and checks incorrect answers, retry and reset. All 75 viva answers and both hint and solution for all 30 independent tasks were opened and compared with the lesson content. These activities are self-assessed. Numerical prediction checks use the current run. Completion requires the existing **Mark complete** action. Independent instructor review remains useful.

### Local measurements

| Measurement | Observed value and scope |
|---|---|
|Repository files|The original branch started with 6,442,939 file bytes. The fetched main tree has 6,899,865 Git blob bytes. The reconciled working files total approximately 16.1 MB, about 9.2 MB over main. The working estimate includes untracked additions and Windows line endings. Git history, ignored build output, checkpoint and caches are excluded.|
|Largest new Git candidate|2,565,764 bytes for the BusyBox source archive. Large kernel archives are materialized during packaging.|
|Locally staged publication|324,253,562 file bytes including 173,225,040 for Operating System with corresponding source and 144,260,688 for the Java runtime. About 32.4% of the 1 GB target. The 147,906,904-byte kernel source is a generated site asset excluded from Git. Live publication size is unmeasured.|
|Guest boot assets|9,077,645 bytes consisting of a 7,700,992-byte kernel, 1,245,581-byte initramfs and 131,072-byte BIOS.|
|First Linux start|11,693,655 bytes for guest, worker, emulator, terminal and styling before HTTP compression. Source archives are excluded from the boot path. The runtime stays unloaded during ordinary reading and simulation.|
|Initialization|The initial local Chromium measurements ranged from 10.43 to 18.28 seconds. The reconciled guest reached readiness in 15.06 and 23.64 seconds in concurrent test runs. Network and physical device costs vary.|
|Memory and storage|128 MiB guest RAM plus browser, emulator, terminal and JIT overhead. Temporary filesystems allow 8 MiB in /work and 4 MiB in /tmp. The text editor limits a file to 16 KiB. Total browser process peak memory was not measured.|

The preview returned HTTP 200 at both root and project paths. WebAssembly used `application/wasm` and the module worker used `text/javascript`. No COOP or COEP configuration was required. All VM assets come from the site origin with normal browser caching. The boot process needs no external execution service. Release assembly needs access to the pinned upstream downloads. The loopback preview rejected requests for repository metadata and the local test directory.

The locally staged public files matched the preview tree byte for byte, excluding the packaging-only .nojekyll marker. A separate localhost session saved one OS lesson and one ML lesson and checked that both bookmarks and each subject’s progress meter were present. The Java editor on the preview also printed 861 after compilation. The pinned ML Python runs loaded NumPy 2.0.2, pandas 2.2.3, scikit-learn 1.6.1, Matplotlib 3.8.4 and SciPy 1.14.1. The ML V2 Firefox suite passed all 15 practicals.

### File inventory

Compared with fetched main, the working tree has 93 additions and 17 modifications. There are no deletions or staged changes.

| Added files | Purpose |
|---|---|
|`.gitignore`|Exclude local evidence, transient dependencies, generated Java and guest files, and checkpoint archives.|
|`assets/icons/operating-system.svg`|Generated catalog icon.|
|`docs/OS-ACCEPTANCE.md`, `docs/OS-PROGRESS.md`|Review evidence, decisions and release handoff.|
|`scripts/os_runtime.py`, `scripts/preview.py`, `tests/os_linux.py`, `tests/os_browser.py`|Build, loopback preview and real runtime and UI checks.|
|[labs/operating-system](../labs/operating-system/)|LICENSE, README.md, lab.json, index.html, practical-1.html through practical-15.html and lab.css.|
|OS modules and tests|algorithms.mjs, content.mjs, docker.mjs, engines.mjs, lesson.mjs, shell.mjs, study.mjs, ui.mjs, vm.mjs, walkthrough.mjs, workspace.mjs and tests/engine.test.js.|
|OS [samples](../labs/operating-system/samples/)|18 shell starters, nine C sources, dockerfile and message.txt.|
|OS [guest](../labs/operating-system/guest/) and [runtime](../labs/operating-system/runtime/)|Guest init and bridge, compiler bundle, recipes, pinned source archives, configuration, integrity manifests, emulator, terminal, fit addon, styles and license files. See the [dependency inventory](../THIRD_PARTY_NOTICES.md).|

| Modified files | Changes |
|---|---|
|`config/laboratories.json`, `.gitattributes`|One registration, LF for init and bridge, and byte preservation for vendor assets.|
|`assets/catalog.js`, `index.html`, `404.html`, `dashboard/index.html`, `faculty/index.html`, `search/index.html`|Rebuilt catalog and fallback links. The shared hub reads these records for search, totals and progress.|
|`scripts/redirects.py`|Preserve explicit index filenames when building the review-only redirect tree.|
|`tests/validate.py`|Exclude ignored local scratch copies from the syntax sweep. The project checks and existing browser assertions remain active.|
|`.github/workflows/stage-vlh.yml`|Added guest preparation, execution tests, source assembly and explicit UTF-8 workflow I/O, retaining all prior jobs and gates.|
|`AGENTS.md`, `README.md`, `CHANGELOG.md`, `THIRD_PARTY_NOTICES.md`, `docs/DEVELOPER_GUIDE.md`, `docs/VIRTUAL_LAB_HUB_V2_AUDIT_REPORT.md`|Reusable conventions, subject listing, attribution, setup, verification and unresolved release checks.|

### Release status

**Ready for local review.** Use `python scripts/preview.py` to restart the server on port 8000. A fresh checkout also needs `python scripts/build.py` and `python scripts/os_runtime.py` first. See the [student guide](../labs/operating-system/README.md) for instructions and recovery.

The feature branch contains the fetched main history, including ML V2. A final read-only remote check confirmed that main still pointed at ed8f816. Review the current working changes in GitHub Desktop. The uncommitted work has no remote CI status. Before publication, verify the reviewed change through the protected workflow, then check the live Pages routes, runtime availability, performance and old-to-new URLs. A real Docker host, physical mobile devices, macOS and the Ubuntu-hosted Actions runner remain outside this local audit. No legacy repository was changed.
