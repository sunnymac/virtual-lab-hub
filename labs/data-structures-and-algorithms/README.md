<!-- VIRTUAL-LAB-HUB-README v2 -->
<div align="center">

<a href="https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/"><img src="assets/readme-banner.svg" width="900" alt="Data Structures and Algorithms Virtual Lab — Virtual Lab Hub" /></a>

# Data Structures and Algorithms Virtual Lab

**Explore how data can be organized, processed and searched, and how algorithms solve computational problems.**

A free, browser-based educational resource in the [Virtual Lab Hub](https://sunnymac.github.io/virtual-lab-hub/) initiative.

[![Launch Virtual Lab](https://img.shields.io/badge/Launch-Virtual%20Lab-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/)
[![Explore All Virtual Labs](https://img.shields.io/badge/Explore-All%20Virtual%20Labs-2563EB?style=for-the-badge)](https://sunnymac.github.io/virtual-lab-hub/)
[![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab)

![Access Free](https://img.shields.io/badge/Access-Free-16A34A?style=flat-square)
![Platform Web](https://img.shields.io/badge/Platform-Web-0891B2?style=flat-square)
[![Stars](https://img.shields.io/github/stars/sunnymac/data-structures-and-algorithms-virtual-lab?style=flat-square&color=E3A008)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/stargazers)
[![Forks](https://img.shields.io/github/forks/sunnymac/data-structures-and-algorithms-virtual-lab?style=flat-square&color=7C3AED)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/forks)
[![Last commit](https://img.shields.io/github/last-commit/sunnymac/data-structures-and-algorithms-virtual-lab?style=flat-square&color=0F766E)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/commits)
[![Issues](https://img.shields.io/github/issues/sunnymac/data-structures-and-algorithms-virtual-lab?style=flat-square&color=2563EB)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/issues)
[![License](https://img.shields.io/github/license/sunnymac/data-structures-and-algorithms-virtual-lab?style=flat-square)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab)

**[About](#about-the-lab) · [Practicals](#practicals--experiments) · [Getting Started](#getting-started) · [Other Labs](#explore-more-virtual-labs) · [Creator](#creator--academic-credit) · [Support](#support-this-initiative)**

</div>

---

## About the Lab

Data Structures and Algorithms Virtual Lab is part of an independent educational initiative created and maintained by **[Sanjay Makwana](https://github.com/sunnymac)**. It focuses on data structures, algorithmic thinking, searching and sorting. The aim is to connect classroom concepts with practical understanding and encourage independent learning.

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

[![Browse Practical Directory](https://img.shields.io/badge/Browse-Practical%20Directory-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/)

### Detailed lab documentation

# Data Structures & Algorithms Virtual Lab

**Learn · Visualize · Practice · Master**

An open educational virtual laboratory developed by **[Sanjay Makwana](https://github.com/sunnymac)**. Designed for beginners learning Data Structures and Algorithms using C, with interactive visualizations and guided practicals based on the university's prescribed scenarios. Free to use, adapt and share under the MIT license.

## What is inside?

- 15 guided practicals with aims, prerequisites, easy explanations, algorithms, process flow diagrams, dry runs, interactive simulations, commented/annotated C programs, sample outputs, complexity, common mistakes, challenges, quizzes, viva preparation and local notes/progress.
- 42 concept experiments covering C foundations, arrays, linked lists, stacks, queues, searching, all five sorting algorithms, hashing, trees, heaps, graphs and minimum spanning trees.
- Free practice playground, custom inputs, step history, play/pause, previous/next, speed control, reset and operation builder where relevant.
- Sorting benchmark with 25 algorithm/dataset combinations, repeat timing, operation counts, charts and CSV/JSON exports.
- Faculty mode, answer keys, assignment prompts, evaluation rubric.
- 22 standalone C programs, light/dark themes and responsive interface.
- 129 quiz questions and 129 viva questions (including the extension self-check questions reused as oral practice).

## Access online (after publishing)

Suggested repository name: `data-structures-and-algorithms-virtual-lab`.

Expected GitHub Pages URL after enabling Pages in that repository: https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/ . This is the intended URL, not an assertion that it is already live.

## Run locally

1. Download and extract the ZIP (or clone the repository).
2. Open `index.html` in a modern browser. The core app uses local HTML, CSS and JavaScript with no CDN, backend, accounts or API key.
3. If file URLs are restricted or local storage is unreliable, open a terminal in the extracted folder, run `python -m http.server 8000` and visit `http://localhost:8000/`.

## Publish on GitHub Pages

1. Create a public repository with the suggested name.
2. Upload **the extracted contents**, including `index.html`, `assets/`, `programs/`, `tests/`, `README.md`, `LICENSE` and `.nojekyll`, at the repository root. Do not upload only the ZIP or nest the website inside an extra folder.
3. Commit to `main`. In Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. Open the generated Pages URL when deployment finishes.

## How students should use it

Read the scenario and theory, predict the dry-run result, edit the simulator inputs, step through the algorithm, download the C file, compile and run it, then solve the challenges and quiz. Use the free playground for additional inputs and independent practice. Local completion and notes can be exported from Resources.

To compile any C program with GCC:

```sh
cd programs
gcc -std=c11 -Wall -Wextra practical-01.c -o p1
./p1
```

On Windows PowerShell use `.\p1.exe` (compile with `-o p1.exe`). See each lesson for sample input. Additional console examples have command hints or input descriptions in source comments.

## Implementation notes

- Browser visualizations use JavaScript implementations of the data structures, not a general-purpose C compiler. The C source is real, downloadable and compiled locally by the learner.
- The additional concept pages link to related C practicals; not all 42 extensions have separate standalone C implementations.
- Benchmark browser time measures JavaScript with instrumentation; native C timing is separate. Browser input generator and C generator are separately seeded, so random arrays may differ across runtimes. Browser results are not a universal ranking of algorithms or an energy measurement.
- Faculty mode is a local presentation toggle, not a secure login. Progress/notes are stored in the current browser when local storage is available. No server-side data collection or student management.
- Patient and hospital simulations use fictional records and demonstration rules, not medical advice.
- Flow diagrams show an overview; algorithm steps and live traces explain conditions and repetition.

## Tests

Run `node tests/engine.test.js` from the root to exercise the simulator engine and benchmark. Run `python tests/c_smoke.py` with GCC installed to compile and run C sample cases. See `tests/TEST_REPORT.md` for the validation scope and limitations.

## Contributing

Faculty members, students and developers are welcome to suggest better explanations, report bugs, contribute examples and extend the simulations via GitHub issues or pull requests. Please preserve the attribution and license notice.

If this virtual lab helps you teach or learn, consider giving the repository a **star** and sharing it with other learners.

## Author and license

**[Sanjay Makwana](https://github.com/sunnymac)** — [GitHub profile](https://github.com/sunnymac)

Released under the [MIT License](LICENSE). The original university practical scenarios are used as educational context; the implementation and explanatory learning material in this repository are designed for open educational use.

---

## Getting Started

### For students

1. [Open the virtual lab](https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/) in a modern web browser.
2. Select a practical from the lab menu and read its objective and instructions.
3. Work through the examples and available interactive activities.
4. Observe the results, review the explanation and attempt the available exercises.

### For faculty members

Use the lab alongside conventional laboratory sessions, for classroom demonstrations or as a reference for independent practice. Where the lab provides **Faculty Mode**, use it for guided teaching and discussion.

### Run locally

Download the source using [**Code → Download ZIP**](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab) or clone the repository:

```bash
git clone https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab.git
cd data-structures-and-algorithms-virtual-lab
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
| **Database Management Systems** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/database-management-systems-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/database-management-systems-virtual-lab) |
| **Soft Computing** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/soft-computing-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/soft-computing-virtual-lab) |
| **Android Programming** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/android-programming-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/android-programming-virtual-lab) |
| **Internet of Things** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/internet-of-things-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/internet-of-things-virtual-lab) |
| **Cyber Security** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Cyber_Security_Virtual_Lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/Cyber_Security_Virtual_Lab) |
| **Blockchain Technology** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/blockchain-technology-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/blockchain-technology-virtual-lab) |

## Contribute & Share Feedback

Students, educators and developers are welcome to suggest improvements, report errors or share ideas for new practicals.

| I want to… | Where to go |
| :--- | :--- |
| Report a problem | [Open an issue](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/issues/new) |
| Suggest a practical or improvement | [Share a suggestion](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/issues/new?title=Practical%20suggestion) |
| Improve the project | [Submit a pull request](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab/pulls) |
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

> Makwana, S. (n.d.). *Data Structures and Algorithms Virtual Lab* [Educational software]. GitHub. https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab

Machine-readable citation metadata: [`CITATION.cff`](CITATION.cff).

## License & Usage

This laboratory is free to access. Copying, modification and redistribution are governed by the license published in this repository and applicable third-party terms. If no license is provided, request permission from the copyright holder before reuse that requires permission. Retain any applicable copyright and attribution notices.

## Support This Initiative

<div align="center">

### Help make practical education accessible to more learners.

If this lab helps you learn or teach, consider supporting its continued development. A GitHub star, a recommendation to a colleague or a small voluntary contribution is always appreciated.

[![Star This Project](https://img.shields.io/badge/Star-This%20Project-E3A008?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me-A%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/sunnymac)
[![Share On LinkedIn](https://img.shields.io/badge/Share-On%20LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fsunnymac.github.io%2Fdata-structures-and-algorithms-virtual-lab%2F)

**Support is entirely voluntary. Every virtual lab remains free to access.**

</div>

---

<div align="center">

**Virtual Lab Hub** · Learn · Experiment · Visualize · Practice

Created and maintained by [Sanjay Makwana](https://github.com/sunnymac)

[Visit the Hub](https://sunnymac.github.io/virtual-lab-hub/) · [Source Code](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab) · [Back to Top](#data-structures-and-algorithms-virtual-lab)

</div>
