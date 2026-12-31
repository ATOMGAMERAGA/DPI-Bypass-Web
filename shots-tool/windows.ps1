# Yayındaki uygulamayı bu makinenin gerçek masaüstünde açar, korumayı açar ve her sayfanın ekranını kaydeder.
param([Parameter(Mandatory)] [string] $App, [Parameter(Mandatory)] [string] $Out)
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
Add-Type -AssemblyName System.Drawing, UIAutomationClient, UIAutomationTypes, WindowsBase
# Ekran boyutu, ölçek ve pencere işleri uygulamanın kendi deposundaki betikten alınır.
$source = (Invoke-WebRequest 'https://raw.githubusercontent.com/ATOMGAMERAGA/DPI-Bypass-Windows/a6da934/scripts/ui-live.ps1').Content
$start = $source.IndexOf("Add-Type @'") + 11
Add-Type ($source.Substring($start, $source.IndexOf("`n'@", $start) - $start))
[void][Desk]::SetProcessDpiAwarenessContext([IntPtr](-4))

function Set-Look([string] $Theme) {
    $key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize'
    if (-not (Test-Path $key)) { New-Item $key -Force | Out-Null }
    $light = [int]($Theme -eq 'light')
    foreach ($name in 'AppsUseLightTheme', 'SystemUsesLightTheme') { Set-ItemProperty $key $name $light -Type DWord }
    Set-ItemProperty $key EnableTransparency 1 -Type DWord
    $answer = [IntPtr]::Zero
    [void][Desk]::SendMessageTimeoutW([IntPtr]0xffff, 0x1A, [IntPtr]::Zero, 'ImmersiveColorSet', 2, 2000, [ref]$answer)
    Start-Sleep 3
}
function Get-Shot([string] $Name) {
    [void][Desk]::SetCursorPos(1915, 1075); Start-Sleep -Milliseconds 500
    $rect = New-Object Desk+Rect
    [void][Desk]::DwmGetWindowAttribute($script:window, 9, [ref]$rect, 16)
    $bitmap = New-Object Drawing.Bitmap ($rect.Right - $rect.Left), ($rect.Bottom - $rect.Top)
    $canvas = [Drawing.Graphics]::FromImage($bitmap)
    $canvas.CopyFromScreen($rect.Left, $rect.Top, 0, 0, $bitmap.Size); $canvas.Dispose()
    $bitmap.Save((Join-Path $Out "$Name.png")); Write-Host "$Name $($bitmap.Width)x$($bitmap.Height)"; $bitmap.Dispose()
}
function Get-All { [Windows.Automation.AutomationElement]::FromHandle($script:window).FindAll('Descendants', [Windows.Automation.Condition]::TrueCondition) }
function Find([string] $Name, [string] $Type) {
    foreach ($one in Get-All) { if ($one.Current.Name -eq $Name -and (-not $Type -or $one.Current.ControlType.ProgrammaticName -eq "ControlType.$Type")) { return $one } }
}
function Click($Element) {
    if (-not $Element) { Write-Host 'nothing to click'; return }
    $area = $Element.Current.BoundingRectangle
    [void][Desk]::SetCursorPos([int]($area.X + $area.Width / 2), [int]($area.Y + $area.Height / 2)); Start-Sleep -Milliseconds 80
    [Desk]::mouse_event(2, 0, 0, 0, [IntPtr]::Zero); [Desk]::mouse_event(4, 0, 0, 0, [IntPtr]::Zero)
}
function Set-Size([int] $Width, [int] $Height) {
    $scale = [Desk]::GetDpiForWindow($script:window) / 96
    [void][Desk]::SetWindowPos($script:window, [IntPtr]::Zero, 40, 10, [int]($Width * $scale), [int]($Height * $scale), 0x40); Start-Sleep 1
}
function Tour([string] $Prefix) {
    foreach ($page in 'Neler korunsun', 'Siteler', 'Yöntem', 'Ayarlar', 'Durum') {
        Click (Find $page 'TabItem'); Start-Sleep 2
        Get-Shot "$Prefix-$($page.ToLower().Replace(' ', '-').Replace('ö', 'o'))"
    }
}

