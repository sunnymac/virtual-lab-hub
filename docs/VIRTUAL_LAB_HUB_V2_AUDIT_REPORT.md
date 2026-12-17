# Virtual Lab Hub 2.0 · Development audit

17 December 2026 · [Sanjay Makwana](https://github.com/sunnymac)

## Discovery and preservation

The owner view showed 88 repository names. Ten lab repositories and the hub matched the public directory. Two more lab packages came from saved ZIPs. All eleven GitHub projects were configured to publish from main at root. The backup/pre-monorepo-v2 branches were created and verified zero ahead and zero behind main. The hub development branch is feature/monorepo-v2. Initial inventory preceded any production changes.

| Source | Revision | Target | Primary | Additional |
|---|---|---|---:|---:|
| [Cpp_Programming_Virtual_Lab](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab) | [39a3d738f4c8](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/commit/39a3d738f4c80bfb3abbdc82f6da6b3273fbd1300843ce18c03e445ecdf041b9) | labs/cpp-programming/ | 32 | 5 |
| [Cyber_Security_Virtual_Lab](https://github.com/sunnymac/Cyber_Security_Virtual_Lab) | [9eba67933907](https://github.com/sunnymac/Cyber_Security_Virtual_Lab/commit/9eba67933907dcf81a4c7ed97fa0c4b5ad23c9bdab6191e7b0d47244527ce2cd) | labs/cybersecurity/ | 10 | 0 |
| [Fundamentals_of_Programming_Virtual_Lab](https://github.com/sunnymac/Fundamentals_of_Programming_Virtual_Lab) | [4612fe842462](https://github.com/sunnymac/Fundamentals_of_Programming_Virtual_Lab/commit/4612fe842462b8021a3a001503fd00f3e5aa679272a24fb35cddcd91b9c3e134) | labs/fundamentals-of-programming/ | 57 | 0 |
| Java_Programming_Virtual_Lab_v1.1 | Saved ZIP | labs/java-programming/ | 32 | 4 |
| [android-programming-virtual-lab](https://github.com/sunnymac/android-programming-virtual-lab) | [46ff78628304](https://github.com/sunnymac/android-programming-virtual-lab/commit/46ff7862830487f7ba0679f71ec2dac8a123efa58c06bd653d54571b83234251) | labs/android-programming/ | 23 | 0 |
| [blockchain-technology-virtual-lab](https://github.com/sunnymac/blockchain-technology-virtual-lab) | [4b1f24f3c6ba](https://github.com/sunnymac/blockchain-technology-virtual-lab/commit/4b1f24f3c6ba192ad40a993b409cfbc69eba46e1f1365eca334f2e26c761a5e9) | labs/blockchain-technology/ | 25 | 20 |
| [data-structures-and-algorithms-virtual-lab](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab) | [d288c04fcc2e](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/commit/d288c04fcc2ebc0b138d04af726a4b8b5a65e4b46fbec14db8e2dafdfd125a28) | labs/data-structures-and-algorithms/ | 15 | 0 |
| [database-management-systems-virtual-lab](https://github.com/sunnymac/database-management-systems-virtual-lab) | [028a205fb863](https://github.com/sunnymac/database-management-systems-virtual-lab/commit/028a205fb863ea0894105ef92f6ab68a1edcb673a705deefb02f2a5acbb41f58) | labs/database-management-systems/ | 15 | 0 |
| departmental-workshop-virtual-lab-updated | Saved ZIP | labs/departmental-workshop/ | 8 | 0 |
| [internet-of-things-virtual-lab](https://github.com/sunnymac/internet-of-things-virtual-lab) | [97944a9a9fca](https://github.com/sunnymac/internet-of-things-virtual-lab/commit/97944a9a9fcab637afebb0e234116ebc7af49209d71ef3154e3b8c828ab7ae69) | labs/internet-of-things/ | 10 | 6 |
| [python-programming-virtual-lab](https://github.com/sunnymac/python-programming-virtual-lab) | [cda482923bba](https://github.com/sunnymac/python-programming-virtual-lab/commit/cda482923bba7e2e2541cede793367f11db329aa6f7f3b34198b2caa892a3d4e) | labs/python-programming/ | 20 | 0 |
| [soft-computing-virtual-lab](https://github.com/sunnymac/soft-computing-virtual-lab) | [207b1fb292d3](https://github.com/sunnymac/soft-computing-virtual-lab/commit/207b1fb292d372e24e071e52d82775ad61d1defc38de8a9b8d635a5b471240ab) | labs/soft-computing/ | 8 | 0 |
| [virtual-lab-hub](https://github.com/sunnymac/virtual-lab-hub) | [d91ab749596a](https://github.com/sunnymac/virtual-lab-hub/commit/d91ab749596a62ca194c3cef4abbbbb7946c8611a40185974003f140f0ca989e) | ./ | 0 | 0 |

Full source references, sizes, storage literals, hostnames and checksums are in [sources.json](sources.json). GitHub ZIP comments matched the recorded revisions. Original commit history stays in each repository. Direct Git transport failed in this workspace. No external history was imported. A simple scan found no matching private key headers, common GitHub token patterns or AWS access key IDs. This is a limited check. Preserve notices and review missing license grants before release.

## Implementation and verification

The feature branch combines 12 subjects, 255 primary activities and 35 additional exercises or projects. The shared script supplies platform navigation, search, saved activities, dashboard, progress-file exchange and teaching controls. The original lesson engines, file URLs and hash routers remain. The [developer guide](DEVELOPER_GUIDE.md) covers maintenance, data, testing, licensing dependencies, deployment and rollback. The owner approved MIT for original hub, Python and platform code. Preserve the individual notices and third-party runtime terms.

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
| Legacy links | Partially verified | 267 mapped targets loaded in CI. 128 static redirect files can be generated outside the site. Check live source URLs after release. |
| Production and analytics | Not tested at this checkpoint | See the [main deployment history](https://github.com/sunnymac/virtual-lab-hub/actions) for deployed revisions and live checks. No public totals or guaranteed historical continuity. |

## Release checklist

- [x] Backups, development branch, integration, templates, developer documentation and automated checks.
- [ ] Merge only after current checks pass. Verify the main deployment, final artifact size and live links.
- [ ] Update old sites only after destination verification. Retain original repositories and avoid archiving where it could impair access.
- [ ] Complete manual review of every individual simulation, scientific result, assistive technology flow and external service. Chromium coverage does not establish behavior on all physical devices or other engines.
