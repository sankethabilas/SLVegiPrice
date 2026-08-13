# PowerShell Script to register a daily Windows Task Scheduler job at 6:00 AM
# Run this script in PowerShell as Administrator

$TaskName = "SLVegiPriceDailyScraper"
$ScriptPath = Join-Path $PSScriptRoot "scraper.py"
$PythonPath = (Get-Command python).Source

if (-not $PythonPath) {
    Write-Host "Error: Python executable not found in PATH." -ForegroundColor Red
    exit 1
}

Write-Host "Registering Scheduled Task '$TaskName' to run daily at 06:00 AM..." -ForegroundColor Cyan

$Action = New-ScheduledTaskAction -Execute $PythonPath -Argument "`"$ScriptPath`" --source auto" -WorkingDirectory $PSScriptRoot
$Trigger = New-ScheduledTaskTrigger -Daily -At 6:00AM
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -User $env:USERNAME -Force

Write-Host "Successfully registered Task '$TaskName'! It will run every morning at 6:00 AM." -ForegroundColor Green
