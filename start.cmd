@echo off
rem Starts Codeling and opens it in your browser. Press Ctrl+C in this window to stop it.
cd /d "%~dp0"
if not defined PORT set PORT=8080
start "" /b powershell -NoProfile -Command "while (1) { try { Invoke-WebRequest -UseBasicParsing http://localhost:%PORT%/healthz | Out-Null; Start-Process http://localhost:%PORT%; break } catch { Start-Sleep 2 } }"
docker info >nul 2>&1 && ( docker compose up %* & goto :eof )
wsl -d Ubuntu -u root -- docker info >nul 2>&1 && ( wsl -d Ubuntu -u root -- env PORT=%PORT% docker compose up %* & goto :eof )
echo Docker isn't installed or isn't running.
echo Get Docker Desktop from https://www.docker.com/products/docker-desktop, start it, and run this file again.
pause
exit
