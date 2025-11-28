# Script per liberare una porta (default 3000)
param(
    [int]$Port = 3000
)

# Cerca processi sulla porta specificata
$connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue

if ($connections) {
    $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    
    foreach ($pid in $processes) {
        $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
        if ($process) {
            # Termina silenziosamente il processo
            Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
        }
    }
}

# Esce sempre con successo (0) per non bloccare npm run dev
exit 0

