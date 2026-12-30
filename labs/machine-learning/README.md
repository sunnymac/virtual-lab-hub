# Machine Learning Virtual Lab

Part of [Virtual Lab Hub](https://github.com/sunnymac/virtual-lab-hub). Developed by [Sanjay Makwana](https://github.com/sunnymac). MIT license.

15 practicals: browser-based JavaScript algorithms, editable source-code examples, quizzes and experiments. Synthetic data only. No extra CDN or API is needed for the new simulations. The shared platform handles theme, bookmarks, navigation and progress.

## Python examples

The examples are separate from the browser simulations. Install Python 3 and create a virtual environment. Install `numpy pandas scipy scikit-learn` with pip. From this directory run `python example-1.py` (or the corresponding number). These are educational examples, not production models. The RBF visualization is a feature-expansion approximation. The vision activity demonstrates threshold filtering of synthetic detection records and template captioning, not trained neural inference; a full image model project requires data, trained models and evaluation.

## Testing

Run `node tests/engine.test.js` from this directory. From the hub root run the official build, static validation and browser test.

## Merged syllabus coverage

Practicals 1–11 retain the original machine-learning sequence. Practicals 12–15 add text preprocessing, PROLOG operators/I/O/lists, family-tree rules and A* search. Seven overlapping practicals were combined rather than duplicated. Python is used for the ML and search examples; PROLOG is used for the two logic-programming examples. Download or copy the examples from each activity. Run the PROLOG examples in SWI-Prolog (`swipl -s example-13.pl`, then `demo.`; `swipl -s example-14.pl`, then `setof(A,ancestor(A,finn),As).`). Browser simulations are targeted demonstrations, not full language interpreters.

## GitHub Pages

The lab uses static files, relative URLs and the hub's shared styles and scripts. No new server or package dependency is needed on GitHub Pages. See the package's `MACHINE-LEARNING-INSTALL.md` for catalogue registration and verification. In a detached copy without the shared platform files, the simulations still use local CSS fallback styling; global navigation, tracking, themes and analytics require the actual hub assets.
