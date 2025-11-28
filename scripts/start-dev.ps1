# Script per avviare dev: libera porta e avvia Next.js
$Port = 3000

# Header
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DermoAgency App - Avvio Dev" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verifica porta
Write-Host "> Verifica Porta $Port" -ForegroundColor White
Write-Host "  " -NoNewline -ForegroundColor DarkGray

$connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue

if ($connections) {
    $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    $foundProcess = $false
    
    foreach ($processId in $processes) {
        if ($processId -and $processId -gt 0) {
            $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
            if ($process) {
                $foundProcess = $true
                Write-Host "Porta occupata" -ForegroundColor Red -NoNewline
                Write-Host " da " -NoNewline -ForegroundColor DarkGray
                Write-Host "$($process.ProcessName)" -ForegroundColor Yellow -NoNewline
                Write-Host " (PID: $processId)" -ForegroundColor DarkGray
                Write-Host ""
                Write-Host "  " -NoNewline -ForegroundColor DarkGray
                Write-Host "~ Liberazione in corso..." -ForegroundColor Yellow
                
                Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
                Start-Sleep -Milliseconds 300
                
                Write-Host "  " -NoNewline -ForegroundColor DarkGray
                Write-Host "+ Porta liberata con successo!" -ForegroundColor Green
            }
        }
    }
    
    if (-not $foundProcess) {
        Write-Host "Porta libera" -ForegroundColor Green
    }
} else {
    Write-Host "Porta libera" -ForegroundColor Green
}

Write-Host ""
Write-Host "> Verifica TypeScript" -ForegroundColor White
Write-Host "  " -NoNewline -ForegroundColor DarkGray

# Verifica errori TypeScript
$tscOutput = & npx tsc --noEmit 2>&1
$tscExitCode = $LASTEXITCODE

if ($tscExitCode -ne 0) {
    Write-Host "ERRORI TROVATI" -ForegroundColor Red
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  ERRORI TYPESCRIPT - APP NON AVVIATA" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host $tscOutput -ForegroundColor Yellow
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  Copia gli errori sopra e incollali nella chat" -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    exit 1
} else {
    Write-Host "Nessun errore TypeScript" -ForegroundColor Green
}

Write-Host ""
Write-Host "> Verifica ESLint" -ForegroundColor White
Write-Host "  " -NoNewline -ForegroundColor DarkGray

# Verifica errori ESLint
$eslintOutput = & npx eslint . --max-warnings=0 2>&1
$eslintExitCode = $LASTEXITCODE

if ($eslintExitCode -ne 0) {
    Write-Host "ERRORI TROVATI" -ForegroundColor Red
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  ERRORI ESLINT - APP NON AVVIATA" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host $eslintOutput -ForegroundColor Yellow
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  Copia gli errori sopra e incollali nella chat" -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    exit 1
} else {
    Write-Host "Nessun errore ESLint" -ForegroundColor Green
}

Write-Host ""
Write-Host "> Avvio Next.js" -ForegroundColor White
Write-Host "  " -NoNewline -ForegroundColor DarkGray
Write-Host "Server in avvio sulla porta $Port..." -ForegroundColor Cyan
Write-Host ""

# Separatore
Write-Host "----------------------------------------" -ForegroundColor DarkGray
Write-Host ""

# Avvia Next.js
& npx next dev -p $Port


