# Test report — Machine Learning add-on

## Passed
- Node.js unit tests for regression (including two-predictor regression), classification, validation, backpropagation, ensemble, clustering, dimensionality reduction, NLP, list operations, family query and A* algorithms.
- Chromium isolated DOM tests at 1280px and 375px: all 15 activities produced results; quizzes and reset controls worked, no JS exceptions or horizontal page overflow. Also checked both regression modes, four application modes, division-by-zero handling and an unreachable search grid. Local browser HTTP navigation was blocked by the execution environment; tests injected the actual subject HTML/CSS/JS instead, without the hub’s unavailable shared assets.
- All 13 Python examples executed locally, including the interactive NLP example with sample input.
- Metadata: 15 unique IDs, one page per activity, local assets/relative links, no duplicate HTML IDs; source download paths exist.
- Registration dry-run logic, duplicate detection and unknown-field rejection passed representative fixture tests (not the actual repository).

## Not verified
- Actual GitHub build, deployment and integration with the live hub: a fresh repository checkout was unavailable. Global catalogue schema, search, bookmarks, progress, navigation and exact theme parity must be checked after merging into a branch.
- SWI-Prolog execution: runtime not installed in the test environment. Two actual PROLOG examples are provided; targeted browser demonstrations were tested.
- Vision inference: activities explicitly use synthetic detection data and template captions, not pretrained image models.

No existing repository files were deleted or modified remotely.
