# Verification report

- All 37 laboratory source files and all 12 mini-project files compiled using GCC in C++17 mode with `-Wall -Wextra -pedantic`.
- Each program was executed with its documented sample input in an isolated temporary working directory. All 49 exited normally and matched the documented sample output after normalizing whitespace.
- JavaScript syntax checks passed for application and simulator scripts.
- Chromium UI checks exercised all 11 main sections, all 37 experiment pages and all 12 project pages, simulator next/reset buttons, selected prime and stack scenarios, quiz feedback, faculty mode, theme switching, mobile navigation and progress/code save-and-restore through the storage interface. No uncaught JavaScript errors were reported. The test harness loaded the HTML/CSS/JS directly and used a mock localStorage because the environment blocked normal browser navigation. Real browser persistence and GitHub Pages hosting should be smoke-tested after deployment.
- The external OneCompiler embed uses the provider's documented postMessage integration. Live network access was unavailable here, so remote compilation, iframe load, input transfer and file-system behavior could not be verified. The external editor requires internet; local C++ compiler instructions and downloadable source are included as fallback. There is no bundled offline C++ compiler.
- The site is a static educational resource: simulations represent the relevant concepts and are not a general C++ execution engine. Practice progress is self-reported, not a secure grading system. Mini-projects are compact introductory implementations, not production systems. The code is tested on the documented sample inputs, not exhaustively for arbitrary inputs.

## Version 1.1 — visual simulation regression checks

- All 37 standalone visualizer routes (`#visual/1` through `#visual/37`) and all 37 full practical pages render a graphical teaching panel. Next-step/reset controls were exercised on every standalone model.
- Tested the Student class/object builder: create object, display individual data, remove object, reject invalid marks, and reset to initial objects.
- Tested all six inheritance options, verifying diagram node/edge counts and selected buttons; tested reset.
- Tested the reference/value model: input 10, by-value execution gives caller 10 and parameter 15; by-reference execution gives caller and parameter 15.
- Tested stack push/pop, home and navigation, all 12 project routes, theme switching, and mobile viewport width for the featured models. No uncaught JavaScript errors occurred.
- Chromium tests used direct HTML/CSS/script loading with mocked storage because normal localhost browser navigation failed in this environment. Live GitHub Pages deployment and external compiler execution remain unverified.
- The original 49 C++ source programs are unchanged from version 1.0, so their previous compilation and sample-output verification remains applicable. The graphical models are illustrative, not arbitrary C++ execution traces.
