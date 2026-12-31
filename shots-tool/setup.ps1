# Kurulum penceresini bir insan gibi geçer ve her ekranını kaydeder.
param([Parameter(Mandatory)] [string] $Setup, [Parameter(Mandatory)] [string] $Out)
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
Add-Type -AssemblyName System.Drawing, System.Windows.Forms
$source = (Invoke-WebRequest 'https://raw.githubusercontent.com/ATOMGAMERAGA/DPI-Bypass-Windows/a6da934/scripts/ui-live.ps1').Content
$start = $source.IndexOf("Add-Type @'") + 11
Add-Type ($source.Substring($start, $source.IndexOf("`n'@", $start) - $start))
[void][Desk]::SetProcessDpiAwarenessContext([IntPtr](-4))
Write-Host "resize: $([Desk]::Resize(1920, 1080)) scale: $([Desk]::SetScale(150))"; Start-Sleep 3
function Get-SetupWindow {
    Get-Process | Where-Object { $_.ProcessName -like 'DpiBypass-Setup*' -and $_.MainWindowHandle -ne 0 } | Select-Object -First 1 -ExpandProperty MainWindowHandle
}
function Save([string] $Name) {
    $window = Get-SetupWindow
    if (-not $window) { return }
    $rect = New-Object Desk+Rect
    [void][Desk]::DwmGetWindowAttribute($window, 9, [ref]$rect, 16)
    if ($rect.Right -le $rect.Left) { return }
    $bitmap = New-Object Drawing.Bitmap ($rect.Right - $rect.Left), ($rect.Bottom - $rect.Top)
    $canvas = [Drawing.Graphics]::FromImage($bitmap)
    $canvas.CopyFromScreen($rect.Left, $rect.Top, 0, 0, $bitmap.Size); $canvas.Dispose()
    $bitmap.Save((Join-Path $Out "$Name.png")); Write-Host "$Name $($bitmap.Width)x$($bitmap.Height)"; $bitmap.Dispose()
}
[void][Desk]::SetCursorPos(2, 2)
$process = Start-Process $Setup '/LANG=turkish' -PassThru
for ($i = 0; $i -lt 60 -and -not (Get-SetupWindow); $i++) { Start-Sleep -Milliseconds 500 }
Start-Sleep 3
Save 'kur-1'
[void][Desk]::SetForegroundWindow((Get-SetupWindow)); Start-Sleep -Milliseconds 400
[System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
Start-Sleep 2; Save 'kur-2'
Start-Sleep 40; Save 'kur-3'
# Uygulamayı açtırmadan kapat: açık kalan koruma DNS'i kendine çevirir, görüntüler gönderilemez.
Get-Process DpiBypass* -ErrorAction Ignore | Stop-Process -Force
Start-Sleep 2
$app = "$env:ProgramFiles/DPI Bypass/DpiBypass.exe"
if (Test-Path $app) { Start-Process $app 'restore-dns' -Wait }
