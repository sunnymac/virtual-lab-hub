# Working on Virtual Lab Hub

The repository is a static Pages project. Start in docs/DEVELOPER_GUIDE.md. Preserve existing URLs, practical numbering, subject-specific simulations, interpreter workers, keyboard access, credits, local progress records and licenses. Keep examples practical. Avoid extra theory modules, manual downloads and unrelated mini-projects.

Edit assets/platform.css for common tokens and assets/platform.js for shared navigation, search, preferences and teaching. Avoid new globals. Do not hand-edit the generated catalog. Add subject data under labs and register it in config/laboratories.json. Use scripts/create.py and templates/activity.html for new material. Test an invalid input, boundary and known result for every simulation. Run scripts/build.py, tests/validate.py and tests/browser.py using Python. Check all viewport widths, both themes, keyboard navigation, direct loads, quizzes, reset, teaching mode and local storage.

Use a feature branch and reviewed pull request. Verify backups, successful CI and actual runtime availability first. Never force push. Verify live Pages and old-to-new URLs before changing any legacy repository. Keep unresolved problems in the audit.
