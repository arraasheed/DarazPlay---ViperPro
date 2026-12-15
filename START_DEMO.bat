@echo off
cd /d "C:\Users\arraa\Desktop\Daraz_Play_Discribe"
echo.
echo ==========================================
echo   DarazPlay Local Demo Launcher
echo ==========================================
echo.
echo 1. Starting local server on port 4300...
node mirror\serve.js > NUL 2>&1
timeout /t 2 /nobreak > NUL
echo.
echo 2. Opening browser to http://localhost:4300/bd/bn...
start "DarazPlay" http://localhost:4300/bd/bn
echo.
echo 3. Demo is running. Screenshots saved to mirror/shots/.
echo 4. Press Ctrl+C to stop the server and exit.
echo.
echo ==========================================
:wait
timeout /t 120 /nobreak > NUL
goto wait
