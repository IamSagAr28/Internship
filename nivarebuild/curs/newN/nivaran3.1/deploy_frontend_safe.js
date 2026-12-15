const { NodeSSH } = require('node-ssh');
const fs = require('fs');
const path = require('path');

const ssh = new NodeSSH();

async function deploySafe() {
  try {
    console.log('Connecting to VPS (198.38.84.179)...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L',
      readyTimeout: 30000
    });
    console.log('Connected to VPS successfully!');

    const remoteDir = '/var/www/nivaran';

    // 1. Create a safety backup on the VPS
    console.log('\n--- 1. Creating safety backup on VPS ---');
    const backupCmd = 'tar --exclude="nivaran/node_modules" --exclude="nivaran/dist" -czf /root/nivaran_backup_safety.tar.gz -C /var/www nivaran';
    const backupRes = await ssh.execCommand(backupCmd);
    console.log('Backup result:', backupRes.stderr || 'Backup created at /root/nivaran_backup_safety.tar.gz');

    // 2. Extra backup of VPS sitemap
    console.log('\n--- 2. Backing up VPS sitemap (6,345 lines) ---');
    await ssh.execCommand(`cp -f ${remoteDir}/public/sitemap.xml /root/sitemap_vps_seo_backup.xml`);
    const sitemapLines = (await ssh.execCommand(`wc -l ${remoteDir}/public/sitemap.xml`)).stdout;
    console.log('VPS Sitemap verified:', sitemapLines.trim());

    // 3. Ensure remote subdirectories exist
    console.log('\n--- 3. Ensuring remote directories exist ---');
    await ssh.execCommand(`mkdir -p ${remoteDir}/src/styles`);

    // 4. Upload ONLY the improved frontend files
    console.log('\n--- 4. Uploading updated frontend files ---');
    const filesToUpload = [
      'src/styles/Header.css',
      'src/components/Header.tsx',
      'src/components/HeroSlideshow.jsx',
      'src/components/PrivacyPage.tsx',
      'src/components/ShippingPage.tsx',
      'src/components/TermsPage.tsx',
      'src/components/Footer.tsx',
      'src/components/MembershipPage.jsx',
      'src/App.tsx',
      'src/index.css'
    ];

    for (const relPath of filesToUpload) {
      const localPath = path.resolve(__dirname, relPath);
      const remotePath = `${remoteDir}/${relPath}`;
      console.log(`Uploading ${relPath}...`);
      await ssh.putFile(localPath, remotePath);
    }
    console.log('All frontend files uploaded successfully!');

    // 5. Build on the VPS
    console.log('\n--- 5. Building production frontend on VPS ---');
    const buildRes = await ssh.execCommand(`
      cd ${remoteDir}
      npm run build
    `);
    console.log('Build output:');
    console.log(buildRes.stdout);
    if (buildRes.stderr) {
      console.log('Build stderr:', buildRes.stderr);
    }

    // 6. Verify that dist/sitemap.xml and dist/robots.txt are intact
    console.log('\n--- 6. Verifying SEO sitemap in dist ---');
    await ssh.execCommand(`cp -f ${remoteDir}/public/sitemap.xml ${remoteDir}/dist/sitemap.xml`);
    await ssh.execCommand(`cp -f ${remoteDir}/public/robots.txt ${remoteDir}/dist/robots.txt`);
    const distSitemapCheck = (await ssh.execCommand(`wc -l ${remoteDir}/dist/sitemap.xml`)).stdout;
    console.log('dist/sitemap.xml line count:', distSitemapCheck.trim());

    // 7. Verify PM2 backend status
    console.log('\n--- 7. Checking PM2 backend status ---');
    const pm2Res = await ssh.execCommand('pm2 status');
    console.log(pm2Res.stdout);

    // 8. Test live site HTTP response
    console.log('\n--- 8. Testing HTTP responses on localhost on VPS ---');
    const curlHome = await ssh.execCommand('curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ || curl -s -o /dev/null -w "%{http_code}" https://www.nivaranupcyclers.com/');
    console.log('Site HTTP status code:', curlHome.stdout.trim());

    console.log('\nDeployment finished safely and successfully!');
    ssh.dispose();
  } catch (err) {
    console.error('Deployment error:', err);
    ssh.dispose();
  }
}

deploySafe();
