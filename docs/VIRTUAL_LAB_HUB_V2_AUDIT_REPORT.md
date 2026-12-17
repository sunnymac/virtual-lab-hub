# Virtual Lab Hub 2.0 · Development audit

17 December 2026 · [Sanjay Makwana](https://github.com/sunnymac)

## Discovery and preservation

The owner view showed 88 repository names. Ten lab repositories and the hub matched the public directory. Two more lab packages came from saved ZIPs. All eleven GitHub projects were configured to publish from main at root. The backup/pre-monorepo-v2 branches were created and verified zero ahead and zero behind main. The hub development branch is feature/monorepo-v2. No changes to production or legacy sites at this checkpoint.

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

## Implementation and evidence

The working tree contains 12 subject snapshots, 255 primary activities and 35 extras. Shared navigation, catalog, progress, teaching preference, search and display settings use the original navy and mint identity. Subject-specific HTML, JavaScript and media remain in their folders. The central styles extend to lesson panels and editors. See [maintenance guide](DEVELOPER_GUIDE.md) for storage, dependencies, analytics, rollback and extension steps.

| Check | Status | Observation |
|---|---|---|
| Public desktop baseline | Partially verified | Hub plus ten homepages opened. Screenshots retained in the discovery archive. |
| Local HTML references and metadata | Passed | 135 HTML entry files, zero missing static files, title tags or icon links. Separate Angular demo source excluded. |
| Search catalog | Passed | Twelve subject files parsed, 290 unique within-subject identifiers and existing local entry files. |
| Syntax and inherited tests | Passed | JavaScript syntax, 97 Blockchain assertions, DSA simulator configurations and examples, DBMS and Workshop tests, Python simulation defaults and 50 Python sample traces. |
| Staged legacy maps | Partially verified | 267 URL entries map to existing local files or directories. 128 redirect files generated outside the site. Browser fragments still require validation. |
| Runtime, responsive and accessibility | Blocked | Local Chromium executable missing. Keyboard, contrast, direct hash navigation, mobile overflow, storage interaction and all individual simulations still require browser checks. |
| Java browser JVM | Not tested | Original package omits its runtime. Runtime installation, license review and execution tests required. |
| Analytics and performance | Not tested | No reliable totals, production timings or Lighthouse scores recorded. |
| Deployment | Blocked | No verified release commit, published size or production acceptance. No redirects enabled and no archives made. |

## Remaining gates

- [x] Public and authenticated inventory, backup comparisons and development branch.
- [x] Consolidated working source, core shared features, initial documentation and static QA.
- [ ] Browser evidence, individual simulation inventory, algorithm and quiz checks, after screenshots, external dependency and licensing review.
- [ ] Confirm Pages limits with the complete runtime, pass required checks and review changes.
- [ ] Verify deployment and legacy destinations before updating redirects, notices or archival status.

The original desktop screenshots and this checkpoint do not establish visual parity. Track further issues and their retest outcomes before releasing.
