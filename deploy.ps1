# AgeScan AI - Build Docker et instructions RunPod
# Lance ce script dans le dossier du projet (PowerShell).

$ErrorActionPreference = "Stop"
$imageName = "agescan-ai"

Write-Host "=== AgeScan AI - Build Docker ===" -ForegroundColor Cyan
Write-Host ""

# 1. Build
Write-Host "1. Build de l'image Docker..." -ForegroundColor Yellow
docker build -t $imageName`:latest .
if ($LASTEXITCODE -ne 0) {
    Write-Host "Erreur: Docker n'est peut-etre pas demarre. Lance Docker Desktop puis relance ce script." -ForegroundColor Red
    exit 1
}
Write-Host "   OK." -ForegroundColor Green
Write-Host ""

# 2. Test local optionnel
Write-Host "2. Pour tester en local (Ctrl+C pour arreter):" -ForegroundColor Yellow
Write-Host "   docker run --rm -p 8000:8000 -e OPENAI_API_KEY=ta-cle $imageName" -ForegroundColor White
Write-Host "   Puis ouvre http://localhost:8000" -ForegroundColor Gray
Write-Host ""

# 3. Push Docker Hub
Write-Host "3. Pour pousser sur Docker Hub (remplace TON_COMPTE par ton identifiant):" -ForegroundColor Yellow
Write-Host "   docker tag $imageName`:latest TON_COMPTE/$imageName`:latest" -ForegroundColor White
Write-Host "   docker login" -ForegroundColor White
Write-Host "   docker push TON_COMPTE/$imageName`:latest" -ForegroundColor White
Write-Host ""

# 4. RunPod
Write-Host "4. Sur RunPod:" -ForegroundColor Yellow
Write-Host "   - Nouveau Pod -> Image: TON_COMPTE/$imageName" -ForegroundColor White
Write-Host "   - Expose HTTP Ports: 8000" -ForegroundColor White
Write-Host "   - Env: OPENAI_API_KEY = ta cle OpenAI" -ForegroundColor White
Write-Host "   - URL: https://TON_POD_ID-8000.proxy.runpod.net" -ForegroundColor White
Write-Host ""
Write-Host "Termine. Image locale: $imageName" -ForegroundColor Green
