# Packaging script for Sell With Gurvinder Laravel codebase
# Run this script in PowerShell to generate a clean sellwithgurvinder_deploy.zip.

$sourceDir = "c:\Users\sagar\OneDrive\Desktop\Sell_with_gurwinder\sellwithgurvinder.com"
$zipPath = "c:\Users\sagar\OneDrive\Desktop\Sell_with_gurwinder\sellwithgurvinder_deploy.zip"
$tempBuildDir = "c:\Users\sagar\OneDrive\Desktop\Sell_with_gurwinder\build_temp"

Write-Host "Starting deployment packaging..." -ForegroundColor Cyan

# 1. Clean previous build files if they exist
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
    Write-Host "Removed existing zip file: $zipPath" -ForegroundColor Yellow
}
if (Test-Path $tempBuildDir) {
    Remove-Item $tempBuildDir -Recurse -Force
    Write-Host "Cleaned temporary build folder: $tempBuildDir" -ForegroundColor Yellow
}

# 2. Create temp directory
New-Item -ItemType Directory -Force -Path $tempBuildDir | Out-Null

# 3. Copy files excluding vendor, node_modules, storage uploads, .git, and .env
Write-Host "Copying project files to temp build directory (excluding vendor/node_modules/etc.)..." -ForegroundColor Cyan

$excludeList = @(
    "node_modules",
    ".git",
    ".env",
    ".env.production",
    ".env.example",
    "database_backup.sql",
    "seo_team_county_pages_backup.sql",
    "database\database.sqlite",
    "storage/app/public",
    "public/images/properties",
    "public/storage",
    "public/uploads",
    "storage/framework/cache/data",
    "storage/framework/views",
    "storage/framework/sessions",
    "bootstrap/cache"
)

# Function to copy files recursively with exclusions
function Copy-WithExclusions ($source, $destination) {
    Get-ChildItem $source -Recurse | ForEach-Object {
        $relativePath = $_.FullName.Substring($source.Length + 1)
        
        # Check if the relative path starts with any excluded prefix
        $exclude = $false
        if ($_.Name.EndsWith(".zip") -or $_.Name.EndsWith(".sql") -or $_.Name.EndsWith(".sqlite")) {
            $exclude = $true
        }
        foreach ($item in $excludeList) {
            $normalizedItem = $item.Replace('/', '\')
            if ($relativePath -eq $normalizedItem -or $relativePath.StartsWith($normalizedItem + '\')) {
                $exclude = $true
                break
            }
        }
        
        if (-not $exclude) {
            $destPath = Join-Path $destination $relativePath
            if ($_.PSIsContainer) {
                if (-not (Test-Path $destPath)) {
                    New-Item -ItemType Directory -Path $destPath -Force | Out-Null
                }
            } else {
                $parentDir = Split-Path $destPath -Parent
                if (-not (Test-Path $parentDir)) {
                    New-Item -ItemType Directory -Path $parentDir -Force | Out-Null
                }
                Copy-Item $_.FullName -Destination $destPath -Force
            }
        }
    }
}

Copy-WithExclusions $sourceDir $tempBuildDir

Write-Host "Preserved live .env, database dumps, and uploads folder (excluded from archive for safety)." -ForegroundColor Green

# 4. Recreate placeholder directories
Write-Host "Recreating clean storage & cache directories..." -ForegroundColor Cyan
$placeholders = @(
    "storage/app/public/blog",
    "storage/app/public/gallery",
    "storage/framework/cache/data",
    "storage/framework/views",
    "storage/framework/sessions",
    "bootstrap/cache",
    "public/images/properties",
    "public/uploads/blog",
    "public/uploads/properties",
    "public/uploads/gallery"
)
foreach ($p in $placeholders) {
    $dir = Join-Path $tempBuildDir ($p.Replace('/', '\'))
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    New-Item -ItemType File -Path (Join-Path $dir ".gitkeep") -Force | Out-Null
}

# 5. Compress the temp directory to ZIP
Write-Host "Compressing files into $zipPath..." -ForegroundColor Cyan
Add-Type -AssemblyName System.IO.Compression.FileSystem
$tempZipPath = "$zipPath.tmp"
if (Test-Path $tempZipPath) {
    Remove-Item $tempZipPath -Force -ErrorAction SilentlyContinue
}
[System.IO.Compression.ZipFile]::CreateFromDirectory($tempBuildDir, $tempZipPath)

if (Test-Path $zipPath) {
    try {
        Remove-Item $zipPath -Force -ErrorAction Stop
    } catch {
        $backupZipPath = "$zipPath.bak"
        if (Test-Path $backupZipPath) {
            Remove-Item $backupZipPath -Force -ErrorAction SilentlyContinue
        }
        Rename-Item $zipPath $backupZipPath -Force -ErrorAction SilentlyContinue
    }
}

Move-Item $tempZipPath $zipPath -Force

# 6. Clean up temporary directory
Write-Host "Cleaning up temporary build folder..." -ForegroundColor Cyan
Remove-Item $tempBuildDir -Recurse -Force

Write-Host "✅ Deployment archive successfully created at: $zipPath" -ForegroundColor Green
Write-Host "Upload this ZIP file to your server!" -ForegroundColor Green
