# Machine Learning V2 · pre-release audit

Reviewed in the existing Virtual Lab Hub checkout on `feature/ml-lab-v2` from `f88797a`. The working tree was clean before implementation. The local tracking backup `origin/backup/pre-monorepo-v2` resolved to commit `d91ab74`. The read-only GitHub API showed main CI completed successfully for the baseline. This report covers uncommitted local changes only. New remote CI, production deployment, legacy-host forwarding and physical device testing remain unverified.

## Release assessment

**Ready for maintainer review.** All 15 ML practicals passed locally. No blocking defect was found in the candidate package. Remote pull-request CI and live verification remain outstanding. The release workflow deploys only after a push to main. Its separate published-bookmarks job targets the old monorepo branch. Neither publication nor any change to a legacy service was performed.

The audit corrected three simulation and interpreter edge cases. Reject now catches a blank selected category in Practical 1 and the missing count includes that category. Practical 13 retains output produced before a failed goal. Practical 15 pauses and prevents interaction with the previous board when the new grid size is invalid. Regression tests cover recovery. The Python lab’s visible support links now point to the hub. Static validation checks case-sensitive paths and compares the full generated catalogue against the enabled subject files. Shell scripts use LF on Windows and Linux.

## Preview

Run `python -m http.server 8000 --bind 127.0.0.1 --directory ..` from the repository root. Open the [hub](http://127.0.0.1:8000/virtual-lab-hub/) and [Machine Learning](http://127.0.0.1:8000/virtual-lab-hub/labs/machine-learning/). A local preview on this port was verified by following the hub link, opening Practical 4 with Enter, toggling bookmark and completion, refreshing and checking Dashboard. Use Ctrl+C to stop a foreground preview.

## Acceptance by practical

Each activity has one stable numbered page. The code column records real browser execution, with a changed program or facts. Desktop and mobile indicate Playwright viewport checks in Chromium and Firefox. Python scientific execution used installed Chrome. The optional neural photo detector was tested in Chrome. Q, V and T are quiz, viva and independent task counts.

| # | Practical | Experiment | Computation verified | Code | Q | V | T | Desktop | Mobile | Main limit |
|---|---|---|---|---|---:|---:|---:|---|---|---|
| 1 | Python for Machine Learning | Clean, split, encode, scale, plot | One duplicate and one missing feature, alternate split and CSV access | Python pass, PNG | 10 | 5 | 2 | Pass | Pass | Two numeric features and optional category |
| 2 | Linear and multiple linear regression | Manual line, least squares, gradient descent | Prediction 13, slopes 2 and 3, one-step loss | Python pass | 10 | 5 | 2 | Pass | Pass | Holdout needs at least six rows |
| 3 | Logistic regression | Sigmoid, loss, cutoff and confusion | Cutoffs 0 and 1 change FP and TP as expected | Python pass | 10 | 5 | 2 | Pass | Pass | Binary training metrics |
| 4 | Support vector machine | Linear, polynomial and RBF dual training | Ring and XOR decisions, dual constraints and supports | Python pass | 10 | 5 | 2 | Pass | Pass | SMO capped at 250 sweeps |
| 5 | K-nearest neighbours | Query, neighbour distances, regions, votes | Exact-match weighting, ties and opposite query labels | Python pass | 10 | 5 | 2 | Pass | Pass | Training self-matches possible |
| 6 | Cross-validation and ROC | Holdout, K-fold, stratified, leave-one-out | Fold subsets, FPR and known AUC 0.75, ties 0.5 | Python pass | 10 | 5 | 2 | Pass | Pass | Each training fold needs both classes |
| 7 | Backpropagation neural network | Activations, gradients, step, train, pause and stop | Weight update equation, XOR labels and loss below 0.03 after 500 epochs | Python pass | 10 | 5 | 2 | Pass | Pass | Up to two hidden layers of seven units |
| 8 | Ensemble learning | Bagging, forest, AdaBoost and stacking | Votes, single tree comparison and out-of-fold row separation | Python pass | 10 | 5 | 2 | Pass | Pass | Small stratified holdout, variable timing |
| 9 | K-means and hierarchical clustering | Centroid steps, elbow, silhouette, merge tree | Inertia 6, first merge height 1, all four linkages and invalid Ward metric | Python pass | 10 | 5 | 2 | Pass | Pass | Up to six clusters, tied cuts follow merge order |
| 10 | PCA and LDA | Scaling, scatter, projection and reconstruction | PC1 share 0.8848 and rank-one share 1, LDA scatter | Python pass | 10 | 5 | 2 | Pass | Pass | Two dimensions reduced to one |
| 11 | Machine learning applications | Cosine ranking, Naive Bayes, caption retrieval, shape and photo detectors | Ranked scores, changed sentiment, uploaded square at (32,41) with 48 × 48 box and EfficientDet clock score 0.9102 | Python pass | 10 | 5 | 2 | Pass | Pass | Six drawing captions, optional photo detector requires network |
| 12 | Natural language processing and text preprocessing | Words, stems, lemmas, n-grams, counts and TF-IDF | mice → mouse and three bigrams across two sentences | Python pass | 10 | 5 | 2 | Pass | Pass | Small English dictionary, heuristic segmentation |
| 13 | PROLOG operators, input/output and lists | Consult, input stream, binding and backtracking | Edited price, read/write, mod, member, append splits, recursion and zero divisor | PROLOG pass | 10 | 5 | 2 | Pass | Pass | Pre-entered input terms |
| 14 | Family tree using PROLOG | Editable facts, recursive queries and parent graph | Three ancestors, new grandchild, no solution and recursion limit | PROLOG pass | 10 | 5 | 2 | Pass | Pass | Up to 40 parent edges and 50 answers |
| 15 | A* search algorithm | Editable grid, frontier, costs and playback | Cost 10, weighted detour cost 4, Dijkstra parity, blocked goal region | Python pass | 10 | 5 | 2 | Pass | Pass | Four-way movement, 3–10 cells per side |

The 150 distinct questions have three options, one key and an explanation each. Reviewed the stated answers against the calculations, rules and examples. Browser tests deliberately selected one incorrect answer and nine correct per practical, checked 9/10, revisited each explanation, retried for 10/10 and reset. The automated scoring check uses the authored keys and does not substitute for independent faculty review. Tests opened all 75 viva answers with the keyboard and compared all 46 guided steps and 30 independent tasks with the authored text. The tasks were reviewed against the available controls and examples. Open-ended student solutions were not exhaustively evaluated.

## Commands and results

Python 3.13, Node 24.13.0, Playwright 1.56.0 and axe-core 4.10.3 on Windows. The project path was served from the repository parent. Dependency installations, screenshots, archives and the package tree stayed outside the source checkout.

| Local check | Observed result |
|---|---|
| `python scripts/build.py` twice | All 820 working files stayed byte-identical. With pending changes, the CI diff gate was reproduced using `git diff --exit-code --no-index` between before/after copies of the 165 generated targets. Exit 0. |
| Catalogue, indexes and statistics | 13 enabled subjects, 270 primary and 35 supplementary records. One ML registration, 15 unchanged IDs and URLs. Parsed catalogues for the other 12 subjects matched the baseline. Search and dashboard derive totals from this catalogue. |
| `python tests/validate.py` | Exit 0. All 151 HTML files passed local path, title and icon checks. JavaScript and module syntax, inherited simulation checks, ML numerical assertions, assessment structure, 267 route targets and all 50 Python program and trace fixtures passed. |
| `python tests/browser.py` | Exit 0. All 884 viewport checks passed across the hub and 305 activities. Search, menu, direct navigation, theme, teaching mode, bookmarks, completion, reload, export, reset, import, quizzes, DSA stepping and Soft Computing tracing passed. Python printed average 60, highest 81 and four passes. SQL was enabled and invoked. A separate edited SQLite query returned 42. |
| `python tests/ml_browser.py --axe <axe.min.js>` and `--firefox` | Both runs passed all 15 practicals, known results, invalid inputs, boundaries, resets, quiz and viva checks, keyboard, teaching, bookmarks, search and dashboard. Each engine checked 146 practical views across 10 widths, including both themes. Chromium reported zero serious or critical axe findings. No ML console errors, failed requests or uncaught page errors. |
| `python tests/ml_browser.py --chrome --python --vision` | All 13 Python examples and edits ran. Verified version numbers, CSV insertion, plot, stderr, traceback, download, stop and recovery to 42. EfficientDet identified the clock at (57,8) with a 196 × 192 box and 0.9102 score, suppressed it at threshold 1 and detected it again after upload. Its CPU delegate emitted one initialization INFO message. Both PROLOG workspaces were tested in Chromium and Firefox. |
| Accessibility workflow run locally | Zero axe violations on 30 representative pages. All 267 mapped destinations loaded. The shared underline fix cleared the earlier C++ and Java sidebar findings. |
| Linux compatibility | Emulated Alpine Linux i686, Python 3.12.16 and Node 22.24.0 ran the build, HTML and catalogue validation, route checks and ML V2 numerical and assessment tests against an LF snapshot. Browser automation and the full inherited test suite ran on Windows. Ubuntu 24.04 hosted CI remains unverified. |
| Java and Pages package | The workflow installer passed in a temporary Git Bash checkout with java-web 0.1.3, corresponding source b875737 and license files. A local copy of the filtered Pages tree with the same pinned runtime, source, notices and .nojekyll totalled 151,016,879 bytes, below the 1 GB gate. Edited Java compiled to 861. Packaged PROLOG ran. |
| Packaged browser sweep | 333 distinct paths at 375 px passed the workflow metadata, routing, page error, HTTP and overflow checks using a local browser hostname under /virtual-lab-hub/. This includes all catalogue destinations plus mapped routes. The loopback-only Java session and SQL health probes return 404 on a plain local static server. Both browser fallbacks worked. |
| Working tree and notices | Reviewed tracked changes and new files. `git diff --check` passed. No new binaries, case collisions, invalid Windows paths, credentials, local user paths, caches or installed dependencies in the proposed change. The Tau modules and BSD notice match the pinned package byte for byte. |

The ten widths were 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 pixels. These are browser viewport tests. Physical phones and Safari were outside this run. The Python and optional vision tests need network access and sufficient memory. Cold downloads can time out. The offline ML suite runs in the verify job.

### Link and release limitations

All 210 relative Markdown links resolved locally, as did the 36 static ML module imports. All 41 distinct public HTTPS links in the changed Markdown files returned HTTP 200 after corrections. The existing optional Buy Me a Coffee link in the Python lab returned 403 to the automated client, so its availability remains unconfirmed. No expired repository links were visible in the landing-page sweep. Source-only documentation links in packaged notices and the ML README now use the public repository.

Ten old standalone site roots and 30 old repository, revision and backup links returned HTTP 404 anonymously. Historical identifiers and original addresses remain available in the [migration audit](docs/VIRTUAL_LAB_HUB_V2_AUDIT_REPORT.md), [source records](docs/sources.json) and [route map](config/legacy-routes.json). Imported standalone documentation may still reference these hosts. All 267 mapped local destinations worked. Restoring externally hosted bookmarks requires separate access and authorization.

## Implementation and dependencies

The previous simulation lived below explanatory text, and its copy-only editor and single-question check had no execution path. The new practical switcher starts with a functioning experiment or PROLOG session. Shared route, dashboard, progress and faculty behavior remain authoritative. The subject modules render from original local data. Browser-side code executes in disposable workers, separated from the ML page by a sandboxed frame. Scope, limits and third-party sources are recorded in the [subject README](labs/machine-learning/README.md) and [dependency notices](THIRD_PARTY_NOTICES.md).

The shared worker uses Pyodide 0.27.6. Executed NumPy 2.0.2, pandas 2.2.3, SciPy 1.14.1, scikit-learn 1.6.1 and Matplotlib 3.8.4. Locally vendored Tau Prolog 0.3.4 core, lists and license total 372,535 bytes. MediaPipe Tasks Vision 0.10.21 and [Google EfficientDet Lite0](https://developers.google.com/edge/mediapipe/solutions/vision/object_detector) load only on request. The [quantized ViT-GPT2 files](https://huggingface.co/Xenova/vit-gpt2-image-captioning/tree/54b5f170491daa4e6700792378121a38435edafe/onnx) alone would require roughly 283 MB for the encoder and merged decoder. The delivered drawing captioner instead performs nearest-caption retrieval on computed features. General photographic caption generation remains unsupported. The Python reference is a runnable small shape recognition and lookup model.

Working tree excluding Git grew from 6,442,605 to approximately 6.93 MB, about 0.49 MB added. Runtime weights and scientific wheels are absent from the checkout.

## Changed files

- Hub and maintenance — `.gitattributes`, `.github/workflows/stage-vlh.yml`, `AGENTS.md`, `CHANGELOG.md`, `README.md`, `THIRD_PARTY_NOTICES.md`, `MACHINE-LEARNING-INSTALL.md`, `MACHINE-LEARNING-TEST-REPORT.md`, `docs/DEVELOPER_GUIDE.md`, `docs/VIRTUAL_LAB_HUB_V2_AUDIT_REPORT.md`, `docs/ML-V2-PROGRESS.md`.
- Shared files — generated `assets/catalog.js`, `assets/platform.css`, `scripts/{build,create,redirects}.py`, `tests/{browser,validate,ml_browser}.py`, `labs/python-programming/assets/{app,worker}.js` and `labs/python-programming/tests/verify.py`.
- Under `labs/machine-learning/` — `README.md`, `index.html`, `practical-1.html` through `practical-15.html`, `lab.json`, `lab.css`, `guide.txt`, `questions.txt`, `engine.js`, `simulation.js`, `logic-worker.js`, `detector.js`, `{lesson,ui,studio,assessment,data,plot,basics,svm,models,advanced,applications,photos,search}.mjs`, `example-{1,4,7,8,11,12}.py`, `example-{13,14}.pl`, `tau/{core.js,lists.js,LICENSE}` and `tests/v2.test.js`.

The scan checked filenames, conflict markers, private key headers, common provider tokens, authenticated URLs, password assignments and personal filesystem paths in the proposed change. This review covers the current files only.

The diff has 48 tracked files with content changes and 24 new files, all unstaged. Git on Windows can also report `labs/java-programming/{start-lab.sh,scripts/install-browser-runtime.sh}` after the LF checkout correction. Their Git object IDs match the index and their contents have no diff.

Android resource `r.r.` was already removed by f828b3b. Existing Android files were preserved. The Windows changes make text encoding explicit and restore the original working directory before removing test fixtures. Bookmark expectations now check both count and exact seeded identifiers.
