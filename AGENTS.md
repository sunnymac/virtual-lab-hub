# Working on Virtual Lab Hub

The repository is a static Pages project. Start in docs/DEVELOPER_GUIDE.md. Preserve existing URLs, practical numbering, subject-specific simulations, interpreter workers, keyboard access, credits, local progress records and licenses. Keep examples practical. Avoid extra theory modules, manual downloads and unrelated mini-projects.

Edit assets/platform.css for common tokens and assets/platform.js for shared navigation, search, preferences and teaching. Avoid new globals. Do not hand-edit the generated catalog. Add subject data under labs and register it in config/laboratories.json. Use scripts/create.py and templates/activity.html for new material. Test an invalid input, boundary and known result for every simulation. Run scripts/build.py, tests/validate.py and tests/browser.py using Python. Check all viewport widths, both themes, keyboard navigation, direct loads, quizzes, reset, teaching mode and local storage.

Use a feature branch and reviewed pull request. Verify backups, successful CI and actual runtime availability first. Never force push. Verify live Pages and old-to-new URLs before changing any legacy repository. Keep unresolved problems in the audit.

## Reusable lab conventions

- Follow the hub shell, typography, theme tokens, cards and responsive breakpoints. Keep short explanations inside the relevant practical. Omit institutional branding and academic subject codes.
- Put an editable, resettable experiment first. Compute results from visible inputs. Provide real bounded interpreters where feasible, label any limited models precisely and pair plots with numerical alternatives. Include guided and independent work, explained quiz answers and viva prompts.
- Preserve stable IDs, native behavior, existing URLs and the hub’s self-assessment model. Register each subject once. Derive totals from enabled records and expectations from the fixtures actually seeded.
- Keep Pages paths relative, text I/O explicitly UTF-8 and filenames portable across Windows and Linux. Load large dependencies on demand, pin versions, document sources, sizes and limitations and retain their licenses. Keep private data, drafts, uploads and credentials out of analytics and source control.
- Exercise real controls, edited code, errors, cancellation, numeric boundaries, known answers, accessibility and mobile layouts under the project prefix. Record unresolved checks honestly. Never automatically commit, push, merge or deploy. Leave publication to an explicitly authorized maintainer.
- Keep browser runtimes opt-in and disposable. Test modified student code through the actual editor and include matching source, notices and build instructions with redistributed runtime packages.
