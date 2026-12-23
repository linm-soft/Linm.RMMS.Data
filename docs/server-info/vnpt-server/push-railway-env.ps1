<#
  Doc bien moi truong cua tung service tren Railway (CHI DOC) va chep thang len may chu VNPT.
  Gia tri khong hien ra man hinh va khong luu thanh file tren may Windows.
  Chay tren Windows:  powershell -ExecutionPolicy Bypass -File .\push-railway-env.ps1
  Sau do tren may chu:  bash /opt/rmms/build-env.sh
#>
param(
    [string]$Server = 'root@14.225.106.232',
    [string]$RemoteDir = '/opt/rmms/env/raw'
)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false
[Console]::OutputEncoding = $utf8
$OutputEncoding = $utf8

$rmms = '021f40b4-4d0a-4ff9-8be4-768679192910'
$auth = '8fc000b8-aab0-4872-adf8-a4d30b1b22b2'
$services = @(
    @{ Name = 'rmms-api';        Project = $rmms; Service = 'RMMS-API' },
    @{ Name = 'rmms-web-bff';    Project = $rmms; Service = 'RMMS WEB-BFF' },
    @{ Name = 'rmms-mobile-bff'; Project = $rmms; Service = 'RMMS MOBILE-BFF' },
    @{ Name = 'map-service';     Project = $rmms; Service = 'Map-Service' },
    @{ Name = 'auth';            Project = $auth; Service = 'RMMS-Auth' }
)

$failed = 0
foreach ($s in $services) {
    $prev = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try {
        $lines = & railway variable list -p $s.Project -e production -s $s.Service --json 2>$null
        $code = $LASTEXITCODE
    } finally { $ErrorActionPreference = $prev }
    $json = ($lines -join "`n")
    if ($code -ne 0 -or -not $json.TrimStart().StartsWith('{')) {
        Write-Host ("FAIL  {0,-16} khong doc duoc tu Railway (da 'railway login' chua?)" -f $s.Name)
        $failed++
        continue
    }
    $remote = "umask 077; mkdir -p $RemoteDir && cat > $RemoteDir/$($s.Name).json && python3 -c 'import json,sys; print(len(json.load(open(sys.argv[1]))))' $RemoteDir/$($s.Name).json"
    $ErrorActionPreference = 'Continue'
    try {
        $count = $json | & ssh $Server $remote
        $code = $LASTEXITCODE
    } finally { $ErrorActionPreference = $prev }
    $json = $null
    if ($code -ne 0) {
        Write-Host ("FAIL  {0,-16} khong chep duoc len may chu" -f $s.Name)
        $failed++
    } else {
        Write-Host ("OK    {0,-16} {1} bien" -f $s.Name, $count)
    }
}
if ($failed -gt 0) { Write-Host "Co $failed service loi."; exit 1 }
Write-Host 'XONG. Tiep theo tren may chu: bash /opt/rmms/build-env.sh'
