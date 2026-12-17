# Validation report

- 15 practicals mapped to the supplied DBMS syllabus, in the original order (30 lab hours).
- 67 SQLite examples tested against the local SQLite engine; intentional failures matched expectations and tabular outputs matched saved previews.
- 23 JavaScript simulator configurations tested with default inputs and 19 additional assertions, including failed constraints, unmatched joins, rollback, missing cursor rows, deadlock-related schedules, timestamp ordering, and recovery.
- 43 browser UI routes exercised with in-memory HTML and bundled scripts, including step navigation, saved query previews and quiz submission; no page errors reported.
- Local Python HTTP API exercised separately with database reset, queries, transaction, rollback and session close.
- Syntax checks passed for both JavaScript application files.

## Limitations

Direct browser navigation to localhost was blocked by the restricted development environment. Browser UI tests used in-memory HTML with the CDN intentionally blocked to verify the preview fallback, so live browser WebAssembly execution and the browser-to-local-server integration were not end-to-end tested. The pinned CDN dependency could not be downloaded in the sandbox. GitHub Pages deployment has not been performed. Oracle scripts were reviewed, but genuine Oracle SQL/PLSQL execution was not tested; SQLite cannot execute Oracle PL/SQL or DCL. Visual simulations are guided models of the supplied scenarios, not arbitrary PL/SQL interpreters or full DBMS implementations. Progress and notes are local to a browser. No production database/security guarantees are implied.
