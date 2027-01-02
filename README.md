# Virtual Lab Hub 2.0

Interactive engineering laboratories by [Sanjay Makwana](https://github.com/sunnymac). [Open the public hub](https://sunnymac.github.io/virtual-lab-hub/) · [Report an issue](https://github.com/sunnymac/virtual-lab-hub/issues) · [Contribute](CONTRIBUTING.md)

The [laboratory directory](https://sunnymac.github.io/virtual-lab-hub/#directory) derives activity counts from the current catalogue. [Machine Learning](labs/machine-learning/README.md) includes 15 practicals with editable data, trained models, Python and PROLOG workspaces, quizzes and viva questions. Use Search to find an algorithm or lab. Choose a lesson, try its interactive controls and mark it complete. Bookmarks and progress stay in this browser. Use Dashboard to transfer them as JSON. Faculty Mode enlarges text and enables available teaching controls.

## Run locally

Use Python 3.11+ and Node 22.13+. Run the following commands from the repository root.

```sh
python3 scripts/build.py
python3 tests/validate.py
python3 scripts/os_runtime.py
python3 scripts/preview.py
```

Visit [localhost](http://127.0.0.1:8000/virtual-lab-hub/). Some interpreters need internet access and Java requires extra setup. See [maintenance and testing](docs/DEVELOPER_GUIDE.md), [license scope](LICENSE), [dependency notes](THIRD_PARTY_NOTICES.md), [migration status](docs/VIRTUAL_LAB_HUB_V2_AUDIT_REPORT.md) and [AI guide](docs/AI_DEVELOPMENT_GUIDE.md).

If you find the lab useful, star [the project](https://github.com/sunnymac/virtual-lab-hub).

## Laboratories

Android Programming, Blockchain Technology, C++ Programming, Cyber Security, Data Structures and Algorithms, Database Management Systems, Departmental Workshop, Fundamentals of Programming, Internet of Things, Machine Learning, Object-Oriented Programming with Java, [Operating System](labs/operating-system/), Python Programming and Soft Computing.

[Operating System](labs/operating-system/README.md) combines a disposable Linux guest, editable shell and native C examples, CPU, memory and disk traces, and a Docker lifecycle simulation. The Linux preparation command above requires curl and internet access once on a clean checkout. Reading and algorithm work do not need the VM. For a release, use the workflow that includes corresponding source. See the [acceptance report](docs/OS-ACCEPTANCE.md).
