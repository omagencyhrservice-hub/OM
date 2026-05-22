@echo off
cd /d "%~dp0"
echo Starting OM Agency website...
echo.
echo Open in your browser:  http://localhost:3000
echo Live domain (after deploy):  https://www.omagency.in
echo.
start http://localhost:3000
npm run dev
