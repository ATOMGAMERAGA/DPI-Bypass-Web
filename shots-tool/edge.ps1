# İnen dosyanın gerçek Windows'ta gösterdiği uyarıları kaydeder: Edge'in indirme uyarısı.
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
function Press([string] $Process, [string] $Name, [string] $Shot) {
    $all = @(Names $Process)
    $found = $all | Where-Object { $_.Name -match $Name -and $_.Element.Current.BoundingRectangle.Width -gt 0 } | Select-Object -First 1
    if (-not $found) { Write-Host "yok: $Name"; $all | ForEach-Object { "   $($_.Type) | $($_.Name)" } | Select-Object -Last 45 | Write-Host; Save "$Shot-yok"; return }
    Write-Host "bas: $($found.Name)  $($found.Type)  $($found.Element.Current.BoundingRectangle)"
    Click $found.Element; Start-Sleep 1; [void][Desk]::SetCursorPos(400, 700); Start-Sleep 3; Save $Shot
    @(Names $Process) | Where-Object { $_.Type -match 'Button|MenuItem|Text|ListItem|Hyperlink' } | ForEach-Object { "   $($_.Type) | $($_.Name)" } | Select-Object -Last 45 | Write-Host
}
reg.exe add 'HKLM\SOFTWARE\Policies\Microsoft\Edge' /v HideFirstRunExperience /t REG_DWORD /d 1 /f | Out-Null
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$common = "--lang=tr --force-renderer-accessibility --no-first-run --no-default-browser-check --user-data-dir=$env:TEMP\edge"
Start-Process $edge "$common --window-size=1280,700 --window-position=0,0 https://dpi.atomland.xyz/robots.txt"
Start-Sleep 12
Start-Process $edge "$common $Url"
Start-Sleep 24; Save 'edge-1'
[void][Desk]::SetCursorPos(1300, 230); Start-Sleep -Milliseconds 300; [void][Desk]::SetCursorPos(1648, 284); Start-Sleep -Milliseconds 700; Save 'edge-2'
[Desk]::mouse_event(2, 0, 0, 0, [IntPtr]::Zero); [Desk]::mouse_event(4, 0, 0, 0, [IntPtr]::Zero); Start-Sleep 2; Save 'edge-3'
Press 'msedge' '^Sakla$' 'edge-4'
Press 'msedge' '^Open menu$|^Menüyü aç$' 'edge-5'
Press 'msedge' '^Yine de sakla|^Sakla$|^Yine de|^Keep' 'edge-6'
Start-Sleep 2; Save 'edge-7'
Get-ChildItem (Join-Path $env:USERPROFILE 'Downloads') | Format-Table Name, Length | Out-String | Write-Host
