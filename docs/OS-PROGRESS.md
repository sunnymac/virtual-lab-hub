# Operating System implementation log

The original clean base f88797a had 6,442,939 working file bytes. The local feature branch now includes fetched main ed8f816 and ML V2 (744606f). The prior backup ref d91ab74 remains present.

## Syllabus coverage and work order

| No. | Practical | Required experiment |
|---|---|---|
|1|Linux|15 commands, sort, head, tail, wc|
|2|Numeric shell|case calculator, factorial, prime, sum|
|3|Arguments|digit sum, statistics, palindrome, numeric sort|
|4|Files|compare, uppercase, rename, concatenate|
|5|Text and directories|line count, delete matches, ends, count files, largest|
|6|Processes|fork, bounded children, IDs, exec who and ls, wait|
|7|CPU|FCFS and SJF|
|8|CPU|SRTF|
|9|CPU|RR and priority|
|10|Memory|first, best, worst fit|
|11|Paging|FIFO and LRU|
|12|Disk|FCFS and SSTF|
|13|Disk|SCAN and C-SCAN|
|14|Disk|LOOK and C-LOOK|
|15|Virtualization|Docker lifecycle and local Linux procedure|

## Implementation status

Phases 1–12 and local branch reconciliation are complete. The verified pre-reconciliation archive is in the ignored directory `.os-work/checkpoint-f88797a/`. The fast-forward changed the feature branch only. The working changes remain unstaged for review.

- The v86 proof booted Alpine, ran the command and script checks and collected a child after exec. The final release ISO uses Linux 6.12.115 with 128 MiB guest RAM. TinyCC finds musl startup objects through a guest-only library symlink.
- All 15 rows now have practical pages, editable inputs, guides, assessments and downloads. Docker is a stateful model with a separate real-host procedure. It has no browser daemon.
- Phase 12 passed locally with `python scripts/build.py`, `python scripts/os_runtime.py --sources`, `python tests/validate.py`, `python tests/browser.py`, `python tests/os_linux.py` and `python tests/os_browser.py`. The hub sweep passed 932 checks. All 15 rendered practicals passed the additional suite. The guest now waits for shell registration before listing files. The rerun confirmed the initial tree, directory fixtures and real child PID records. All 17 C algorithm modes also passed the expanded boundary checks.
- Changed areas include the OS directory, shared generated pages and icon, central registration, Windows test compatibility, runtime packaging, documentation and QA. The [acceptance report](OS-ACCEPTANCE.md) records the inventory, measured sizes, runtime capabilities, test results and remaining limits. To resume locally use `python scripts/preview.py` after guest preparation.
- The merged catalog preserves every entry on fetched main. The review retained the full upstream ML tests and added OS checks. It corrected the practical 7 SJF worked mean to 2.67 and preserved explicit index filenames in generated legacy redirects. The revised local bookmark run passed all 267 mappings.
- Chromium and Firefox passed both subject suites. The OS browser test now waits for the loaded SRTF chart and editor before navigating, and verifies lessons, quiz answers, hints and viva text. The optional ML Python and detection checks and the Java browser compiler also passed.
- Remaining release steps are maintainer review, remote CI and actual Pages verification. Real Docker and physical device checks remain outside the verified scope. No new commit, push, merge into main, deployment or legacy migration was performed.
