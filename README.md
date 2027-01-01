# Virtual Lab Hub 2.0

Interactive engineering laboratories by [Sanjay Makwana](https://github.com/sunnymac). [Open the public hub](https://sunnymac.github.io/virtual-lab-hub/) · [Report an issue](https://github.com/sunnymac/virtual-lab-hub/issues) · [Contribute](CONTRIBUTING.md)

The [laboratory directory](https://sunnymac.github.io/virtual-lab-hub/#directory) derives activity counts from the current catalogue. [Machine Learning](labs/machine-learning/README.md) includes 15 practicals with editable data, trained models, Python and PROLOG workspaces, quizzes and viva questions. Use Search to find an algorithm or lab. Choose a lesson, try its interactive controls and mark it complete. Bookmarks and progress stay in this browser. Use Dashboard to transfer them as JSON. Faculty Mode enlarges text and enables available teaching controls.

## Run locally

Use Python 3.11+ and Node 22.13+. Run the following commands from the repository root.

```sh
python3 scripts/build.py
python3 tests/validate.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory ..
```

Visit [localhost](http://127.0.0.1:8000/virtual-lab-hub/). Some interpreters need internet access and Java requires extra setup. See [maintenance and testing](docs/DEVELOPER_GUIDE.md), [license scope](LICENSE), [dependency notes](THIRD_PARTY_NOTICES.md), [migration status](docs/VIRTUAL_LAB_HUB_V2_AUDIT_REPORT.md) and [AI guide](docs/AI_DEVELOPMENT_GUIDE.md).

If you find the lab useful, star [the project](https://github.com/sunnymac/virtual-lab-hub).
