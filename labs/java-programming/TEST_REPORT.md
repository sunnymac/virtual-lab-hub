# Validation report · v1.1

## Verified in this build

- 36/36 prescribed and supplementary Java entry programs ran through the new local compiler/execution engine using OpenJDK 21. All matched their expected sample output (experiment 32 accepts any worker order followed by Server stopped). This includes the three package support files, file handling, serialization and multithreading.
- Modified arithmetic program, custom Scanner input, syntax-error diagnostics, runtime exception and infinite-loop timeout all passed.
- HTTP local API successfully compiled and executed an edited program, and cancellation of an infinite loop returned Stopped.
- Java bridge compiled with `javac --release 17`; its desktop-JDK tests for dynamic compilation, stdin, arguments and compilation errors passed. This does not prove browser runtime compatibility.
- JavaScript syntax checks and Python syntax checks passed.
- Mini project directory, project source data, routes, navigation and homepage count removed. The 36 graphical visualizers and all experiment data are retained unchanged.

## Not verified

- Direct browser navigation to the local HTTP server was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). The local HTTP API was independently exercised using Python HTTP requests. Browser UI and persistence need testing on a real machine.
- The build environment has no npm/GitHub network access. The java-web runtime is not included in this ZIP. GitHub Actions installation and deployment, runtime APIs and real browser compilation/execution have not been tested end-to-end. The installation script pins version 0.1.3, checks for the runtime bundle and requires exact upstream source metadata before publication. If it fails, use the tested local launcher rather than assuming browser execution is available.
- Browser file handling, serialization, multithreading, class loading and worker cancellation are not yet validated. Browser execution uses a new worker per run and a two-minute timeout; virtual files may persist. The local implementation has ten-second program and twenty-second compilation time limits; local code is trusted only, not sandboxed.

## Scope

All prescribed practicals, the four additional practicals and existing explanatory content remain. Java simulations do not execute arbitrary source. No external compiler service is included. The syllabus typo CocidParameters is represented as CovidParameters; example patient data are fictional. Experiment 32 is a simulated request dispatcher, not a socket server.
