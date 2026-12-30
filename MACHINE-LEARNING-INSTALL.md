# Add Machine Learning to Virtual Lab Hub

This is an additive source package, not a replacement for the existing repository. It contains 15 unique practicals. No university names or subject codes are displayed. Original code: MIT, Sanjay Makwana (https://github.com/sunnymac).

## Recommended: GitHub Desktop or a local clone

1. Open/clone `https://github.com/sunnymac/virtual-lab-hub` and create a new branch (e.g. `add-machine-learning`). Keep the existing labs and shared assets.
2. Extract this ZIP into the repository root, merging directories (do **not** delete existing files). The new folder must be `labs/machine-learning/`, not nested under an extra ZIP folder. The icon must be `assets/icons/machine-learning.svg`.
3. Run `python register-machine-learning.py` (Windows: `py register-machine-learning.py`). This previews the new catalogue record using the existing Python lab's format. If correct, run `python register-machine-learning.py --apply`. It appends only one entry and stops on unknown formats. If the script stops, open `config/laboratories.json`, copy the existing Python lab registration, adapt its subject ID and paths to Machine Learning, and review other subject-specific fields. Do not overwrite the entire catalogue. If the metadata schema has changed, adapt the new `lab.json` to match the current starter template before building.
4. Follow the current repository's developer guide to regenerate the catalogue, search index and other generated metadata. If a `package.json` is present, `npm run` lists the exact available build/validation commands. Run the documented build and validation commands, not a guessed command. The local simulation unit test is `node labs/machine-learning/tests/engine.test.js`. Run the hub's own browser tests as well.
5. Review the Git diff: the new folder, icon, catalogue record and generated catalogue/index updates should be the only deployment changes. Check the README count and update the list if not automatically generated (previously reported 12 labs and 255 primary practicals; expected 13 and 270 if unchanged). Preserve all old lab records, shared CSS, workflows, Pages settings and existing URLs.
6. Commit and push the branch, verify the GitHub checks and preview the new lab. Merge only after the checks pass. Expected path with the existing Pages root: `https://sunnymac.github.io/virtual-lab-hub/labs/machine-learning/`.

## If you use GitHub's web upload

Extract the ZIP locally. Upload the `labs/machine-learning` directory into `labs/`, and the icon into `assets/icons/`. Do not upload the ZIP itself expecting it to unpack on GitHub. Register the new lab in `config/laboratories.json` using the same shape as the existing Python lab entry. Regenerate generated catalogue/search metadata via the repository's documented workflow. A browser-only upload without this registration/build may make the direct lab URL work but leave the main catalogue unaware of it. If the repository has no automatic catalogue build, use a local clone or Codespaces to run it.

## Compatibility and limits

- The files use static HTML/CSS/JS and relative paths for GitHub Pages project sites; all 15 simulations run without additional CDN libraries or server APIs. They reference the previously identified hub shared assets, including `../../style.css`, `../../assets/platform.css`, `../../assets/catalog.js`, `../../assets/platform.js`, and `../../assets/analytics.js`.
- Local tests cover the new subject files only. The live repository was not accessible for a fresh checkout, so exact shared-theme appearance, generated catalogue format and integrated global tracking, bookmarks, search, navigation and deployment remain to be verified against the current repository. The registration helper intentionally refuses unfamiliar schema instead of guessing.
- Python/PROLOG code is editable/downloadable but is not executed by the browser. Python examples run in a local environment with NumPy, pandas, SciPy and scikit-learn. PROLOG requires SWI-Prolog. Vision application simulations show synthetic detections and template captioning, not pretrained neural vision inference. The browser SVM RBF feature expansion is an approximation; the Python example uses kernel SVC.
- No changes have been made to the live GitHub repository or website by this package creation.
