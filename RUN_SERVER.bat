@echo off
REM ========================================
REM SecureAuth - Quick Start Script
REM ========================================
REM This script automatically starts the HTTP server
REM and opens the application in your default browser

title SecureAuth - Local Server

echo.
echo ========================================
echo   SecureAuth Authentication App
echo   Starting Local Server...
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo [*] Python found! Starting HTTP server...
    echo.
    echo Server running at: http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    timeout /t 2 /nobreak
    
    REM Start Python HTTP server
    python -m http.server 8000
) else (
    echo [X] Python not found!
    echo.
    echo Please install Python from: https://www.python.org/downloads/
    echo.
    echo Alternatively, you can:
    echo   1. Install Node.js and use: npm install -g http-server
    echo   2. Use VS Code Live Server extension
    echo   3. Open index.html directly in your browser
    echo.
    pause
    exit /b 1
)
