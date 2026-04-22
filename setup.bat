@echo off
REM E-BILAN Setup Script for Windows
REM This script helps automate the initial setup

echo.
echo 🚀 E-BILAN by AFRIQUADIS - Setup Script (Windows)
echo =====================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js is not installed.
    echo Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js installed: %NODE_VERSION%

REM Check if Yarn is installed
where yarn >nul 2>nul
if errorlevel 1 (
    echo ⚠️  Yarn not found. Installing Yarn globally...
    call npm install -g yarn
) else (
    for /f "tokens=*" %%i in ('yarn --version') do set YARN_VERSION=%%i
    echo ✅ Yarn installed: %YARN_VERSION%
)

echo.
echo 📦 Installing dependencies...
call yarn install

echo.
echo ✅ Setup complete!
echo.
echo 📝 Next steps:
echo.
echo 1. Configure Firebase:
echo    - Go to https://console.firebase.google.com
echo    - Create a new project called 'E-BILAN'
echo    - Create Web and Service Account credentials
echo.
echo 2. Create environment files:
echo    - Copy frontend\\.env.example to frontend\\.env.local
echo    - Copy backend\\.env.example to backend\\.env
echo    - Fill in your Firebase credentials
echo.
echo 3. Start development servers:
echo    PowerShell 1: cd frontend; yarn dev
echo    PowerShell 2: cd backend; yarn dev
echo.
echo 4. Open http://localhost:3000 in your browser
echo.
echo 📚 For detailed setup instructions, see:
echo    - QUICKSTART.md (5-minute setup)
echo    - docs/SETUP.md (complete guide)
echo.
pause
