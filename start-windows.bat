@echo off
cd /d "%~dp0"
if not exist dist\index.html (call npm install && call npm run build)
start http://localhost:8080
node server\index.mjs
pause
