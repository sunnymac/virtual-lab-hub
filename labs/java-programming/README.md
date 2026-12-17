# Java Programming Virtual Lab · v1.1

**Object Oriented Programming with Java** — an open interactive learning laboratory developed by **[Sanjay Makwana](https://github.com/sunnymac)** for engineering students.

Learn · Visualize · Code

## What is included

10 official lab groups, 32 prescribed experiments (60 practical hours), four supplementary experiments, 36 graphical simulations, 72 practice activities, 12 debugging challenges, MCQs, viva, Faculty Mode, dark mode and locally saved progress. All explanations are within practicals. There is no separate theory or mini-project section.

| Lab | Topic | Experiments | Hours |
|---|---|---|---:|
| 1 | Java compilation, execution and basics | 1–3 | 6 |
| 2 | Operators, loops, conditions and Math | 4–6 | 6 |
| 3 | Arrays, class, object and constructor | 7–12 | 8 |
| 4 | String handling | 13–14 | 4 |
| 5 | Static, inner class, inheritance and polymorphism | 15–18 | 8 |
| 6 | Interfaces, packages and UTIL | 19–21 | 6 |
| 7 | Collections | 22–25 | 6 |
| 8 | Exceptions | 26–27 | 4 |
| 9 | I/O | 28–29 | 4 |
| 10 | Multithreading | 30–32 | 8 |
| 11 | Supplementary practicals | 33–36 | Additional |

## Run Java directly

The editor now has Run Code, Stop, Clear console, standard input, one command-line argument per line, editable package files, and actual compilation/runtime diagnostics. The original sample output remains a labeled example; it is not used to produce run results. No external compiler service, API key or student account is used.

### Local mode — tested Java execution

Install Python 3 and JDK 17 or newer. Make sure `java -version` and `javac -version` work in a terminal. Extract the ZIP and double-click **start-lab.bat** on Windows. On Linux/macOS, use `python3 local_server.py` (or `./start-lab.sh`). Open **http://127.0.0.1:8765/** if the browser does not open automatically. Keep the launcher running. Then edit any program and press **Run Code**.

The local launcher uses the actual JDK compiler and JVM. It compiles all package files, supports stdin and arguments, starts each program in a temporary directory, shows generated top-level file previews and enforces time limits. Only run code you trust: the local JDK process has your OS user permissions. This launcher is **not a public server or an untrusted-code sandbox**. It listens on loopback only, requires a session token and checks request origins. Do not expose its port to the network. Stop terminates the current Java or javac process; it is not a guarantee of terminating arbitrary subprocesses spawned by untrusted programs.

Opening `index.html` directly works for learning and simulations, but not for Java execution. It cannot launch a native JDK from a browser file URL.

### GitHub Pages mode — browser JVM integration (deployment testing pending)

The browser integration uses the open-source [java-web](https://github.com/Project516/java-web) runtime, not a remote code execution API. The included workflow downloads a pinned runtime package at build time and serves it alongside the lab. When deployed successfully, the intention is that Java compilation and execution run in the student's browser. No source code or input is sent to a remote compiler. The browser runner uses a worker, a two-minute timeout and a Stop control. The runtime is not bundled in this ZIP because package downloads are unavailable in the build environment. **This integration has not been run end-to-end against the actual browser JVM; advanced Java compatibility and browser file persistence are unverified.** The tested local mode remains available for every practical. Browser program execution may use the runtime's virtual filesystem, which can retain files between runs; generated-file previews are currently local-mode only.

## Deploy to GitHub Pages

1. Extract the ZIP. Replace the contents of your existing repository with the new files. Include the `.github/workflows/pages.yml` directory and file, `scripts`, `runner`, `assets`, `programs` and all root files. Remove the old `projects/` directory and `assets/projects.js`. If using GitHub's web UI, ensure the hidden `.github` folder is uploaded; using Git or GitHub Desktop is recommended.
2. Under **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**, not Deploy from a branch.
3. Open **Actions → Build and deploy Java virtual lab → Run workflow** (main branch) if a run has not started. The workflow fetches the browser runtime and corresponding source archive, assembles `_site`, and deploys it. If setup fails, inspect the workflow log; the runtime is not available on the site until it succeeds.
4. Visit the existing Pages URL. For the proposed repository name: https://sunnymac.github.io/java-programming-virtual-lab/.
5. Test Run Code with a changed greeting, then custom input, package experiment 20, file experiments 28–29 and threads 30–32. Consult TEST_REPORT.md for verified and unverified behavior.

If you want to retain branch-based Pages deployment instead, run `bash scripts/install-browser-runtime.sh` on a network-connected machine with Node/npm, curl and tar, and publish the resulting `runtime/` directory alongside the static files. The package may contain large files; the Actions method avoids committing the runtime to Git. For local browser-runtime testing, run `python -m http.server 8000` after installing the runtime, then open http://localhost:8000/.

## Source layout

```text
index.html
assets/          # lessons, UI, simulations, runner and worker
programs/        # exp-01 ... exp-36, including exp-20/shop
runner/          # Java bridge source and compiled JAR
scripts/         # runtime installation script
.github/workflows/pages.yml
local_server.py
start-lab.bat
start-lab.sh
README.md
TEST_REPORT.md
LICENSE
.nojekyll
```

## License and credit

The original lab content and integration code are MIT-licensed. The separately fetched java-web runtime is AGPL-3.0-only, and its bundled OpenJDK and other components retain their own licenses. The runtime installation publishes its upstream source archive and notices alongside the deployed runtime. The original Java examples and the bridge source are included in this repository. Developed by **[Sanjay Makwana](https://github.com/sunnymac)**. If useful, please star the repository and share it with students and educators.

GitHub: https://github.com/sunnymac
