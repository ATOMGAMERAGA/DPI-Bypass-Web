# İnen dosyanın gerçek Windows'ta gösterdiği uyarıları Türkçe kaydeder: tarayıcı, klasör, SmartScreen.
param([Parameter(Mandatory)] [string] $Out, [Parameter(Mandatory)] [string] $Url)
$ErrorActionPreference = 'Continue'
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
Add-Type -AssemblyName System.Drawing, System.Windows.Forms, UIAutomationClient, UIAutomationTypes, WindowsBase
$source = (Invoke-WebRequest 'https://raw.githubusercontent.com/ATOMGAMERAGA/DPI-Bypass-Windows/a6da934/scripts/ui-live.ps1').Content
$start = $source.IndexOf("Add-Type @'") + 11
Add-Type ($source.Substring($start, $source.IndexOf("`n'@", $start) - $start))
[void][Desk]::SetProcessDpiAwarenessContext([IntPtr](-4))
Write-Host "resize: $([Desk]::Resize(1920, 1080)) scale: $([Desk]::SetScale(150))"; Start-Sleep 3
function Save([string] $Name) {
    $size = [Windows.Forms.SystemInformation]::VirtualScreen
    $bitmap = New-Object Drawing.Bitmap 1920, 1080
    $canvas = [Drawing.Graphics]::FromImage($bitmap)
    $canvas.CopyFromScreen(0, 0, 0, 0, $bitmap.Size); $canvas.Dispose()
    $bitmap.Save((Join-Path $Out "$Name.png")); $bitmap.Dispose(); Write-Host "$Name"
}
function Names([string] $Process) {
    $root = [Windows.Automation.AutomationElement]::RootElement
    foreach ($w in $root.FindAll('Children', [Windows.Automation.Condition]::TrueCondition)) {
        $owner = (Get-Process -Id $w.Current.ProcessId -ErrorAction Ignore).ProcessName
        if ($owner -match $Process) {
            foreach ($e in $w.FindAll('Descendants', [Windows.Automation.Condition]::TrueCondition)) {
                if ($e.Current.Name) { [pscustomobject]@{ Owner = $owner; Type = $e.Current.ControlType.ProgrammaticName; Name = $e.Current.Name; Element = $e } }
            }
        }
    }
}
function Click($Element) {
    $area = $Element.Current.BoundingRectangle
    [void][Desk]::SetCursorPos([int]($area.X + $area.Width / 2), [int]($area.Y + $area.Height / 2)); Start-Sleep -Milliseconds 100
    [Desk]::mouse_event(2, 0, 0, 0, [IntPtr]::Zero); [Desk]::mouse_event(4, 0, 0, 0, [IntPtr]::Zero)
}
$t = Get-Date
$job = Start-Job { Install-Language tr-TR }
if (Wait-Job $job -Timeout 420) { Receive-Job $job 2>&1 | Out-String | Write-Host } else { Write-Host 'dil paketi yetişmedi' }
Write-Host "dil: $([int]((Get-Date) - $t).TotalSeconds) s"
Set-WinUserLanguageList tr-TR -Force; Set-WinUILanguageOverride -Language tr-TR; Set-Culture tr-TR
Set-ItemProperty 'HKCU:\Control Panel\Desktop' PreferredUILanguages -Type MultiString -Value 'tr-TR'
$policy = 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\System'
if (-not (Test-Path $policy)) { New-Item $policy -Force | Out-Null }
Set-ItemProperty $policy EnableSmartScreen 1 -Type DWord; Set-ItemProperty $policy ShellSmartScreenLevel 'Warn'
Set-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer' SmartScreenEnabled 'Warn'
Set-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\Attachments' SaveZoneInformation 2 -ErrorAction Ignore
Get-Process explorer -ErrorAction Ignore | Stop-Process -Force; Start-Sleep 5
if (-not (Get-Process explorer -ErrorAction Ignore)) { Start-Process explorer.exe; Start-Sleep 5 }
Get-Process WWAHost, CloudExperienceHost*, UserOOBEBroker, ServerManager -ErrorAction Ignore | Stop-Process -Force -ErrorAction Ignore

$downloads = Join-Path $env:USERPROFILE 'Downloads'
New-Item -ItemType Directory -Force $downloads | Out-Null
# Tarayıcılar
reg.exe add 'HKLM\SOFTWARE\Policies\Microsoft\Edge' /v HideFirstRunExperience /t REG_DWORD /d 1 /f | Out-Null
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"; $chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
foreach ($b in @('edge', $edge), @('chrome', $chrome)) {
    if (-not (Test-Path $b[1])) { Write-Host "yok: $($b[0])"; continue }
    Start-Process $b[1] "--lang=tr --no-first-run --no-default-browser-check --user-data-dir=$env:TEMP\$($b[0]) --window-size=1280,700 --window-position=0,0 https://dpi.atomland.xyz/windows/"
    Start-Sleep 12; Save "$($b[0])-0"
    Start-Process $b[1] "--lang=tr --user-data-dir=$env:TEMP\$($b[0]) $Url"
    foreach ($i in 1..4) { Start-Sleep 6; Save "$($b[0])-$i" }
    Names $(if ($b[0] -eq 'edge') { 'msedge' } else { 'chrome' }) | ForEach-Object { "$($_.Type) | $($_.Name)" } | Select-Object -First 160 | Write-Host
    Get-Process msedge, chrome -ErrorAction Ignore | Stop-Process -Force
}
Get-ChildItem $downloads | Format-Table Name, Length | Out-String | Write-Host
Get-ChildItem $downloads -Exclude '*.exe' | Remove-Item -Force -Recurse
$file = Join-Path $downloads ([IO.Path]::GetFileName($Url))
if (-not (Test-Path $file)) { Invoke-WebRequest $Url -OutFile $file }
Get-ChildItem $downloads -Filter '*(1)*' | Remove-Item -Force
Set-Content -Path $file -Stream Zone.Identifier -Value "[ZoneTransfer]`r`nZoneId=3`r`nHostUrl=$Url"
Start-Process explorer.exe $downloads; Start-Sleep 7; Save 'klasor'
# SmartScreen: dosyaya çift tıklanmış gibi
Start-Process explorer.exe "`"$file`""
foreach ($i in 1..3) { Start-Sleep 5; Save "uyari-$i" }
$all = @(Names 'smartscreen|explorer|consent|ShellExperience|ApplicationFrame|CredentialUI')
$all | ForEach-Object { "$($_.Owner) | $($_.Type) | $($_.Name)" } | Select-Object -Last 60 | Write-Host
$more = $all | Where-Object { $_.Name -match '^(Ek bilgi|Daha fazla bilgi|More info)$' } | Select-Object -First 1
if ($more) { Click $more.Element; Start-Sleep 3; Save 'uyari-ek-bilgi'
    @(Names 'smartscreen') | ForEach-Object { "$($_.Type) | $($_.Name)" } | Write-Host
} else { Write-Host 'Ek bilgi bağlantısı yok'; Get-Process | Sort-Object StartTime -ErrorAction Ignore | Select-Object -Last 25 ProcessName, MainWindowTitle | Out-String | Write-Host }
Get-Process smartscreen, DpiBypass* -ErrorAction Ignore | Stop-Process -Force
