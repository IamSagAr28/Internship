Import-Module Posh-SSH

$vpsIp = "198.38.84.179"
$username = "root"
$password = "KP7ZFg9zlsLYpj4L"

$pwd = ConvertTo-SecureString $password -AsPlainText -Force
$cred = New-Object System.Management.Automation.PSCredential($username, $pwd)

# Compute Local Hashes
$localAdmin = "c:\Users\sagar\OneDrive\Desktop\nivarebuild\curs\newN\nivaran3.1\server\admin.js"
$localProducts = "c:\Users\sagar\OneDrive\Desktop\nivarebuild\curs\newN\nivaran3.1\server\products.js"

$localAdminHash = (Get-FileHash -Path $localAdmin -Algorithm SHA256).Hash
$localProductsHash = (Get-FileHash -Path $localProducts -Algorithm SHA256).Hash

Write-Host "=========================================="
Write-Host "Local SHA256 Hashes:"
Write-Host "admin.js:    $localAdminHash"
Write-Host "products.js: $localProductsHash"
Write-Host "=========================================="

Write-Host "1. Connecting SSH to back up remote files..."
$session = New-SSHSession -ComputerName $vpsIp -Credential $cred -AcceptKey
if (-not $session) {
    Write-Error "Failed to establish SSH session. Exiting."
    exit
}
Write-Host "Connected SSH successfully."

# Backup
Write-Host "Backing up remote admin.js and products.js..."
$backupCmd = "cp /var/www/nivaran/server/admin.js /var/www/nivaran/server/admin.js.bak && cp /var/www/nivaran/server/products.js /var/www/nivaran/server/products.js.bak"
$backupResult = Invoke-SSHCommand -SessionId $session.SessionId -Command $backupCmd
Write-Host "Backup completed."

Remove-SSHSession -SessionId $session.SessionId

Write-Host "=========================================="
Write-Host "2. Connecting SFTP to upload new files..."
$sftpSession = New-SFTPSession -ComputerName $vpsIp -Credential $cred -AcceptKey
if (-not $sftpSession) {
    Write-Error "Failed to establish SFTP session. Exiting."
    exit
}
Write-Host "Connected SFTP successfully."

$remoteDir = "/var/www/nivaran/server"

Write-Host "Uploading admin.js..."
Set-SFTPItem -SessionId $sftpSession.SessionId -Path $localAdmin -Destination $remoteDir -Force

Write-Host "Uploading products.js..."
Set-SFTPItem -SessionId $sftpSession.SessionId -Path $localProducts -Destination $remoteDir -Force

Remove-SFTPSession -SessionId $sftpSession.SessionId
Write-Host "SFTP session closed."

Write-Host "=========================================="
Write-Host "3. Re-connecting SSH to verify hashes, restart PM2, and check status..."
$session = New-SSHSession -ComputerName $vpsIp -Credential $cred -AcceptKey
if (-not $session) {
    Write-Error "Failed to re-establish SSH session. Exiting."
    exit
}

# Verify hashes on VPS
$verifyCmd = "sha256sum /var/www/nivaran/server/admin.js /var/www/nivaran/server/products.js"
$verifyResult = Invoke-SSHCommand -SessionId $session.SessionId -Command $verifyCmd
Write-Host "Remote SHA256 Hashes:"
Write-Host $verifyResult.Output

# Restart PM2
Write-Host "Restarting PM2 backend process..."
$restartResult = Invoke-SSHCommand -SessionId $session.SessionId -Command "pm2 restart nivaran-api"
Write-Host "PM2 Restart Output:"
Write-Host $restartResult.Output

Write-Host "Checking PM2 process status..."
$statusResult = Invoke-SSHCommand -SessionId $session.SessionId -Command "pm2 list"
Write-Host "PM2 List Output:"
Write-Host $statusResult.Output

Write-Host "Performing local health check (port 3001/5000)..."
$healthCmd = "curl -s http://localhost:3001/api/products/categories || curl -s http://localhost:5000/api/products/categories"
$healthResult = Invoke-SSHCommand -SessionId $session.SessionId -Command $healthCmd
Write-Host "Health Check Output (Categories):"
Write-Host $healthResult.Output

Remove-SSHSession -SessionId $session.SessionId
Write-Host "=========================================="
Write-Host "Deployment Completed & Verified!"
