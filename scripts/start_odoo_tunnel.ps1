param(
  [int]$Port = 8069
)

$ErrorActionPreference = "Stop"

# 1. Verify local Odoo is listening
$ok = (Test-NetConnection -ComputerName 127.0.0.1 -Port $Port -WarningAction SilentlyContinue).TcpTestSucceeded
if (-not $ok) {
  Write-Host "ERROR: Local Odoo is not listening on http://localhost:$Port" -ForegroundColor Red
  Write-Host "Start Odoo first, then re-run this script." -ForegroundColor Yellow
  exit 1
}

# 2. Show LAN IP for same-WiFi testing
$lanIp = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {
  $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" -and $_.InterfaceAlias -like "*Wi-Fi*"
} | Select-Object -First 1 -ExpandProperty IPAddress)

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host " Enaya Odoo Live Review Launcher (Port $Port)" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
if ($lanIp) {
  Write-Host (" Same Wi-Fi (LAN):  http://{0}:{1}" -f $lanIp, $Port) -ForegroundColor Green
}
Write-Host " Remote (HTTPS):    Starting Cloudflare Quick Tunnel below..." -ForegroundColor Green
Write-Host " Share the https://*.trycloudflare.com link with your manager" -ForegroundColor Yellow
Write-Host " (open it in browser for Odoo + enter the same URL in Enaya APK)." -ForegroundColor Yellow
Write-Host " Press Ctrl+C anytime to stop the tunnel immediately." -ForegroundColor DarkGray
Write-Host "============================================================" -ForegroundColor Cyan

# 3. Locate cloudflared
$cf = (Get-Command cloudflared -ErrorAction SilentlyContinue).Source
if (-not $cf) {
  $cf = Get-ChildItem "C:\Program Files (x86)\cloudflared","C:\Program Files\cloudflared","$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Filter "cloudflared.exe" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName
}
if (-not $cf) {
  Write-Host "ERROR: cloudflared not found. Install via: winget install Cloudflare.cloudflared" -ForegroundColor Red
  exit 1
}

& $cf tunnel --url "http://localhost:$Port"
