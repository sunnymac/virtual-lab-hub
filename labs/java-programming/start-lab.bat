@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (py -3 local_server.py) else (python local_server.py)
pause
