@echo off
chcp 65001 >nul
title Son Sinyal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js bulunamadi. https://nodejs.org adresinden kurup tekrar deneyin. & pause & exit /b 1)
if not exist node_modules\ws call npm install --omit=dev
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:1912"
node server.mjs
pause