foreach ($size in @(2560, 1440), @(2048, 1152), @(1920, 1200), @(1920, 1080)) { $done = [Desk]::Resize($size[0], $size[1]); Write-Host "resize $size`: $done"; if ($done -eq 0) { break } }
Write-Host "windows: $([Environment]::OSVersion.Version)"
[void][Desk]::SetFlag(0x1043, 0, [IntPtr]1, 3)
reg.exe add 'HKLM\SOFTWARE\Policies\Microsoft\Windows\OOBE' /v DisablePrivacyExperience /t REG_DWORD /d 1 /f | Out-Null
Get-Process WWAHost, CloudExperienceHost*, UserOOBEBroker, WebExperienceHostApp -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
$watch = Start-Process pwsh '-NoProfile', '-Command', 'while ($true) { Get-Process wsl -ErrorAction Ignore | Stop-Process -Force; Start-Sleep -Milliseconds 700 }' -WindowStyle Hidden -PassThru
Write-Host "scale: $([Desk]::SetScale(150))"; Start-Sleep 3
[Desk]::keybd_event(0x1B, 0, 0, [IntPtr]::Zero); [Desk]::keybd_event(0x1B, 0, 2, [IntPtr]::Zero)

$file = Join-Path $env:ProgramData 'DPI Bypass\settings.json'
New-Item -ItemType Directory -Force (Split-Path $file) | Out-Null
@{ StartEngineOnLaunch = $false; StartWithWindows = $false; CheckForUpdates = $false; MicaIntroduced = $true; Appearance = 'Mica'
   WelcomeCompleted = $true; ShowWelcomeOnStartup = $false; HasShownWindow = $true } | ConvertTo-Json | Set-Content $file -Encoding utf8
icacls (Split-Path $file) /grant '*S-1-5-32-545:(OI)(CI)F' /T /Q | Out-Null
Set-Look 'light'
try {
    runas.exe /trustlevel:0x20000 "`"$App`"" | Out-Null
    $script:window = [IntPtr]::Zero
    for ($i = 0; $i -lt 60 -and $script:window -eq [IntPtr]::Zero; $i++) {
        $found = [Desk]::FindWindowW([NullString]::Value, 'DPI Bypass')
        if ($found -ne [IntPtr]::Zero -and [Desk]::IsWindowVisible($found)) { $script:window = $found }
        Start-Sleep -Milliseconds 700
    }
    if ($script:window -eq [IntPtr]::Zero) { throw 'The window never came.' }
    [void][Desk]::SetForegroundWindow($script:window)
    Start-Sleep 4
    Set-Size 1080 655
    Get-Shot '01-acik-kapali'
    Click (Find 'Korumayı aç' 'Button')
    $names = @()
    for ($i = 0; $i -lt 60; $i++) { Start-Sleep 2; $names = @(Get-All | ForEach-Object { $_.Current.Name }); if ($names -match '^Koruma açık') { break } }
    Write-Host "after $($i * 2) s: $(($names | Where-Object { $_ } | Select-Object -First 60) -join ' | ')"
    Start-Sleep 6
    Get-Shot '02-acik-koruma'
    Tour '03-acik'
    Set-Look 'dark'
    Tour '04-koyu'
    # Kapatılmadan öldürülürse DNS bu makineye bakar kalır.
    Click (Find 'Korumayı kapat' 'Button'); Start-Sleep 12
    Get-Shot '05-koyu-kapali'
}
finally {
    Get-Process DpiBypass, DpiBypass.Recovery -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    $watch | Stop-Process -Force -ErrorAction SilentlyContinue
    & $App restore-dns | Out-Null; Start-Sleep 5
}
