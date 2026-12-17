<!-- VIRTUAL-LAB-HUB-README v2 -->
<div align="center">

<a href="https://sunnymac.github.io/blockchain-technology-virtual-lab/"><img src="assets/readme-banner.svg" width="900" alt="Blockchain Technology Virtual Lab — Virtual Lab Hub" /></a>

# Blockchain Technology Virtual Lab

**Explore the principles of distributed ledgers, hashing and blockchain systems.**

A free, browser-based educational resource in the [Virtual Lab Hub](https://sunnymac.github.io/virtual-lab-hub/) initiative.

[![Launch Virtual Lab](https://img.shields.io/badge/Launch-Virtual%20Lab-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/blockchain-technology-virtual-lab/)
[![Explore All Virtual Labs](https://img.shields.io/badge/Explore-All%20Virtual%20Labs-2563EB?style=for-the-badge)](https://sunnymac.github.io/virtual-lab-hub/)
[![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/blockchain-technology-virtual-lab)

![Access Free](https://img.shields.io/badge/Access-Free-16A34A?style=flat-square)
![Platform Web](https://img.shields.io/badge/Platform-Web-0891B2?style=flat-square)
[![Stars](https://img.shields.io/github/stars/sunnymac/blockchain-technology-virtual-lab?style=flat-square&color=E3A008)](https://github.com/sunnymac/blockchain-technology-virtual-lab/stargazers)
[![Forks](https://img.shields.io/github/forks/sunnymac/blockchain-technology-virtual-lab?style=flat-square&color=7C3AED)](https://github.com/sunnymac/blockchain-technology-virtual-lab/forks)
[![Last commit](https://img.shields.io/github/last-commit/sunnymac/blockchain-technology-virtual-lab?style=flat-square&color=0F766E)](https://github.com/sunnymac/blockchain-technology-virtual-lab/commits)
[![Issues](https://img.shields.io/github/issues/sunnymac/blockchain-technology-virtual-lab?style=flat-square&color=2563EB)](https://github.com/sunnymac/blockchain-technology-virtual-lab/issues)
[![License](https://img.shields.io/github/license/sunnymac/blockchain-technology-virtual-lab?style=flat-square)](https://github.com/sunnymac/blockchain-technology-virtual-lab)

**[About](#about-the-lab) · [Practicals](#practicals--experiments) · [Getting Started](#getting-started) · [Other Labs](#explore-more-virtual-labs) · [Creator](#creator--academic-credit) · [Support](#support-this-initiative)**

</div>

---

## About the Lab

Blockchain Technology Virtual Lab is part of an independent educational initiative created and maintained by **[Sanjay Makwana](https://github.com/sunnymac)**. It focuses on distributed ledgers, hashing and blockchain concepts. The aim is to connect classroom concepts with practical understanding and encourage independent learning.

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

[![Browse Practical Directory](https://img.shields.io/badge/Browse-Practical%20Directory-087D76?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/blockchain-technology-virtual-lab/)

### Detailed lab documentation

# Blockchain Technology Virtual Lab

An open educational resource developed by **[Sanjay Makwana](https://github.com/sunnymac)** for practical, independent learning of blockchain technology. This is a static HTML/CSS/JavaScript site: no login, backend, live wallet connection, paid API or real cryptocurrency is required.

**Online lab (after GitHub Pages deployment):** https://sunnymac.github.io/blockchain-technology-virtual-lab/

## What is included

- 25 prescribed experiments across five parts, covering the original 32-hour laboratory syllabus. The repeated 3.2 numbering is normalized to 3.3 for account creation, without changing content.
- 20 additional hands-on playgrounds: hash avalanche, toy RSA, signatures, Merkle trees, Bitcoin-style stack instructions, double-spending, proof of stake/burn/elapsed time, mining pools, Raft, Paxos, Byzantine messages, PBFT, three-phase commit, supply chain, crowdfunding, KYC, trade finance and gas arithmetic.
- Practical explanations, worked examples, flow steps, editable inputs, state/history visualization, step/play/pause/reset controls, challenges, quizzes, viva preparation and local notes/progress.
- 100 MCQs and 100 viva question entries across the prescribed practicals, plus one of each per additional full lesson. Viva entries revisit the quiz concepts.
- 18 executable JavaScript examples, 8 Solidity example files, 7 local-tool instruction files, a downloadable Angular source project, and an editable JavaScript playground. Some files repeat the same core algorithm across related syllabus experiments.
- Faculty Mode (answer keys and enlarged teaching layout), student mode, dark/light themes and responsive quiz options. No mini-projects, separate theory section or faculty worksheets.

## Practical modules

1. Understanding Blockchain: blocks, chains, distributed chains, tokens and coin transactions (5).
2. JavaScript Blockchain: chain creation, PoW, rewards/transactions, signatures and Angular frontend (5).
3. Geth: client, private network, accounts and historical mining (4).
4. Remix Ethereum and Solidity: MetaMask, accounts, Remix, compilation/deployment concepts, Hello World, getter/setter, integer arrays and positions (8).
5. Ganache: accounts, compilation/deployment and Hello World (3).

## How to use

1. Download and extract the full ZIP. Open `index.html` in a modern browser, or visit the GitHub Pages URL after deployment.
2. Choose **Practicals**, read the explanation and worked example, and operate the simulator. For operation histories, Previous/Next and Play replay the recorded visual snapshots; they do not roll back the live underlying state. Reset creates a fresh state. Mining uses a capped asynchronous search, and Stop interrupts it.
3. Use the source editor to modify examples. The JavaScript runner executes student-authored code with the bundled `Lab` API in a disposable worker; it has a five-second timeout. It is not a hardened sandbox for arbitrary third-party code. Only run code you understand. Downloaded `.mjs` examples use the relative import `../assets/engine.js`; place edited copies in `programs/` and run them using Node.js 22 or newer. For a single local lesson use the integrated runner.
4. For actual Solidity execution, copy/download the source, open https://remix.ethereum.org/, create a `.sol` file, paste the source, choose a compatible Solidity 0.8.x compiler (0.8.20 or above), compile, select **Remix VM**, deploy, and interact with the contract. The built-in deploy button operates a fixed state model, not an EVM. It never compiles arbitrary edited Solidity. Do not choose a real-money network.
5. Use the Playground to explore independent simulations. Additional experiments have a link to their full lesson and quiz. Faculty Mode shows keys; turning it off hides them until the learner checks answers. Progress and notes stay in the browser's local storage, if available. Simulator state is temporary and resets on navigation.

## Execution vs. simulation

| Module | Implementation |
|---|---|
| SHA-256, hash links, PoW, Merkle hashing | Actual local JavaScript calculations; classroom encoding and targets, not Bitcoin/Ethereum protocol implementations. Difficulty capped at four hex zeros; search capped at 1.5 million attempts. |
| Digital signature | Actual Web Crypto ECDSA P-256 with SHA-256, non-exportable temporary private keys. This is not Ethereum/Bitcoin secp256k1 signing. Requires a secure browser context (HTTPS or localhost); availability when opening a file depends on the browser. |
| JavaScript code runner | Real browser worker execution; no external runtime needed. |
| Token/coin, consensus, supply chain, trade, KYC | Educational simulations, not production implementations. The ledger is account-based, not UTXO. Network/consensus models intentionally omit full network timing, fault recovery and protocol details. |
| Geth, MetaMask, Ganache | Mock terminal/accounts/configuration with real-tool reference links; no RPC or wallet connections. Genesis export is illustrative and not a complete bootable configuration. |
| Solidity | Editable examples and fixed contract behavior models. Actual compilation/EVM execution is external through Remix VM. |
| Angular | Separate standalone component project in `angular-demo/`; install dependencies locally with `npm install` then `npm start`. Static lab does not run Angular. Build not tested here. |

All credentials, balances and accounts in the simulations are mock or temporary teaching data. Do not enter actual passwords, private keys, recovery phrases or personal KYC data. The site sends no real transactions. Toy RSA is deliberately insecure and not suitable for protecting data.

### Historical tools and modern alternatives

Ethereum Mainnet moved to proof of stake in September 2022. The mining practical preserves the historical concept but is not an instruction to mine today's Ethereum Mainnet. Geth developer mode is an isolated development option; modern private PoS networks require appropriate execution and consensus clients. Ganache is a legacy local-development tool; Hardhat is an optional modern alternative. All external tools are optional for the built-in simulations.

References: [Geth dev mode](https://geth.ethereum.org/docs/developers/dapp-developer/dev-mode), [Geth private networks](https://geth.ethereum.org/docs/fundamentals/kurtosis), [Remix deployment](https://remix-ide.readthedocs.io/en/latest/create_deploy.html), [Solidity docs](https://docs.soliditylang.org/), [Ganache](https://github.com/trufflesuite/ganache), [Hardhat](https://hardhat.org/), [Angular](https://angular.dev/), [NPTEL Blockchain course](https://nptel.ac.in/courses/106105184/). The syllabus credits Simply Explained (Savjee) for the JavaScript topic sequence; this lab provides its own educational implementation.

## Deploy on GitHub Pages

1. Create a public repository named `blockchain-technology-virtual-lab`.
2. Extract the ZIP and upload **all extracted contents** into the repository root, including `index.html`, `assets/`, `programs/`, `angular-demo/`, `README.md`, `LICENSE` and `.nojekyll`.
3. In repository Settings → Pages, choose Deploy from a branch, `main`, `/ (root)`, then Save.
4. Open the Pages URL once deployment succeeds. No build step is required for the main lab; the Angular folder is an independent source example.

## Repository layout

```
index.html
assets/              # CSS, lesson data, simulations, crypto engine and app
programs/            # JavaScript, Solidity, tool guides and Angular ZIP
angular-demo/        # Separate Angular source project
tests/               # Engine/browser tests and test report
README.md
LICENSE
.nojekyll
```

## Validation

See `tests/TEST_REPORT.md`. The browser test uses in-memory HTML, not live GitHub Pages. Run `node tests/engine.test.js` and, with Python Playwright and Chromium installed, `python tests/browser_smoke.py`. Actual Solidity compilation, Angular dependency installation/build, live Geth/Ganache/MetaMask and GitHub Pages deployment were not verified in the packaging environment.

## License and contribution

The lab is free to use, study, adapt and redistribute under the [MIT License](LICENSE). Preserve the copyright and license notice. Contributions and classroom feedback are welcome through GitHub issues or pull requests. If this resource helps you or your students, please star the repository.

**Developed by [Sanjay Makwana](https://github.com/sunnymac)** · [GitHub profile](https://github.com/sunnymac)

---

## Getting Started

### For students

1. [Open the virtual lab](https://sunnymac.github.io/blockchain-technology-virtual-lab/) in a modern web browser.
2. Select a practical from the lab menu and read its objective and instructions.
3. Work through the examples and available interactive activities.
4. Observe the results, review the explanation and attempt the available exercises.

### For faculty members

Use the lab alongside conventional laboratory sessions, for classroom demonstrations or as a reference for independent practice. Where the lab provides **Faculty Mode**, use it for guided teaching and discussion.

### Run locally

Download the source using [**Code → Download ZIP**](https://github.com/sunnymac/blockchain-technology-virtual-lab) or clone the repository:

```bash
git clone https://github.com/sunnymac/blockchain-technology-virtual-lab.git
cd blockchain-technology-virtual-lab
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
| **Database Management Systems** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/database-management-systems-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/database-management-systems-virtual-lab) |
| **Soft Computing** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/soft-computing-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/soft-computing-virtual-lab) |
| **Android Programming** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/android-programming-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/android-programming-virtual-lab) |
| **Internet of Things** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/internet-of-things-virtual-lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/internet-of-things-virtual-lab) |
| **Cyber Security** | [![Open Lab](https://img.shields.io/badge/Open-Lab-087D76?style=flat-square&logo=googlechrome&logoColor=white)](https://sunnymac.github.io/Cyber_Security_Virtual_Lab/) | [![Source GitHub](https://img.shields.io/badge/Source-GitHub-24292F?style=flat-square&logo=github&logoColor=white)](https://github.com/sunnymac/Cyber_Security_Virtual_Lab) |

## Contribute & Share Feedback

Students, educators and developers are welcome to suggest improvements, report errors or share ideas for new practicals.

| I want to… | Where to go |
| :--- | :--- |
| Report a problem | [Open an issue](https://github.com/sunnymac/blockchain-technology-virtual-lab/issues/new) |
| Suggest a practical or improvement | [Share a suggestion](https://github.com/sunnymac/blockchain-technology-virtual-lab/issues/new?title=Practical%20suggestion) |
| Improve the project | [Submit a pull request](https://github.com/sunnymac/blockchain-technology-virtual-lab/pulls) |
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

> Makwana, S. (n.d.). *Blockchain Technology Virtual Lab* [Educational software]. GitHub. https://github.com/sunnymac/blockchain-technology-virtual-lab

Machine-readable citation metadata: [`CITATION.cff`](CITATION.cff).

## License & Usage

This laboratory is free to access. Copying, modification and redistribution are governed by the license published in this repository and applicable third-party terms. If no license is provided, request permission from the copyright holder before reuse that requires permission. Retain any applicable copyright and attribution notices.

## Support This Initiative

<div align="center">

### Help make practical education accessible to more learners.

If this lab helps you learn or teach, consider supporting its continued development. A GitHub star, a recommendation to a colleague or a small voluntary contribution is always appreciated.

[![Star This Project](https://img.shields.io/badge/Star-This%20Project-E3A008?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sunnymac/blockchain-technology-virtual-lab)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me-A%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/sunnymac)
[![Share On LinkedIn](https://img.shields.io/badge/Share-On%20LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fsunnymac.github.io%2Fblockchain-technology-virtual-lab%2F)

**Support is entirely voluntary. Every virtual lab remains free to access.**

</div>

---

<div align="center">

**Virtual Lab Hub** · Learn · Experiment · Visualize · Practice

Created and maintained by [Sanjay Makwana](https://github.com/sunnymac)

[Visit the Hub](https://sunnymac.github.io/virtual-lab-hub/) · [Source Code](https://github.com/sunnymac/blockchain-technology-virtual-lab) · [Back to Top](#blockchain-technology-virtual-lab)

</div>
