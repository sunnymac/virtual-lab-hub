# Reviewing Machine Learning locally

Machine Learning is already registered once in `config/laboratories.json`. Its identifier, numbered URLs and progress keys remain stable. The initial ZIP registration helper is historical. No registration or extraction is needed.

From the repository root, use Python 3.11+ and Node 22.13+.

```powershell
python scripts/build.py
python tests/validate.py
python -m http.server 8000 --bind 127.0.0.1 --directory ..
```

Open the [hub](http://127.0.0.1:8000/virtual-lab-hub/) or the [Machine Learning directory](http://127.0.0.1:8000/virtual-lab-hub/labs/machine-learning/). Stop the server with Ctrl+C. This loopback preview serves the parent of the repository so that the project prefix matches Pages.

See the [lab guide](labs/machine-learning/README.md) for browser runtime and dataset limits, the [test report](MACHINE-LEARNING-TEST-REPORT.md) for acceptance results and the [developer guide](docs/DEVELOPER_GUIDE.md) for release checks. Leave publication to the maintainer.
