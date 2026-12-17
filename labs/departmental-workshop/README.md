# Departmental Workshop Virtual Lab

**Learn · Visualize · Practice**

A free, beginner-friendly Python virtual laboratory developed by **[Sanjay Makwana](https://github.com/sunnymac)** for first-year engineering students. Every lesson starts with a real-life problem, explains the required Python concepts, shows a guided visual execution and provides editable source code.

## Online access

After deployment to GitHub Pages, the intended URL is:

**https://sunnymac.github.io/departmental-workshop-virtual-lab/**

## Practical coverage

| No. | Practical | Hours | Interactive activity |
|---|---|---:|---|
| 1 | Student Grade Calculator | 4 | Marks, running total, percentage, conditional grade decision |
| 2 | Odd and Even Roll Numbers | 2 | Loop through roll numbers and move into two lists |
| 3 | Store Inventory Manager | 4 | List of tuples: add, search, remove and display products |
| 4 | Alphabetical Attendance List | 4 | Original list and case-insensitive sorted copy |
| 5 | Library Book Records with Files | 4 | Read, append, search, import and export a text file |
| 6 | Temperature Conversion Tool | 4 | Trace function calls and Celsius/Fahrenheit/Kelvin conversions |
| 7 | Dictionary Contact Book | 4 | Add, update, search, delete and display key-value pairs |
| 8 | Password Strength Checker | 4 | Character-by-character flag tracing and classroom rule checks |
| | **Total** | **30** | |

All eight prescribed practicals are included in syllabus order. Theory is integrated into the individual practicals; there are no separate theory, projects or faculty worksheet sections.

## Features

- Eight guided practicals with easy explanations, algorithms, flow diagrams, step-by-step visual traces, common mistakes and practice challenges.
- Eight interactive simulators with custom inputs, step controls, replay, speed controls and reset.
- Free Python Playground: edit and run code, provide input lines, download source and load examples from all practicals.
- Eight downloadable Python programs, 24 verified sample runs, 32 MCQs with feedback and 32 viva questions with answers.
- Faculty Mode with larger demonstration text and visible quiz answers. The navigation button explicitly indicates On or Off.
- Quiz choices are left-aligned, full-row clickable and responsive; student answer explanations appear after checking a selected answer.
- Light/dark themes and locally stored progress and notes (when browser storage is available).
- Responsive static site: no accounts, database, server-side execution or paid API.

## Run locally

Extract the ZIP, open `index.html` in your browser to use the lessons, simulations and verified output previews. To enable actual browser Python execution, use GitHub Pages or serve the extracted directory over HTTP:

```bash
python -m http.server 8000
```

Open **http://localhost:8000**. On Windows, `start-lab.bat` provides the same command. Stop the server with Ctrl+C.

The optional Python runtime uses [Pyodide 0.27.7](https://pyodide.org/en/0.27.7/usage/index.html) in a Web Worker, loaded from jsDelivr when Run Python is selected. Internet access is needed for loading the interpreter. Each run starts a fresh worker with temporary files; the Stop button and time limits terminate long runs. If the interpreter cannot load, use the clearly labeled verified sample output, or download the source and run it locally with Python 3.9+:

```bash
python programs/practical-01.py
```

File-handling practical: local Python writes `books.txt` in the current directory; the visual simulator uses an in-memory text buffer with import/export. Browser Python uses a temporary filesystem and permits downloading the generated `books.txt` after a successful run. Simulated records reset on leaving or reloading the page unless exported.

## Upload to GitHub Pages

1. Create a public repository named `departmental-workshop-virtual-lab`.
2. Extract the archive. Upload **the contents** of the extracted directory to the root of the repository, including `index.html`, `assets/`, `programs/`, `README.md`, `LICENSE` and `.nojekyll`.
3. In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. Open the published site when GitHub Pages finishes deployment.

## Educational assumptions

- All five marks are out of 100. Illustrative grade boundaries: A+ ≥ 90%, A ≥ 80%, B ≥ 70%, C ≥ 60%, D ≥ 50%, E ≥ 35%, F otherwise. These are not official university grading rules.
- Attendance ordering uses Python's case-folded Unicode comparison, not a locale-specific collation. The visualization shows sorted positions rather than reproducing Python's internal sorting implementation.
- Contact book uses exact, case-sensitive name keys and imaginary contact numbers. Inventory codes are normalized to uppercase and unique.
- Password exercise uses five simple classroom criteria including minimum length 8 and ASCII character classes. It is not a security audit or guarantee of strong passwords. Use fictional examples, never real credentials.
- Visualizations are JavaScript models of the Python programs, separate from actual execution. They use reasonable input limits. Custom code and real Python output may differ for edge cases, formatting, or modified algorithms.

## Testing

See [tests/TEST_REPORT.md](tests/TEST_REPORT.md). Run `python tests/python_smoke.py`, `node tests/sim.test.js` and optionally `python tests/browser_smoke.py` with Playwright/Chromium installed. The optional browser runtime download and live GitHub Pages deployment could not be verified in the build environment.

## License and contribution

Released under the [MIT License](LICENSE). Educators and students may freely use, adapt and distribute the lab while retaining the license and attribution. Pyodide is a third-party project with its own license and is downloaded separately, not bundled here.

Suggestions, issues and contributions are welcome. If you find the lab useful, please consider giving the repository a star.

**Developed by [Sanjay Makwana](https://github.com/sunnymac)** — [GitHub profile](https://github.com/sunnymac)
