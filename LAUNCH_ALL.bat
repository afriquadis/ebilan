@echo off
REM ========================================
REM E-BILAN LAUNCH SCRIPT - Batch
REM ========================================
REM Ce script lance complètement l'application E-BILAN

setlocal enabledelayedexpansion

set ROOTDIR=%CD%
set BACKENDDIR=%ROOTDIR%\backend
set FRONTENDDIR=%ROOTDIR%\frontend

echo =====================================
echo.
echo 🚀 E-BILAN LAUNCHER
echo.
echo =====================================
echo.

REM Étape 1: Vérifier Node.js et npm
echo [1/4] ✓ Vérification des outils...
node --version >nul 2>&1
if errorlevel 1 (
    echo ✗ ERREUR: Node.js n'est pas installé
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODEVERSION=%%i
echo   ✓ Node.js: !NODEVERSION!

npm --version >nul 2>&1
if errorlevel 1 (
    echo ✗ ERREUR: npm n'est pas installé
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPMVERSION=%%i
echo   ✓ npm: !NPMVERSION!
echo.

REM Étape 2: Installation des dépendances
echo [2/4] ✓ Installation des dépendances...
echo   • Frontend...
cd /d "%FRONTENDDIR%"
call npm install
if errorlevel 1 (
    echo ✗ Erreur lors de l'installation du frontend
    pause
    exit /b 1
)
echo   ✓ Frontend prêt
echo.
echo   • Backend...
cd /d "%BACKENDDIR%"
call npm install
if errorlevel 1 (
    echo ✗ Erreur lors de l'installation du backend
    pause
    exit /b 1
)
echo   ✓ Backend prêt
echo.

REM Étape 3: Lancer le backend
echo [3/4] ✓ Lancement du backend (port 5000)...
cd /d "%BACKENDDIR%"
start "E-BILAN Backend" cmd /k npm run dev

timeout /t 3 /nobreak >nul

REM Étape 4: Lancer le frontend
echo [4/4] ✓ Lancement du frontend (port 3000)...
cd /d "%FRONTENDDIR%"
start "E-BILAN Frontend" cmd /k npm run dev

timeout /t 5 /nobreak >nul

REM Récapitulatif
echo.
echo =====================================
echo ✅ APPLICATION DÉMARRÉE!
echo =====================================
echo.
echo 📍 URLs:
echo    Backend:  http://localhost:5000
echo    Frontend: http://localhost:3000
echo.
echo ⏹️  ARRÊTER L'APPLICATION:
echo    Fermez les fenêtres "E-BILAN Backend" et "E-BILAN Frontend"
echo.
pause
