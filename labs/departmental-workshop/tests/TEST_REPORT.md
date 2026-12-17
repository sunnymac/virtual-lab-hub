# Test report

## Passed checks

- All eight standalone Python scripts compiled; all 24 sample executions completed successfully in separate temporary directories and exactly matched their saved outputs.
- 66 simulator assertions passed, covering each defined action and edge cases: grade thresholds and invalid marks, odd/even classification, duplicate inventory identifiers and missing records, stable case-folded ordering, book append and search, all six unit conversion directions, absolute-zero rejection, contact update/delete/validation, and password rule flags.
- 20 interface routes passed in headless Chromium with in-memory HTML, CSS and JavaScript. Tests checked the guided lessons and free simulations, previous/next step controls, quizzes, sample output switching, stateful inventory and file actions, themes, Faculty Mode, progress controls, and playground example selection. No page errors were reported during these checks.
- JavaScript syntax checks passed for data, application, simulator and Python worker.

- Quiz layout regression checks passed for all eight practicals at desktop (1366 px) and mobile (390 px) widths in both themes (32 combinations). Radio sizing/alignment, submission and answer-key visibility were checked. The existing 20 route, 66 simulator and 24 Python sample tests were rerun successfully.

## Limitations

- Browser tests injected the static website into an in-memory page rather than testing a deployed origin. LocalStorage persistence across reloads and live GitHub Pages deployment were not verified.
- CDN DNS access was unavailable. Actual Pyodide/WebAssembly execution and browser-generated file download from the Python worker were not end-to-end verified. All bundled programs were tested directly using CPython. Visual simulations and saved sample output do not depend on this external engine.
- File import/export UI was implemented but not tested in the browser smoke script; core text-buffer actions were tested.
- This is a teaching tool, not a password security assessment or official grade calculator.
