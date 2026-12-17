"""Legacy command for rebuilding the consolidated catalog."""
import os,runpy
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
runpy.run_path('scripts/build.py',run_name='__main__')
