# Urban Bloom - Version Backup Script
# Usage: .\backup-version.ps1 [version-number]

param(
    [string]$Version = "1.0.0"
)

$timestamp = Get-Date -Format 'yyyy-MM-dd-HHmm'
$backupName = "UrbanBloom-v$Version-backup-$timestamp"
$parentDir = Split-Path -Parent $PWD
$backupPath = Join-Path $parentDir $backupName

Write-Host "=== Creating Backup: v$Version ===" -ForegroundColor Cyan
Write-Host "Source: $PWD" -ForegroundColor Gray
Write-Host "Destination: $backupPath" -ForegroundColor Gray
Write-Host ""

# Exclude unnecessary folders for faster backup
$excludeItems = @('node_modules', '.next', '.git', '.vercel', '*.log')

try {
    Write-Host "Copying files (excluding node_modules, .next, etc.)..." -ForegroundColor Yellow
    
    # Create destination directory
    New-Item -ItemType Directory -Path $backupPath -Force | Out-Null
    
    # Copy files, excluding specified items
    Get-ChildItem -Path . -Exclude $excludeItems -Recurse | 
        Where-Object { $_.FullName -notmatch "\\node_modules\\" -and $_.FullName -notmatch "\\.next\\" -and $_.FullName -notmatch "\\.git\\" } |
        ForEach-Object {
            $relativePath = $_.FullName.Substring($PWD.Path.Length + 1)
            $destPath = Join-Path $backupPath $relativePath
            $destDir = Split-Path -Parent $destPath
            
            if (-not (Test-Path $destDir)) {
                New-Item -ItemType Directory -Path $destDir -Force | Out-Null
            }
            
            Copy-Item -Path $_.FullName -Destination $destPath -Force
        }
    
    Write-Host ""
    Write-Host "✅ Backup created successfully!" -ForegroundColor Green
    Write-Host "Location: $backupPath" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "You can now continue development for the next version." -ForegroundColor Yellow
} catch {
    Write-Host ""
    Write-Host "❌ Error creating backup: $_" -ForegroundColor Red
    exit 1
}



