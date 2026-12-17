<!-- VIRTUAL-LAB-HUB-README v2 -->
<div align="center">

<a href="https://sunnymac.github.io/database-management-systems-virtual-lab/"><img src="assets/readme-banner.svg" width="900" alt="Database Management Systems Virtual Lab — Virtual Lab Hub" /></a>

# Database Management Systems Virtual Lab

**Develop an understanding of relational data, database design and query-based problem solving.**

A free, browser-based educational resource in the [Virtual Lab Hub](https://sunnymac.github.io/virtual-lab-hub/) initiative.

[![Launch Virtual Lab](https://img.shields.io/badge/Launch-Virtual%20Lab-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/database-management-systems-virtual-lab/)
[![Explore All Virtual Labs](https://img.shields.io/badge/Explore-All%20Virtual%20Labs-2563EB?style=for-the-badge)](https://sunnymac.github.io/virtual-lab-hub/)
[![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/database-management-systems-virtual-lab)

![Access Free](https://img.shields.io/badge/Access-Free-16A34A?style=flat-square)
![Platform Web](https://img.shields.io/badge/Platform-Web-0891B2?style=flat-square)
[![Stars](https://img.shields.io/github/stars/sunnymac/database-management-systems-virtual-lab?style=flat-square&color=E3A008)](https://github.com/sunnymac/database-management-systems-virtual-lab/stargazers)
[![Forks](https://img.shields.io/github/forks/sunnymac/database-management-systems-virtual-lab?style=flat-square&color=7C3AED)](https://github.com/sunnymac/database-management-systems-virtual-lab/forks)
[![Last commit](https://img.shields.io/github/last-commit/sunnymac/database-management-systems-virtual-lab?style=flat-square&color=0F766E)](https://github.com/sunnymac/database-management-systems-virtual-lab/commits)
[![Issues](https://img.shields.io/github/issues/sunnymac/database-management-systems-virtual-lab?style=flat-square&color=2563EB)](https://github.com/sunnymac/database-management-systems-virtual-lab/issues)
[![License](https://img.shields.io/github/license/sunnymac/database-management-systems-virtual-lab?style=flat-square)](https://github.com/sunnymac/database-management-systems-virtual-lab)

**[About](#about-the-lab) · [Practicals](#practicals--experiments) · [Getting Started](#getting-started) · [Other Labs](#explore-more-virtual-labs) · [Creator](#creator--academic-credit) · [Support](#support-this-initiative)**

</div>

---

## About the Lab

Database Management Systems Virtual Lab is part of an independent educational initiative created and maintained by **[Sanjay Makwana](https://github.com/sunnymac)**. It focuses on relational databases, SQL, queries and database design. The aim is to connect classroom concepts with practical understanding and encourage independent learning.

<table>
<tr><td align="center" width="33%"><strong>Learn</strong><br/>Build conceptual understanding</td><td align="center" width="33%"><strong>Experiment</strong><br/>Explore practical activities</td><td align="center" width="33%"><strong>Practice</strong><br/>Reinforce learning at your pace</td></tr>
</table>

## The Learning Experience

<table>
<tr><td width="50%" valign="top"><h3>Step-by-Step Learning</h3>Work through the explanations and examples available in the laboratory.</td><td width="50%" valign="top"><h3>Interactive Exploration</h3>Try the available hands-on activities, simulations or demonstrations.</td></tr>
<tr><td valign="top"><h3>Independent Practice</h3>Revisit practicals and use the exercises and knowledge checks where provided.</td><td valign="top"><h3>Faculty Mode</h3>Where available, use Faculty Mode to support classroom demonstrations and guided learning.</td></tr>
</table>

## Practicals & Experiments

The live laboratory contains the current practical directory, instructions and available activities. Select a practical to begin exploring the subject.

[![Browse Practical Directory](https://img.shields.io/badge/Browse-Practical%20Directory-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/database-management-systems-virtual-lab/)

### Detailed lab documentation

# Database Management Systems Virtual Lab

**Learn · Query · Visualize · Practice**

An open educational resource developed by **[Sanjay Makwana](https://github.com/sunnymac)** for engineering students learning database management systems. Designed for self-learning and classroom demonstrations.

## Features

- 15 syllabus-aligned practicals (2 hours each), with aims, real-life scenarios, simple explanations, procedures, editable examples, challenges and viva preparation.
- 67 verified SQLite examples, including intentional constraint errors and transaction rollback.
- Real SQL Playground: create tables, execute queries, inspect tables and views, reset the database and export query results as CSV.
- 23 parameter-driven visual simulations, with next/previous, play/pause, speed controls and execution history.
- 45 self-check MCQs and 45 viva questions with explanations.
- 32 SQL downloads (15 SQLite practical scripts, 15 Oracle practical scripts and two setup scripts).
- Faculty Mode, light/dark themes, local progress and notes.
- No projects, faculty worksheets, login or database service required for the hosted site.

## Practical coverage

| No. | Practical |
|---:|---|
| 1 | Creating and manipulating database objects (DDL) |
| 2 | Constraints and integrity (DDL) |
| 3 | Manipulating data (DML) |
| 4 | Retrieving, restricting and sorting data (DRL) |
| 5 | Single-row functions |
| 6 | Multiple-row (aggregate) functions |
| 7 | Joins |
| 8 | Commit, rollback and ACID |
| 9 | Views and data control (DCL) |
| 10 | Set operations |
| 11 | PL/SQL blocks and DML |
| 12 | PL/SQL control structures |
| 13 | Cursors |
| 14 | Procedures and functions |
| 15 | Database triggers |

Eight additional visual experiments cover three-level architecture, ER mapping, functional dependencies, normalization (1NF–5NF), conflict and view serializability, locks and deadlocks, timestamp ordering, and log recovery. All explanations are embedded in experiments and practicals rather than a separate theory library.

## Run online (GitHub Pages)

1. Extract the ZIP. Create a public repository named `database-management-systems-virtual-lab`.
2. Upload the extracted **contents** into the repository root, so `index.html` is at the root.
3. Open **Settings → Pages → Deploy from a branch → main → / (root)** and save.
4. Expected URL: `https://sunnymac.github.io/database-management-systems-virtual-lab/` (after deployment).

The site is static HTML, CSS and JavaScript. The browser SQL engine is sql.js 1.13.0 (SQLite compiled to WebAssembly), loaded from the pinned cdnjs URLs. An internet connection to that CDN is needed for live SQL on the hosted site. No student data is sent to a database server; SQL runs in browser memory. CDN availability and browser policies can affect loading.

## Run locally

**Online:** extract and open `index.html` in a modern browser. The CDN supplies SQLite. If your browser blocks WebAssembly from local files, use the offline option.

**Offline (real SQL):** install Python 3 if needed. Open a terminal in the extracted folder and run:

```sh
python serve.py
```

On Windows, `py -3 serve.py` or `start-lab.bat` also works. Open http://127.0.0.1:8765/ manually. The launcher uses Python's standard-library SQLite and binds only to localhost. Stop with Ctrl+C. No pip packages or internet are required for this option. This is a personal teaching server, not a production service; never expose it to the network.

If neither live engine is available, all simulations, reading, quizzes and verified example previews remain available. A verified preview is the saved result of the original example after preceding examples; it does not execute edits or reflect your current database state.

## How to learn

Open a practical. Read the concept explanation and procedure. Run the SQL examples in the listed order against a fresh lesson database. Inspect tables and compare results with the verified previews. Some statements intentionally fail; read their errors before continuing. Use Reset database to start again. Try the simulator, then solve the challenge and quiz. Mark completed and save personal notes.

Each lesson and SQL Playground has a separate in-memory database. Navigating away or resetting clears that workspace. Only progress, notes, theme and faculty preference are stored in localStorage when supported. They are not synced between devices.

## Oracle versus SQLite

SQLite supports real DDL, DML, SELECT, joins, transactions, views, set operations and SQLite triggers. Oracle-specific GRANT/REVOKE and PL/SQL blocks, procedures, functions and cursors **do not run in SQLite**. Their interactive demonstrations are parameter-driven teaching models, not a PL/SQL interpreter. The site includes separate Oracle programs and Oracle syntax notes. Run `sql/oracle-setup.sql` once in a fresh Oracle schema and execute practical scripts in order within each lesson; use a fresh schema or restore data when repeating lessons. For DCL, use an authorized existing test account. For genuine Oracle execution, use [Oracle FreeSQL](https://www.oracle.com/database/technologies/oracle-free-sql/) or an Oracle installation. Oracle programs were reviewed but not executed against Oracle in the development environment.

## File structure

```
index.html             # Main website
assets/style.css       # Responsive light/dark design
assets/data.js         # Lesson content, queries, verified outputs
assets/sim.js          # Parameter-driven simulations
assets/app.js          # Navigation, SQL editor and interactive UI
sql/                   # Downloadable setup and practical scripts
serve.py               # Optional offline SQLite server
start-lab.bat          # Windows launcher
tests/                # SQL, JavaScript and optional browser smoke tests
LICENSE                # MIT license
.nojekyll              # GitHub Pages static site configuration
```

## Testing

Run `python tests/smoke.py` and `node tests/sim.test.js` for repeatable SQL and simulation tests. Optional `python tests/browser_smoke.py` requires Playwright and Chromium. See `tests/TEST_REPORT.md` for results and limitations.

## Credits and license

Created and maintained by **[Sanjay Makwana](https://github.com/sunnymac)**. Follow [@sunnymac](https://github.com/sunnymac) for other educational virtual laboratories. The original site code and lesson content are released under the MIT License and free to use, adapt and distribute with attribution and the license notice. sql.js is an external MIT-licensed library loaded at runtime; its own license and documentation are at https://github.com/sql-js/sql.js.

If you find this resource useful, please star the repository and share it with students and educators. Suggestions and issue reports are welcome.

---

## Getting Started

### For students

1. [Open the virtual lab](https://sunnymac.github.io/database-management-systems-virtual-lab/) in a modern web browser.
2. Select a practical from the lab menu and read its objective and instructions.
3. Work through the examples and available interactive activities.
4. Observe the results, review the explanation and attempt the available exercises.

### For faculty members

Use the lab alongside conventional laboratory sessions, for classroom demonstrations or as a reference for independent practice. Where the lab provides **Faculty Mode**, use it for guided teaching and discussion.

### Run locally

Download the source using [**Code → Download ZIP**](https://github.com/sunnymac/database-management-systems-virtual-lab) or clone the repository:

```bash
git clone https://github.com/sunnymac/database-management-systems-virtual-lab.git
cd database-management-systems-virtual-lab
```

For a static lab, open a terminal in the directory containing `index.html` and run:

```bash
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). Python 3 is required for this local-server method. Refer to the repository's detailed documentation for any additional dependencies or setup requirements. Some activities may require internet access or external software.

## Explore More Virtual Labs

<div align="center">

**One initiative. Multiple subjects. Free learning.**

[![Visit Virtual Lab Hub](https://img.shields.io/badge/Visit-Virtual%20Lab%20Hub-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/virtual-lab-hub/)
[![Hub Repository](https://img.shields.io/badge/Hub-Repository-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/virtual-lab-hub)

</div>

| Virtual laboratory | Live lab | Source code |
| :--- | :---: | :---: |
| **Fundamentals of Programming** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Fundamentals_of_Programming_Virtual_Lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/Fundamentals_of_Programming_Virtual_Lab) |
| **Python Programming** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/python-programming-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/python-programming-virtual-lab) |
| **C++ Programming** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Cpp_Programming_Virtual_Lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab) |
| **Data Structures and Algorithms** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab) |
| **Soft Computing** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/soft-computing-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/soft-computing-virtual-lab) |
| **Android Programming** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/android-programming-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/android-programming-virtual-lab) |
| **Internet of Things** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/internet-of-things-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/internet-of-things-virtual-lab) |
| **Cyber Security** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Cyber_Security_Virtual_Lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/Cyber_Security_Virtual_Lab) |
| **Blockchain Technology** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/blockchain-technology-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/blockchain-technology-virtual-lab) |

## Contribute & Share Feedback

Students, educators and developers are welcome to suggest improvements, report errors or share ideas for new practicals.

| I want to… | Where to go |
| :--- | :--- |
| Report a problem | [Open an issue](https://github.com/sunnymac/database-management-systems-virtual-lab/issues/new) |
| Suggest a practical or improvement | [Share a suggestion](https://github.com/sunnymac/database-management-systems-virtual-lab/issues/new?title=Practical%20suggestion) |
| Improve the project | [Submit a pull request](https://github.com/sunnymac/database-management-systems-virtual-lab/pulls) |
| Request another virtual lab | [Suggest a subject](https://github.com/sunnymac/virtual-lab-hub/issues/new?title=New%20virtual%20lab%20request) |

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## Creator & Academic Credit

<table>
<tr><td width="130" align="center" valign="middle"><a href="https://github.com/sunnymac"><img src="https://github.com/sunnymac.png?size=160" width="110" alt="[Sanjay Makwana](https://github.com/sunnymac)'s GitHub profile picture" /></a></td><td valign="middle"><strong>[Sanjay Makwana](https://github.com/sunnymac)</strong><br/>Educator · Researcher · Educational Software Developer<br/><br/>Creator and maintainer of Virtual Lab Hub<br/>Committed to practical, accessible and technology-enabled engineering education.</td></tr>
</table>

[![GitHub sunnymac](https://img.shields.io/badge/GitHub-sunnymac-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac)
[![LinkedIn Connect](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/sunny-mac/)
[![Google Scholar Research](https://img.shields.io/badge/Google%20Scholar-Research-4285F4?style=for-the-badge&logo=googlescholar&logoColor=white)](https://scholar.google.com/citations?user=707e2FUAAAAJ&hl=en)
[![ORCID Researcher](https://img.shields.io/badge/ORCID-Researcher-A6CE39?style=for-the-badge&logo=orcid&logoColor=white)](https://orcid.org/0009-0005-1584-6257)

### Cite this project

If you use this lab in teaching materials, academic work or publications, please acknowledge the project and its creator.

> Makwana, S. (n.d.). *Database Management Systems Virtual Lab* [Educational software]. GitHub. https://github.com/sunnymac/database-management-systems-virtual-lab

Machine-readable citation metadata: [`CITATION.cff`](CITATION.cff).

## License & Usage

This laboratory is free to access. Copying, modification and redistribution are governed by the license published in this repository and applicable third-party terms. If no license is provided, request permission from the copyright holder before reuse that requires permission. Retain any applicable copyright and attribution notices.

## Support This Initiative

<div align="center">

### Help make practical education accessible to more learners.

If this lab helps you learn or teach, consider supporting its continued development. A GitHub star, a recommendation to a colleague or a small voluntary contribution is always appreciated.

[![Star This Project](https://img.shields.io/badge/Star-This%20Project-E3A008?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/database-management-systems-virtual-lab)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me-A%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/sunnymac)
[![Share On LinkedIn](https://img.shields.io/badge/Share-On%20LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fsunnymac.github.io%2Fdatabase-management-systems-virtual-lab%2F)

**Support is entirely voluntary. Every virtual lab remains free to access.**

</div>

---

<div align="center">

**Virtual Lab Hub** · Learn · Experiment · Visualize · Practice

Created and maintained by [Sanjay Makwana](https://github.com/sunnymac)

[Visit the Hub](https://sunnymac.github.io/virtual-lab-hub/) · [Source Code](https://github.com/sunnymac/database-management-systems-virtual-lab) · [Back to Top](#database-management-systems-virtual-lab)

</div>
