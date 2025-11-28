# Test script per verificare liberazione porta
$Port = 3000

Write-Host "=== Test Liberazione Porta $Port ===" -ForegroundColor Cyan
Write-Host ""

# Verifica stato iniziale
Write-Host "1. Stato iniziale porta:" -ForegroundColor Yellow
$initialConnections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if ($initialConnections) {
    $initialProcesses = $initialConnections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($processId in $initialProcesses) {
        $proc = Get-Process -Id $processId -ErrorAction SilentlyContinue
        if ($proc) {
            Write-Host "   Porta OCCUPATA da: $($proc.ProcessName) (PID: $processId)" -ForegroundColor Red
        }
    }
} else {
    Write-Host "   Porta LIBERA" -ForegroundColor Green
}

Write-Host ""
Write-Host "2. Eseguendo liberazione porta..." -ForegroundColor Yellow

# Libera porta
$connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if ($connections) {
    $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($processId in $processes) {
        $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "   Terminando: $($process.ProcessName) (PID: $processId)" -ForegroundColor Yellow
            Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
            Start-Sleep -Milliseconds 500
        }
    }
} else {
    Write-Host "   Nessun processo da terminare" -ForegroundColor Green
}

Write-Host ""
Write-Host "3. Stato finale porta:" -ForegroundColor Yellow
$finalConnections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if ($finalConnections) {
    Write-Host "   Porta ANCORA OCCUPATA" -ForegroundColor Red
} else {
    Write-Host "   Porta LIBERATA con successo!" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Test Completato ===" -ForegroundColor Cyan

