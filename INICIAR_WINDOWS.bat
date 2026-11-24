@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo ERROR: Instala Node.js 20 o superior y vuelve a ejecutar.
 pause
 exit /b 1
)
echo Abre http://127.0.0.1:3000 en tu navegador.
node server.js
pause
