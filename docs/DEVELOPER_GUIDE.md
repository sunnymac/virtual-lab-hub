# Developer and release guide

## Structure and editing

The site runs as ordinary static files under /virtual-lab-hub/. Serve the parent directory on loopback for project-path testing. Shared scripts derive the root from their own URL. The assets directory holds the shared catalog, platform code, subject styling, icons and analytics. scripts/build.py reads config/laboratories.json and labs/*/lab.json. It regenerates the landing pages, activity metadata, monogram icons and assets/catalog.js. Edit templates/hero.html for the original illustration. Maintain the four top-level page layouts in the builder and platform.js.

Use platform.css to change the navy #102b4e and mint #86e3d5 identity, --vh-* tokens, system type, 16 px card radius and spacing. The platform menu collapses at 840 px. Use visible keyboard focus, labelled controls, a live output region, sufficient contrast and a reset action. Keep wide tables and code scrollable within their panel. Use the existing native subject toolbar for lesson-specific navigation. The shared shell adds hub navigation, the activity picker, progress controls and the footer. Subject engines live under their lab folder. Preserve their element IDs and load order.

## Add content

Run `python3 scripts/create.py numerical-methods "Numerical Methods"` once for a new subject. Replace the sample metadata and example. Duplicate templates/activity.html at the subject root, replace SLUG and TITLE, and add an items record with stable string id, title, description, keywords, extra boolean and path. Use a local HTML filename or register a hash with the subject router. Never reuse a deleted id. Choose a unique short mark. Add a subject README and license. Run the build and both tests. The activity example includes labelled input, output, a resettable calculation, example code and a nested quiz. Use textContent for user data. Use a dedicated worker for a real interpreter and label any examples that do not run. Verify invalid input and numeric boundaries.

For teaching, use the shared toggle. The adapter forwards to existing native buttons #faculty, #mode or #present. For a new demonstration expose a labelled native control and reflect its state on body.faculty. It is a presentation aid. Keyboard users must reach the teaching controls and return to student mode. Search matches normalized subject and lesson terms from the catalog. Update descriptions and keywords in lab.json and rebuild.

## Progress and privacy

The origin-local keys vlh:v2:preferences and vlh:v2:progress hold display options and a version 2 record. The exported record has unique arrays done, saved, recent, visited and migrated. Entries use subject:activity strings. Import validates known IDs, caps input at 1 MB and merges after confirmation. Reset clears the dashboard after confirmation and retains the migration markers. Legacy records are read on first encounter and left in place. The shared check mark records independent self-assessment. Native completions are observed on clicks. Dashboard changes do not rewrite native quiz records or individual lesson scores. Same-origin storage is necessary. A different device, private window, custom domain or cleared storage can prevent recovery. The original hub theme is used when available.

GoatCounter retains the existing account. Only production sends path events, without arbitrary query or fragment text. Historical lab paths and new paths differ. No public totals are displayed. Confirm receipt on the service before reporting statistics.

## Verification and releases

Run the README commands and `python3 -m pip install playwright==1.56.0`, `python3 -m playwright install chromium`, then `python3 tests/browser.py`. Evidence contains screenshots and width measurements. Inspect keyboard order, contrast, animation, answer visibility, zoom, touchscreen input and worker output manually. Use the browser network panel to diagnose unavailable CDN scripts. For Java read the runtime section in THIRD_PARTY_NOTICES.md and run the installer under labs/java-programming/scripts only in a clean build tree after license review. Verify real compilation before release. Rebuild if metadata is stale. For blank pages check relative script paths and browser errors. Never clear all browser storage to troubleshoot.

Update CHANGELOG.md and the audit. Validate each backup against docs/sources.json and compare latest main before opening a pull request. Include all generated files. The original Pages source is main at the repository root. Confirm the published tree size and required runtimes, run checks, merge through normal GitHub controls and inspect Pages deployment status. Verify each direct URL and legacy target in production. Run `python3 scripts/redirects.py` for staged redirects in a sibling directory. Test them on a separate preview origin including queries and hashes before updating legacy sites. Add a migration notice in each original README. Retain the old sites whenever destinations fail. Keep redirect hosts active.

For rollback restore any changed legacy serving files first, using reviewed revert commits. Revert the hub merge via pull request and verify the original routes and deployment. Compare against backup/pre-monorepo-v2. Never reset a shared branch or overwrite history.

## Pages workflow for 2.0

Use GitHub Actions as the Pages source for the unified site. The original branch-root configuration is the fallback for the original snapshot only. The workflow in .github/workflows/stage-vlh.yml supersedes standalone deployment instructions in imported READMEs. It uses three read-only checks on Ubuntu 24.04, then creates a static Pages artifact. The package includes the Java runtime, corresponding source and notices. Only a push on main can deploy it. The deployment job has Pages and OIDC permissions only. Its live verification checks the published subject links, metadata, browser exceptions and mobile widths. Use the run summary to retrieve the browser-evidence and accessibility artifacts within seven days.

For rollback to the pre-migration platform, revert the release via a reviewed pull request, verify its comparison with backup/pre-monorepo-v2, then restore the original main / (root) Pages source. If an earlier 2.0 release is needed, revert just the failing change and let the workflow retest. Do not restore the one-time import job. Root labs.js, labs.json, script.js and vlh-analytics.js are original compatibility files and are excluded from the Pages artifact. Edit config/laboratories.json and each subject's lab.json instead.

## A repeatable lab review

1. Inspect the nearest existing subject and the shared shell before creating a new slug. Run the scaffold once for new subjects only. Keep explanations alongside the practical. Use the platform toolbar and tokens and omit institution names and course codes. Derive directory totals from enabled metadata and item flags.
2. Design an observable experiment. Write down one known answer, one boundary, an invalid case and a parameter change that should alter the output. Keep numerical functions independent of drawing code. Use labelled fields, a visible reset, keyboard controls, a textual result and a table for plotted data. Include a worked procedure, independent tasks, a quiz with explanations and an oral check.
3. Prefer shared interpreter infrastructure. The Python worker in `labs/python-programming/assets/worker.js` supports the original trace API plus opt-in package discovery, CSV text and PNG capture for ML. See `labs/machine-learning/studio.mjs` for a sandboxed transport, termination and editing controls. Reuse the runner before adding another runtime. Verify the edited program, package versions, bad syntax, stop and subsequent recovery in a real browser. Keep uploaded data local and render user text safely.
4. Preserve IDs, progress and bookmarks. Use portable filenames and explicit UTF-8 text I/O. Run the build twice, review generated files, and validate from a fresh working directory. Derive test counts from the catalogue or the exact records created in the test. Do not include test evidence, installed packages or caches in the site tree.
5. With Python 3.11+ and Node 22.13+, run the following from the repository root. Use `python3` where that is the interpreter name. Keep Playwright and axe outside the project. Test the parent-directory preview at `/virtual-lab-hub/`.

```sh
python scripts/build.py
python tests/validate.py
python -m pip install playwright==1.56.0
python -m playwright install chromium firefox
python tests/browser.py
python tests/ml_browser.py
python tests/ml_browser.py --firefox
python tests/ml_browser.py --python
```

The last command uses the real CDN and may take several minutes. Add `--chrome` to target an installed Google Chrome. Run `python tests/ml_browser.py --chrome --vision --only 11` to verify the optional detector download, inference, cutoff and upload. Use `--only 1 7 15` for focused checks and `--axe PATH_TO_AXE_MIN_JS` with axe-core 4.10.3 for serious/critical WCAG checks. Set `VLH_EVIDENCE` to send the platform screenshots to a separate directory. The ML tests use the same project prefix, viewport range and Playwright dependency as the hub. The offline ML suite runs in the verify job. Recheck network runtimes separately before release.

The validator checks path case against directory entries even on Windows. Keep Bash scripts on LF as specified in `.gitattributes`. For an uncommitted release candidate, compare a before-and-after copy of generated outputs so that intentional changes remain visible in the working tree. CI still requires a clean diff after generation.

Keep the audit current. Check published size with runtime licenses and sources included. Local test success is distinct from remote CI and live Pages verification. Keep final Git and publication decisions with the maintainer.

## Operating System and reusable Linux workspace

For a clean checkout run `python scripts/build.py`, `python scripts/os_runtime.py`, then `python scripts/preview.py`. Open [the project prefix](http://127.0.0.1:8000/virtual-lab-hub/). The preview also accepts root URLs. It exposes the public tree on loopback only. Large generated guest assets and local build caches are ignored. A production artifact must use `python scripts/os_runtime.py --sources` before copying labs. The Pages job does this automatically. The normal metadata build stays offline.

Keep algorithm functions in `engines.mjs` independent of the DOM and terminal. The matching C programs read a mode and whitespace-delimited data. Test both implementations with independently worked inputs. Update `lab.json`, the practical HTML headings, `content.mjs`, and the relevant entries in `shell.mjs` or `algorithms.mjs` together. Rebuild the catalog. See [the runtime guide](../labs/operating-system/README.md) for sources and recovery.

Future labs can mount the existing workspace once per document with a module import from `../operating-system/workspace.mjs`. Include the scoped lab styles, isolate the supplied IDs, call `workspace(host)` and give the returned controller an example with `example(filename, source, pipeSeparatedArguments, stdin)`. Update `inputs(argumentsText, stdin)` to change data without replacing code. Call `paint()` on reveal. The worker resolves its assets relative to its module URL. Resolve the terminal stylesheet against import.meta.url too. Avoid new copies of the guest, host mounts or relay connections. Benchmark startup and test the content and filesystem boundaries for each new use.

From the root run `python tests/validate.py`, `python tests/browser.py`, `python tests/os_linux.py` and `python tests/os_browser.py` with the workflow’s Python Playwright and Chromium versions. Node tests are included in validation. Never substitute a precomputed terminal transcript when the runtime is unavailable.

For a second browser run `python tests/os_browser.py --firefox` after installing the Playwright Firefox build. To check Java on the same preview, copy the complete verified runtime directory from a clean build into an absent `labs/java-programming/runtime/` directory, including its source archive and notices. This generated directory is ignored by Git. Keep the Java installer in the clean build step.

Test redirect edits in an isolated checkout. Serve the review tree and the public tree on separate loopback ports and use the workflow’s full bookmark assertions with local origins. Check directory and explicit `index.html` addresses separately because both load the same redirect file. Never publish the review tree with the hub.
