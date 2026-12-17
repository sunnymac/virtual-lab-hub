# Developer and release guide

## Structure and editing

The site runs as ordinary static files under /virtual-lab-hub/. Serve the parent directory on loopback for project-path testing. Shared scripts derive the root from their own URL. The assets directory holds the shared catalog, platform code, subject styling, icons and analytics. scripts/build.py reads config/laboratories.json and labs/*/lab.json. It regenerates the landing pages, activity metadata, monogram icons and assets/catalog.js. Edit templates/hero.html for the original illustration. Maintain the four top-level page layouts in the builder and platform.js.

Use platform.css to change the navy #102b4e and mint #86e3d5 identity, --vh-* tokens, system type, 16 px card radius and spacing. The platform menu collapses at 840 px. Use visible keyboard focus, labelled controls, a live output region, sufficient contrast and a reset action. Keep wide tables and code scrollable within their panel. Use the existing native subject toolbar for lesson-specific navigation. The shared shell adds hub navigation, the activity picker, progress controls and the footer. Subject engines live under their lab folder. Preserve their element IDs and load order.

## Add content

Run `python3 scripts/create.py numerical-methods "Numerical Methods"` once for a new subject. Replace the sample metadata and example. Duplicate templates/activity.html at the subject root, replace SLUG and TITLE, and add an items record with stable string id, title, description, keywords, extra boolean and path. Use a local HTML filename or register a hash with the subject router. Never reuse a deleted id. Choose a unique short mark. Add a subject README and license. Run the build and both tests. The activity example includes labelled input, output, a resettable calculation, example code and a nested quiz. Use textContent for user data. Use a dedicated worker for a real interpreter and label any examples that do not run. Verify invalid input and numeric boundaries.

For teaching, use the shared toggle. The adapter forwards to existing native buttons #faculty, #mode or #present. For a new demonstration expose a labelled native control and reflect its state on body.faculty. It is a presentation aid. Keyboard users must reach the teaching controls and return to student mode. Search matches normalized subject and lesson terms from the catalog. Update descriptions and keywords in lab.json and rebuild.

## Progress and privacy

The origin-local keys vlh:v2:preferences and vlh:v2:progress hold display options and a version 2 record. The exported record has unique arrays done, saved, recent, visited and migrated. Entries use subject:activity strings. Import validates known IDs, caps input at 1 MB and merges after confirmation. Reset clears the dashboard after confirmation and retains the migration markers. Legacy records are read on first encounter and left in place. The shared check mark records independent self-assessment. Native completions are observed on clicks. Dashboard changes do not rewrite native quiz records or individual lesson scores. Same-origin storage is necessary. A different device, private window, custom domain or cleared storage can prevent recovery. The original hub theme is used when available.

GoatCounter retains the existing account. Only production sends path events, without arbitrary query or fragment text. Historical lab paths and new paths differ. No public totals are displayed. Confirm receipt on the service before reporting statistics.

## Verification and releases

Run the README commands and `python3 -m pip install playwright==1.56.0`, `python3 -m playwright install chromium`, then `python3 tests/browser.py`. Evidence contains screenshots and width measurements. Inspect keyboard order, contrast, animation, answer visibility, zoom, touchscreen input and worker output manually. Use the browser network panel to diagnose unavailable CDN scripts. For Java read the runtime section in THIRD_PARTY_NOTICES.md and run the installer under labs/java-programming/scripts only in a clean build tree after license review. Verify real compilation before release. Rebuild if metadata is stale. For blank pages check relative script paths and browser errors. Never clear all browser storage to troubleshoot.

Update CHANGELOG.md and the audit. Validate each backup against docs/sources.json and compare latest main before opening a pull request. Include all generated files. The original Pages source is main at the repository root. Confirm the published tree size and required runtimes, run checks, merge through normal GitHub controls and inspect Pages deployment status. Verify each direct URL and legacy target in production. Run `python3 scripts/redirects.py` for staged redirects in a sibling directory. Test them on a separate preview origin including queries and hashes before updating legacy sites. Add a migration notice in each original README. Retain the old sites whenever destinations fail. Keep redirect hosts active.

For rollback restore any changed legacy serving files first, using reviewed revert commits. Revert the hub merge via pull request and verify the original routes and deployment. Compare against backup/pre-monorepo-v2. Never reset a shared branch or overwrite history.

## Pages workflow for 2.0

Use GitHub Actions as the Pages source for the unified site. The original branch-root configuration is the fallback for the original snapshot only. The workflow in .github/workflows/stage-vlh.yml supersedes standalone deployment instructions in imported READMEs. It uses three read-only checks on Ubuntu 24.04, then creates a static Pages artifact. The package includes the Java runtime, corresponding source and notices. Only a push on main can deploy it. The deployment job has Pages and OIDC permissions only. Its live verification checks the published subject links, metadata, browser exceptions and mobile widths. Use the run summary to retrieve the browser-evidence and accessibility artifacts within seven days.

For rollback to the pre-migration platform, revert the release via a reviewed pull request, verify its comparison with backup/pre-monorepo-v2, then restore the original main / (root) Pages source. If an earlier 2.0 release is needed, revert just the failing change and let the workflow retest. Do not restore the one-time import job. Root labs.js, labs.json, script.js and vlh-analytics.js are original compatibility files and are excluded from the Pages artifact. Edit config/laboratories.json and each subject's lab.json instead.
