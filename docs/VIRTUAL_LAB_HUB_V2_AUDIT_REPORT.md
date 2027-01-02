# Virtual Lab Hub 2.0 · Release audit

17 December 2026 · [Sanjay Makwana](https://github.com/sunnymac)

The original migration results below describe the 17 December release. See the [current ML pre-release review](#machine-learning-v2-local-review) for updated availability. The original repository names, commits, backup branches and site addresses remain documented in [sources.json](sources.json) and the [legacy route map](../config/legacy-routes.json).

## Discovery and preservation

The owner view showed 88 repository names. Ten lab repositories and the hub matched the public directory. Two more lab packages came from saved ZIPs. All eleven GitHub projects were configured to publish from main at root. The backup/pre-monorepo-v2 branches were created and verified zero ahead and zero behind main. The hub development branch is feature/monorepo-v2. Initial inventory preceded any production changes.

| Source | Revision | Target | Primary | Additional |
|---|---|---|---:|---:|
| `Cpp_Programming_Virtual_Lab` | `39a3d738f4c8` | labs/cpp-programming/ | 32 | 5 |
| `Cyber_Security_Virtual_Lab` | `9eba67933907` | labs/cybersecurity/ | 10 | 0 |
| `Fundamentals_of_Programming_Virtual_Lab` | `4612fe842462` | labs/fundamentals-of-programming/ | 57 | 0 |
| Java_Programming_Virtual_Lab_v1.1 | Saved ZIP | labs/java-programming/ | 32 | 4 |
| `android-programming-virtual-lab` | `46ff78628304` | labs/android-programming/ | 23 | 0 |
| `blockchain-technology-virtual-lab` | `4b1f24f3c6ba` | labs/blockchain-technology/ | 25 | 20 |
| `data-structures-and-algorithms-virtual-lab` | `d288c04fcc2e` | labs/data-structures-and-algorithms/ | 15 | 0 |
| `database-management-systems-virtual-lab` | `028a205fb863` | labs/database-management-systems/ | 15 | 0 |
| departmental-workshop-virtual-lab-updated | Saved ZIP | labs/departmental-workshop/ | 8 | 0 |
| `internet-of-things-virtual-lab` | `97944a9a9fca` | labs/internet-of-things/ | 10 | 6 |
| `python-programming-virtual-lab` | `cda482923bba` | labs/python-programming/ | 20 | 0 |
| `soft-computing-virtual-lab` | `207b1fb292d3` | labs/soft-computing/ | 8 | 0 |
| [virtual-lab-hub](https://github.com/sunnymac/virtual-lab-hub) | [d91ab749596a](https://github.com/sunnymac/virtual-lab-hub/commit/d91ab749596a62ca194c3cef4abbbbb7946c8611a40185974003f140f0ca989e) | ./ | 0 | 0 |

Full source references, sizes, storage literals, hostnames and checksums are in [sources.json](sources.json). GitHub ZIP comments matched the recorded revisions. Original commit history stays in each repository. Direct Git transport failed in this workspace. No external history was imported. A simple scan found no matching private key headers, common GitHub token patterns or AWS access key IDs. This is a limited check. Original code uses MIT. Retain third-party licensing notices.

## Implementation and verification

The platform combines 12 subjects, 255 primary activities and 35 additional exercises or projects. The shared script supplies platform navigation, search, saved activities, dashboard, progress-file exchange and teaching controls. The original lesson engines, file URLs and hash routers remain. The [developer guide](DEVELOPER_GUIDE.md) covers maintenance, data, testing, licensing dependencies, deployment and rollback. The owner approved MIT for original hub, Python and platform code. Preserve the individual notices and third-party runtime terms.

| Check | Status | Evidence |
|---|---|---|
| Source import | Passed | [Import commit](https://github.com/sunnymac/virtual-lab-hub/commit/ccc437f3d1c7421a399df19786a2a4a8316d9554d7ce4a98b49e66caa8f82904). Source archive checksum verified and temporary archive removed from the branch tree. |
| Static entry points | Passed | 135 HTML files had titles, favicons and resolvable static references. Standalone Angular project source excluded. Catalog regeneration and JavaScript syntax checks passed. |
| Inherited tests | Passed | 97 Blockchain assertions, DSA configurations and benchmarks, DBMS and workshop simulator suites, Python simulation defaults and 50 sample programs and traces. |
| Browser layouts | Passed | [First run](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50006033108) found 65 width failures in C++, DSA, IoT and Java. Grids now shrink and wide content scrolls within panels. [Retest](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50006703720) recorded 836 checks and zero issues. Representative views used 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px. Additional activity views used 375 and 1280 px. |
| Browser behavior | Partially verified | [Interaction run](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50006958349) covered search, mobile menu, native DSA steps, reset, teaching, navigation, bookmarks, completion, reload, export, reset confirmation, import, Blockchain quiz, Soft Computing trace, Python execution and SQL invocation. Browser evidence includes before-release screenshots. |
| Java and size | Passed | [Runtime job](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50007435656/job/154148303326) compiled an edited program and returned 861. The runner measured 150,492,033 bytes including runtime and sources, excluding its 2.9 MB shallow .git directory. This is below the [1 GB Pages limit](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Full historical repository size was not measured. |
| Accessibility | Partially verified | Fixed contrast, link underlines, scrollable code focus and a hidden decorative example. [Automated retest](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50008502860) found no matching axe WCAG violations on 28 representative Chromium pages. This does not establish conformance or manual assistive technology coverage. |
| Performance | Partially verified | Median DOMContentLoaded was 20.2 ms for the same 28 local runner pages. No Lighthouse score or real-user speed claim. |
| Legacy links | Passed | The [initial sweep](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50011002758/job/154160353887) passed 265 within five seconds. Fundamentals 17 and Python 3 worked on individual review. The [full retest](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50011428110/job/154161764911) verified 267 of 267 original URLs at 375 px with a longer timeout and one allowed retry. |

## Release and access

[Pull request 1](https://github.com/sunnymac/virtual-lab-hub/pull/1) merged into main. [Release 3468449](https://github.com/sunnymac/virtual-lab-hub/commit/346844921a69344acd9a28b3116ac8c432136771fd5db5d4e0e97eed04e48a22) published [Virtual Lab Hub](https://sunnymac.github.io/virtual-lab-hub/) through GitHub Actions. The [package](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50009512802/job/154158361129) measured 150,389,080 bytes before compression. The initial live check timed out waiting for navigation. The [repeat check](https://github.com/sunnymac/virtual-lab-hub/actions/runs/50009512802/job/154158359770) passed 275 production paths at 375 px with zero reported failures, including the 12 subject homepages, mapped destinations, metadata and navigation. The public Python example produced an average of 60.0, a maximum of 81 and four passes.

At migration, the ten original subject repositories displayed notices and remained unarchived for Pages continuity. The hub retains its address. See [sources](sources.json) for imported revisions and [route map](../config/legacy-routes.json) for complete paths. Each original GitHub project had the branch backup/pre-monorepo-v2. Java and Workshop came from saved packages with no separate GitHub site identified.

| Original site | Backup | Current lab |
|---|---|---|
| `python-programming-virtual-lab` | `backup/pre-monorepo-v2` | [python-programming](https://sunnymac.github.io/virtual-lab-hub/labs/python-programming/) |
| `Fundamentals_of_Programming_Virtual_Lab` | `backup/pre-monorepo-v2` | [fundamentals-of-programming](https://sunnymac.github.io/virtual-lab-hub/labs/fundamentals-of-programming/) |
| `Cpp_Programming_Virtual_Lab` | `backup/pre-monorepo-v2` | [cpp-programming](https://sunnymac.github.io/virtual-lab-hub/labs/cpp-programming/) |
| `data-structures-and-algorithms-virtual-lab` | `backup/pre-monorepo-v2` | [data-structures-and-algorithms](https://sunnymac.github.io/virtual-lab-hub/labs/data-structures-and-algorithms/) |
| `database-management-systems-virtual-lab` | `backup/pre-monorepo-v2` | [database-management-systems](https://sunnymac.github.io/virtual-lab-hub/labs/database-management-systems/) |
| `soft-computing-virtual-lab` | `backup/pre-monorepo-v2` | [soft-computing](https://sunnymac.github.io/virtual-lab-hub/labs/soft-computing/) |
| `android-programming-virtual-lab` | `backup/pre-monorepo-v2` | [android-programming](https://sunnymac.github.io/virtual-lab-hub/labs/android-programming/) |
| `internet-of-things-virtual-lab` | `backup/pre-monorepo-v2` | [internet-of-things](https://sunnymac.github.io/virtual-lab-hub/labs/internet-of-things/) |
| `Cyber_Security_Virtual_Lab` | `backup/pre-monorepo-v2` | [cybersecurity](https://sunnymac.github.io/virtual-lab-hub/labs/cybersecurity/) |
| `blockchain-technology-virtual-lab` | `backup/pre-monorepo-v2` | [blockchain-technology](https://sunnymac.github.io/virtual-lab-hub/labs/blockchain-technology/) |

The old sites forward through their existing vlh-analytics.js entry point, plus assets/lesson.js for standalone Fundamentals lessons. The original first lesson alias still opens index.html#practical-1. JavaScript restrictions or content blockers can leave the original interface visible. Links preserve file names, query strings and fragments on forwarding. An old Python link with both a query and fragment was checked manually. For rollback revert these forwarding commits before reverting the hub and restoring the previous Pages source. Never overwrite shared history.

## Scope and maintenance

The navy and mint theme, shared header, footer, activity picker, responsive layout, favicons, dark mode and search are centralized. Subject toolbars and simulations remain subject-specific. A distinct simulation count is unavailable because several engines share configurations. Browser tests sample interactions and cannot establish that every answer, simulator, keyboard sequence or physical device works. Dashboard progress and Continue Learning use local browser storage. Native quiz scores stay separate from self-assessment. Faculty Mode is a display preference. Production analytics receipt and historical continuity remain unverified, so visitor totals are hidden.

Use the [developer guide](DEVELOPER_GUIDE.md) for theme tokens, navigation, labs, practicals, simulations, search, Faculty Mode, documentation, test commands and rollback. Use [AI instructions](AI_DEVELOPMENT_GUIDE.md) when planning changes. Merge tested updates through a pull request. The main push workflow rebuilds the Java runtime and publishes the filtered site. Check the deployment and live jobs after every release.

## Machine Learning V2 local review

The current public hub and the ten replacement subject addresses in the migration table responded successfully. The ten standalone site roots and 30 historical repository, revision and backup links returned HTTP 404 to an unauthenticated client. Their previous verification is historical. The original addresses remain in the source manifest, imported material and route map for recovery. Most standalone support sections are hidden by the hub. Visible Python contribution, issue and repository links now use the unified repository. Restoring external redirects depends on the legacy hosts. No legacy repository or route was modified.

See the [practical acceptance matrix](../MACHINE-LEARNING-TEST-REPORT.md). The previous static-source workflow, fixed detections and approximate kernel view have been replaced. The Android trailing-dot file was already absent. Local fixes cover text encoding, bookmark fixtures, Windows cleanup and the sidebar progress link. The former count summaries above are historical.

Outstanding release checks include remote CI for these uncommitted changes and production verification. The browser Python runtime still depends on external availability and memory. Caption retrieval covers a small drawing domain only. The optional EfficientDet detector requires separate network downloads and supports COCO categories. Neural caption generation and full linguistic lemmatization are outside the delivered models. After an earlier download timeout, the final platform run invoked SQL successfully and a separate Chrome run returned 42 for an edited SQLite expression. The existing optional localhost API health probe returns 404 on a static server. The optional Buy Me a Coffee link returned 403 to the automated client and remains unconfirmed. No legacy site was changed.

## Operating System pre-release review

The feature branch advanced from f88797a to ed8f816 by fast-forward after a verified local checkpoint. The combined build retains the ML V2 subject, its browser tests, retired-link checks, Python worker and notices. See [local acceptance results and pending release checks](OS-ACCEPTANCE.md). Remote CI for the combined work, physical devices, live Pages URLs and a real Docker installation remain unverified. Keep legacy repositories unchanged.
