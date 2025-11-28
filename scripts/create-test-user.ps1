# Script per creare utente di test
Write-Host "Creazione utente di test..." -ForegroundColor Cyan

# Esegui il seed di Prisma
npx tsx prisma/seed.ts

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nUtente di test creato con successo!" -ForegroundColor Green
    Write-Host "Email: test@dermoagency.it" -ForegroundColor Yellow
    Write-Host "Password: test123456" -ForegroundColor Yellow
} else {
    Write-Host "`nErrore durante la creazione dell'utente di test" -ForegroundColor Red
    exit 1
}

