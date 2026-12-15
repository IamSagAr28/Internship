import AdmZip from 'adm-zip';
import fs from 'fs';
import path from 'path';

const zip = new AdmZip();
const distPath = path.resolve('dist');

function addFilesRecursively(localPath, zipPath = '') {
  const items = fs.readdirSync(localPath);
  for (const item of items) {
    const fullPath = path.join(localPath, item);
    const stats = fs.statSync(fullPath);
    const archivePath = zipPath ? `${zipPath}/${item}` : item;

    if (stats.isDirectory()) {
      addFilesRecursively(fullPath, archivePath);
    } else {
      zip.addFile(archivePath, fs.readFileSync(fullPath));
    }
  }
}

console.log('📦 Creating Hostinger deployment zip (dist + api + .htaccess + database.sql)...');

// Add dist files
addFilesRecursively(distPath);

// Include database.sql inside the zip archive for convenience
if (fs.existsSync('database.sql')) {
  zip.addFile('database.sql', fs.readFileSync('database.sql'));
}

// Write zip files
if (fs.existsSync('website.zip')) fs.unlinkSync('website.zip');
if (fs.existsSync('hostinger_deployment.zip')) fs.unlinkSync('hostinger_deployment.zip');

zip.writeZip('website.zip');
zip.writeZip('hostinger_deployment.zip');

console.log('✅ hostinger_deployment.zip created successfully!');
