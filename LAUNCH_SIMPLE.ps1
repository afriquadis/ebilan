# ========================================
# E-BILAN LAUNCH SCRIPT - SIMPLE
# ========================================

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "🚀 E-BILAN LAUNCHER" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Étape 1: Lancer le backend
Write-Host "[1/2] ✓ Lancement du backend..." -ForegroundColor Yellow
Set-Location ".\backend"
Start-Process -FilePath "npm" -ArgumentList "run", "dev" -NoNewWindow
Write-Host "  ✓ Backend démarré sur http://localhost:5000" -ForegroundColor Green

# Attendre un peu
Start-Sleep -Seconds 3

# Étape 2: Lancer le frontend
Write-Host "[2/2] ✓ Lancement du frontend..." -ForegroundColor Yellow
Set-Location "..\frontend"
Start-Process -FilePath "npm" -ArgumentList "run", "dev" -NoNewWindow
Write-Host "  ✓ Frontend démarré sur http://localhost:3000" -ForegroundColor Green

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "✅ APPLICATION DÉMARRÉE!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "📍 URLs:" -ForegroundColor Cyan
Write-Host "  • Frontend: http://localhost:3000" -ForegroundColor Green
Write-Host "  • Backend:  http://localhost:5000" -ForegroundColor Green
Write-Host ""
Write-Host "⏹️  ARRÊTER: Fermez les fenêtres des terminaux" -ForegroundColor Yellow
Write-Host ""

# Garder la fenêtre ouverte
Write-Host "Appuyez sur une touche pour quitter..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")