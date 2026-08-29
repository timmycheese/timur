@echo off
setlocal

set "SITE_ROOT=%~dp0"
set "NODE_EXE=node"
set "NODE_ON_PATH=0"

where node >nul 2>nul
if not errorlevel 1 set "NODE_ON_PATH=1"
if "%NODE_ON_PATH%"=="0" set "NODE_EXE=C:\Users\ogrenci8\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if "%NODE_ON_PATH%"=="0" if not exist "%NODE_EXE%" (
  echo Node.js bulunamadi. Lutfen Node.js yukleyin: https://nodejs.org
  pause
  exit /b 1
)

if not exist "%SITE_ROOT%node_modules\vite\bin\vite.js" (
  echo Proje bagimliliklari bulunamadi. Lutfen once pnpm install veya npm install calistirin.
  pause
  exit /b 1
)

start "Tim Cheese - Local Server" /min cmd /c ""%NODE_EXE%" "%SITE_ROOT%node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 5173 --strictPort"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:5173/"
exit
