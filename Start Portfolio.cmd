@echo off
cd /d "%~dp0"
if not exist "node_modules\vite\bin\vite.js" (
  echo Installing portfolio dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo Installation failed. Please check your Node.js installation.
    pause
    exit /b 1
  )
)
echo Starting your portfolio and opening the browser...
call npm.cmd run dev -- --open
if errorlevel 1 (
  echo The portfolio could not start. Review the message above.
  pause
)
