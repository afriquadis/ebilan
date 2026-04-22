# ========================================
# E-BILAN LAUNCH SCRIPT - PowerShell
# ========================================
# Ce script lance complètement l'application E-BILAN
# Usage: .\LAUNCH_ALL.ps1

$rootDir = Get-Location
$backendDir = Join-Path $rootDir "backend"
$frontendDir = Join-Path $rootDir "frontend"

# Couleurs pour l'affichage
$colors = @{
    'Success' = [System.ConsoleColor]::Green
    'Info' = [System.ConsoleColor]::Cyan
    'Warning' = [System.ConsoleColor]::Yellow
    'Error' = [System.ConsoleColor]::Red
}

function Write-Colored {
    param([string]$Text, [System.ConsoleColor]$Color = 'White')
    Write-Host $Text -ForegroundColor $Color
}

Write-Colored "=====================================" -Color $colors['Info']
Write-Colored "🚀 E-BILAN LAUNCHER" -Color $colors['Info']
Write-Colored "=====================================" -Color $colors['Info']
Write-Host ""

# Étape 1: Vérifier Node.js et npm
Write-Colored "✓ ÉTAPE 1: Vérification des outils" -Color $colors['Info']
try {
    $nodeVersion = node --version 2>$null
    $npmVersion = npm --version 2>$null
    Write-Colored "  ✓ Node.js: $nodeVersion" -Color $colors['Success']
    Write-Colored "  ✓ npm: $npmVersion" -Color $colors['Success']
} catch {
    Write-Colored "  ✗ Erreur: Node.js ou npm non installés" -Color $colors['Error']
    exit 1
}
Write-Host ""

# Étape 2: Installation des dépendances
Write-Colored "✓ ÉTAPE 2: Installation des dépendances" -Color $colors['Info']
Write-Colored "  • Installation des dépendances globales..." -Color $colors['Info']

try {
    # Installer yarn globalement s'il n'existe pas
    yarn --version 2>$null | Out-Null
    if ($?) {
        Write-Colored "  ✓ Yarn est installé" -Color $colors['Success']
    } else {
        Write-Colored "  • Installation de yarn..." -Color $colors['Info']
        npm install -g yarn 2>$null | Out-Null
        Write-Colored "  ✓ Yarn installé" -Color $colors['Success']
    }
} catch {
    Write-Colored "  ⚠ Avertissement: Yarn n'a pas pu être installé, utilisation de npm" -Color $colors['Warning']
}

Write-Colored "  • Installation des dépendances frontend..." -Color $colors['Info']
Set-Location $frontendDir
npm install 2>&1 | ForEach-Object {
    if ($_ -match "added|up to date") {
        Write-Colored "  ✓ $_" -Color $colors['Success']
    }
}
Write-Colored "  ✓ Frontend prêt" -Color $colors['Success']

Write-Colored "  • Installation des dépendances backend..." -Color $colors['Info']
Set-Location $backendDir
npm install 2>&1 | ForEach-Object {
    if ($_ -match "added|up to date") {
        Write-Colored "  ✓ $_" -Color $colors['Success']
    }
}
Write-Colored "  ✓ Backend prêt" -Color $colors['Success']

Set-Location $rootDir
Write-Host ""

# Étape 3: Lancer le backend
Write-Colored "✓ ÉTAPE 3: Lancement du backend" -Color $colors['Info']
Write-Colored "  • Démarrage du serveur backend (port 5000)..." -Color $colors['Info']

$backendProcess = Start-Process -FilePath "npm" -ArgumentList "run", "dev" `
    -WorkingDirectory $backendDir -NoNewWindow -PassThru

Start-Sleep -Seconds 3

# Vérifier si le backend est actif
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/health" -TimeoutSec 5 -ErrorAction Stop
    Write-Colored "  ✓ Backend opérationnel" -Color $colors['Success']
} catch {
    Write-Colored "  • Backend en cours de démarrage... Patientez 5 secondes" -Color $colors['Warning']
    Start-Sleep -Seconds 5
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:5000/health" -TimeoutSec 5 -ErrorAction Stop
        Write-Colored "  ✓ Backend opérationnel" -Color $colors['Success']
    } catch {
        Write-Colored "  ⚠ Le backend met du temps à démarrer, continuez..." -Color $colors['Warning']
    }
}
Write-Host ""

# Étape 4: Lancer le frontend
Write-Colored "✓ ÉTAPE 4: Lancement du frontend" -Color $colors['Info']
Write-Colored "  • Démarrage du serveur frontend (port 3000)..." -Color $colors['Info']

$frontendProcess = Start-Process -FilePath "npm" -ArgumentList "run", "dev" `
    -WorkingDirectory $frontendDir -NoNewWindow -PassThru

Start-Sleep -Seconds 5

# Vérifier si le frontend est actif
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000" -TimeoutSec 5 -ErrorAction Stop
    Write-Colored "  ✓ Frontend opérationnel" -Color $colors['Success']
} catch {
    Write-Colored "  • Frontend en cours de démarrage... Cela peut prendre 30-60 secondes" -Color $colors['Warning']
}
Write-Host ""

# Récapitulatif
Write-Colored "=====================================" -Color $colors['Success']
Write-Colored "✅ APPLICATION DÉMARRÉE!" -Color $colors['Success']
Write-Colored "=====================================" -Color $colors['Success']
Write-Host ""
Write-Colored "📍 URLs:" -Color $colors['Info']
Write-Colored "  • Backend:  http://localhost:5000" -Color $colors['Success']
Write-Colored "  • Frontend: http://localhost:3000" -Color $colors['Success']
Write-Host ""
Write-Colored "⏹️  ARRÊTER L'APPLICATION:" -Color $colors['Info']
Write-Colored "  1. Appuyez sur CTRL+C dans cette fenêtre pour arrêter" -Color $colors['Warning']
Write-Colored "  2. Les processus enfants seront fermés automatiquement" -Color $colors['Warning']
Write-Host ""

# Garder les processus actifs
Write-Colored "Appuyez sur CTRL+C pour arrêter l'application..." -Color $colors['Info']
try {
    Wait-Process -Id $backendProcess.Id -ErrorAction Stop
} catch {
    Write-Colored "Backend arrêté" -Color $colors['Info']
}

try {
    Wait-Process -Id $frontendProcess.Id -ErrorAction Stop
} catch {
    Write-Colored "Frontend arrêté" -Color $colors['Info']
}
