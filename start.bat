@echo off
title NanoPredict AI — Biomedical Research Platform
echo ========================================================================
echo   NanoPredict AI
echo   AI-Enhanced Biomaterials for Cancer Therapy
echo ========================================================================
echo.

cd /d "%~dp0"

if not exist "backend\.venv\Scripts\python.exe" (
    echo [ERROR] Python virtual environment not found at backend\.venv
    echo Please run the setup instructions in README.md first.
    pause
    exit /b 1
)

if not exist "frontend\dist\index.html" (
    echo [INFO] Frontend production build not found. Building React UI...
    cd frontend
    call npm.cmd run build
    cd ..
)

echo [INFO] Starting NanoPredict AI server on 0.0.0.0:8000
echo [INFO] Laptop URL : http://127.0.0.1:8000
echo [INFO] Phone URL  : http://172.17.34.143:8000 (on same Wi-Fi; IP may change)
echo [INFO] Press Ctrl+C in this window to stop the application.
echo.

start "" "http://127.0.0.1:8000"

cd backend
".venv\Scripts\python.exe" -m uvicorn app.main:app --host 0.0.0.0 --port 8000
