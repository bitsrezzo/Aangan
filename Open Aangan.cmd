@echo off
cd /d "%~dp0"
start "" /b node serve.cjs
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:3278
echo Keep this window open while viewing Aangan. Close it to stop this server.
pause >nul
