# Packaging validation

- `node tests/engine.test.js`: PASS — 97 assertions covering SHA-256 against Node crypto (including Unicode and boundary-length messages), chain tampering, spend reservation, supply, Merkle inclusion and changed records, toy RSA, script errors, gas and actual P-256 signature verification.
- All 18 `.mjs` example files: PASS — executed under Node 22.
- `python tests/browser_smoke.py`: PASS — 74 in-memory interface routes (4 general, 25 full prescribed practicals, 45 simulation routes). Default action checks except secure-context signature pages; state/edge checks for chain repair, overspend, uint256 rejection, arrays, Paxos, Merkle, incomplete trade approvals, actual mining, JavaScript worker execution, faculty/theme and quiz alignment at 1400 and 390 px.
- No browser page errors during the test run. The in-memory origin was not a suitable secure origin for Web Crypto; actual signing was tested under Node Web Crypto, not browser HTTPS.
- Solidity/EVM compilation, Angular install/build, real Geth/Ganache/MetaMask, and live GitHub Pages deployment were not tested. No such external runtime is represented as running inside the static site.
- After the browser test, the Angular download link, supplementary lesson link, JSON output formatting and sidebar contrast were improved; syntax, local file links and ZIP integrity rechecked.
