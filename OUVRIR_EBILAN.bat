@echo off
chcp 65001 >nul
cd /d "%~dp0"
title E-BILAN - demarrage

echo.
echo  ========================================
echo    E-BILAN - preparation automatique
echo  ========================================
echo.

if not exist "frontend\node_modules\next\package.json" (
    echo [1/3] Installation du site web ^(premiere fois^)...
    call npm install --prefix frontend --legacy-peer-deps
    if errorlevel 1 (
        echo ERREUR: installation frontend echouee.
        pause
        exit /b 1
    )
) else (
    echo [OK] Site web deja installe.
)

if not exist "backend\node_modules\express\package.json" (
    echo [2/3] Installation du serveur API...
    call npm install --prefix backend
    if errorlevel 1 (
        echo ERREUR: installation backend echouee.
        pause
        exit /b 1
    )
) else (
    echo [OK] Serveur API deja installe.
)

if not exist "shared\node_modules\zod\package.json" (
    echo [3/3] Installation des modules partages...
    call npm install --prefix shared
    if errorlevel 1 (
        echo ERREUR: installation shared echouee.
        pause
        exit /b 1
    )
) else (
    echo [OK] Modules partages deja installes.
)

echo.
echo Demarrage du serveur API sur le port 5000...
start "E-BILAN - API" cmd /k "%~dp0start-backend.cmd"

echo Attente de l'API ^(5 secondes^)...
timeout /t 5 /nobreak >nul

echo Demarrage du site sur le port 3100 ^(evite conflit avec VPN / autres apps^)...
start "E-BILAN - Site" cmd /k "%~dp0start-frontend.cmd"

echo Attente du chargement du site ^(15 secondes^)...
timeout /t 15 /nobreak >nul

echo Ouverture du navigateur...
start "" "http://127.0.0.1:3100"

echo.
echo  ========================================
echo   Termine.
echo   Gardez les 2 fenetres noires ouvertes
echo   pendant que vous utilisez le site.
echo   Fermez-les pour arreter les serveurs.
echo  ========================================
echo.
pause
