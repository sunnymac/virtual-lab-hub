<!-- VIRTUAL-LAB-HUB-README v2 -->
<div align="center">

<a href="https://sunnymac.github.io/Cpp_Programming_Virtual_Lab/"><img src="assets/readme-banner.svg" width="900" alt="C++ Programming Virtual Lab — Virtual Lab Hub" /></a>

# C++ Programming Virtual Lab

**Develop programming skills in C++ with an emphasis on structured and object-oriented thinking.**

A free, browser-based educational resource in the [Virtual Lab Hub](https://sunnymac.github.io/virtual-lab-hub/) initiative.

[![Launch Virtual Lab](https://img.shields.io/badge/Launch-Virtual%20Lab-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Cpp_Programming_Virtual_Lab/)
[![Explore All Virtual Labs](https://img.shields.io/badge/Explore-All%20Virtual%20Labs-2563EB?style=for-the-badge)](https://sunnymac.github.io/virtual-lab-hub/)
[![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab)

![Access Free](https://img.shields.io/badge/Access-Free-16A34A?style=flat-square)
![Platform Web](https://img.shields.io/badge/Platform-Web-0891B2?style=flat-square)
[![Stars](https://img.shields.io/github/stars/sunnymac/Cpp_Programming_Virtual_Lab?style=flat-square&color=E3A008)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/stargazers)
[![Forks](https://img.shields.io/github/forks/sunnymac/Cpp_Programming_Virtual_Lab?style=flat-square&color=7C3AED)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/forks)
[![Last commit](https://img.shields.io/github/last-commit/sunnymac/Cpp_Programming_Virtual_Lab?style=flat-square&color=0F766E)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/commits)
[![Issues](https://img.shields.io/github/issues/sunnymac/Cpp_Programming_Virtual_Lab?style=flat-square&color=2563EB)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/issues)
[![License](https://img.shields.io/github/license/sunnymac/Cpp_Programming_Virtual_Lab?style=flat-square)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab)

**[About](#about-the-lab) · [Practicals](#practicals--experiments) · [Getting Started](#getting-started) · [Other Labs](#explore-more-virtual-labs) · [Creator](#creator--academic-credit) · [Support](#support-this-initiative)**

</div>

---

## About the Lab

C++ Programming Virtual Lab is part of an independent educational initiative created and maintained by **[Sanjay Makwana](https://github.com/sunnymac)**. It focuses on c++ fundamentals, classes, objects and object-oriented programming. The aim is to connect classroom concepts with practical understanding and encourage independent learning.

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

[![Browse Practical Directory](https://img.shields.io/badge/Browse-Practical%20Directory-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Cpp_Programming_Virtual_Lab/)

### Detailed lab documentation

# Object Oriented Programming using C++ — Virtual Lab

**Developed by [Sanjay Makwana](https://github.com/sunnymac)**

An open educational resource for first-year engineering students. Learn from basic C++ syntax to object-oriented programs, file handling, templates and exceptions. No registration, installation or API key is needed to read lessons or use the interactive models.

## Access the virtual lab

After publishing this repository: **[Open the C++ Virtual Lab](https://sunnymac.github.io/cpp-programming-virtual-lab/)**.

## Version 1.1 — visual learning update

The home page and OOP Visualizers section now feature direct, standalone interactive laboratories: Student class/object builder, inheritance explorer (five types plus the nonvirtual diamond), reference/value memory comparison and stack. All 37 experiment models have graphical teaching panels alongside their execution traces. The same visualizers are embedded in the full practicals. No internet is needed for these models.

## What's inside

- 15 prescribed labs, all 32 official experiments in their original order, and 5 supplementary lessons.
- Four unit-wise theory summaries, real-life analogies, algorithms, flow diagrams, C++17 examples, code walkthroughs, worked traces, simulations, self-assessments and viva questions.
- 37 interactive concept models, 100 practice activities (63 programming tasks and 37 output-tracing tasks), 12 debugging exercises and 12 guided mini projects.
- Editable, locally saved source code, downloadable `.cpp` programs, external online compiler integration, dark mode, faculty mode, printing and CSV progress export.

## How to use

1. Open Virtual Laboratory, select a lab and its experiment.
2. Read the concepts, follow the algorithm and experiment with the simulator.
3. Study the C++ source and worked sample. Edit the code in Coding Studio.
4. Choose **Open online compiler**. Wait for the external editor to load, then choose **Send current code**. Verify the code appeared; if necessary copy and paste it manually. Enter any stdin in the external editor and click its Run button. If the iframe fails, open the direct compiler link.
5. Complete the assessment, try the independent task and mark the lesson completed.

## Execution and privacy

The virtual lab is a static site. Its JavaScript visualizers model specific C++ concepts; they are **not** a C++ interpreter or compiler. The expected outputs are verified sample outputs, not the results of executing edited code. For actual compilation on GitHub Pages, the site embeds the external [OneCompiler C++ editor](https://onecompiler.com/cpp) using its [documented embed API](https://onecompiler.com/apis/embed-editor). Internet access and service availability are required; code sent there is processed by that service. No personal information or secrets should be put in programs. The compiler's browser integration is not bundled or self-hosted; file-system behavior and limits are controlled by the provider. If it fails or a file-handling experiment needs full local access, download the source and use a local C++17 compiler.

For local execution, install GCC or Clang and run:

```sh
g++ -std=c++17 main.cpp -o main
./main
```

On Windows, use `.\main.exe` instead of `./main`. Run each file independently, in a working directory where creating the example files is safe. Samples assume valid input unless the example explicitly demonstrates validation. Binary records are for same-implementation learning, not a portable serialization format.

Progress and editable source are stored in the browser's localStorage, if available. There is no account, database or faculty surveillance. Faculty mode enlarges text and hides designated solutions; it is not a secure assessment mode. Progress CSV is a self-reported learning record.

## Run locally

Unzip the package and open `index.html` directly. Alternatively, run `python -m http.server 8000` from the extracted folder and open `http://localhost:8000`. All lessons and simulations are local files; online compilation requires internet access. A local server is recommended for consistent browser storage and downloads.

## Deploy on GitHub Pages

1. Create a public repository named `cpp-programming-virtual-lab`.
2. Extract the ZIP and upload **its contents**, not the ZIP itself. `index.html` must be at the repository root alongside `assets`, `programs`, `projects`, `README.md` and `LICENSE`.
3. Commit the files to `main`.
4. Open repository **Settings → Pages**. Under Build and deployment select **Deploy from a branch**, choose `main` and `/(root)`, then Save.
5. Open `https://sunnymac.github.io/cpp-programming-virtual-lab/` after GitHub reports deployment success.

No Node.js build, server or API key is needed for the website.

## Repository structure

```text
index.html          Website entry point
assets/             Styles, curriculum, projects, simulator and app logic
programs/           37 independently compilable C++17 examples
projects/           12 introductory C++17 project examples
README.md           Setup and deployment
LICENSE             MIT license
TEST_REPORT.md      Verification results and limitations
```

## License and attribution

MIT License — free to use, study, modify and redistribute, subject to the license notice. Please retain the copyright and license. The educational content is original; the external compiler is operated under its own terms. If you find this resource useful, please ⭐ star the repository and share it with your students and colleagues. Suggestions and corrections are welcome through GitHub Issues.

---

## Getting Started

### For students

1. [Open the virtual lab](https://sunnymac.github.io/Cpp_Programming_Virtual_Lab/) in a modern web browser.
2. Select a practical from the lab menu and read its objective and instructions.
3. Work through the examples and available interactive activities.
4. Observe the results, review the explanation and attempt the available exercises.

### For faculty members

Use the lab alongside conventional laboratory sessions, for classroom demonstrations or as a reference for independent practice. Where the lab provides **Faculty Mode**, use it for guided teaching and discussion.

### Run locally

Download the source using [**Code → Download ZIP**](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab) or clone the repository:

```bash
git clone https://github.com/sunnymac/Cpp_Programming_Virtual_Lab.git
cd Cpp_Programming_Virtual_Lab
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
| **Data Structures and Algorithms** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/data-structures-and-algorithms-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/data-structures-and-algorithms-virtual-lab) |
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
| Report a problem | [Open an issue](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/issues/new) |
| Suggest a practical or improvement | [Share a suggestion](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/issues/new?title=Practical%20suggestion) |
| Improve the project | [Submit a pull request](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab/pulls) |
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

> Makwana, S. (n.d.). *C++ Programming Virtual Lab* [Educational software]. GitHub. https://github.com/sunnymac/Cpp_Programming_Virtual_Lab

Machine-readable citation metadata: [`CITATION.cff`](CITATION.cff).

## License & Usage

This laboratory is free to access. Copying, modification and redistribution are governed by the license published in this repository and applicable third-party terms. If no license is provided, request permission from the copyright holder before reuse that requires permission. Retain any applicable copyright and attribution notices.

## Support This Initiative

<div align="center">

### Help make practical education accessible to more learners.

If this lab helps you learn or teach, consider supporting its continued development. A GitHub star, a recommendation to a colleague or a small voluntary contribution is always appreciated.

[![Star This Project](https://img.shields.io/badge/Star-This%20Project-E3A008?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me-A%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/sunnymac)
[![Share On LinkedIn](https://img.shields.io/badge/Share-On%20LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fsunnymac.github.io%2FCpp_Programming_Virtual_Lab%2F)

**Support is entirely voluntary. Every virtual lab remains free to access.**

</div>

---

<div align="center">

**Virtual Lab Hub** · Learn · Experiment · Visualize · Practice

Created and maintained by [Sanjay Makwana](https://github.com/sunnymac)

[Visit the Hub](https://sunnymac.github.io/virtual-lab-hub/) · [Source Code](https://github.com/sunnymac/Cpp_Programming_Virtual_Lab) · [Back to Top](#c-programming-virtual-lab)

</div>
