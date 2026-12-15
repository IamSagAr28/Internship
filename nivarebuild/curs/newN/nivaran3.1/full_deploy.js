const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
const https = require('https');

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, body: data });
      });
    }).on('error', (err) => {
      resolve({ error: err.message });
    });
  });
}

async function runDeploy() {
  try {
    console.log('Connecting to VPS (198.38.84.179)...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L',
      readyTimeout: 30000
    });
    console.log('Connected to VPS successfully!');

    const appDir = '/var/www/nivaran';

    console.log('Running git sync, build and reload on VPS...');
    const result = await ssh.execCommand(`
      git config --global --add safe.directory ${appDir}
      cd ${appDir}
      echo "=== Step 1: Git Fetch & Hard Reset to Origin Main ==="
      git fetch origin
      git reset --hard origin/main
      git log -n 3 --oneline

      echo "=== Step 2: Build Frontend ==="
      npm install
      npm run build

      echo "=== Step 3: Copy SEO & Verification Files to dist ==="
      cp -f public/google577a653af43801c7.html dist/google577a653af43801c7.html 2>/dev/null || true
      cp -f public/sitemap.xml dist/sitemap.xml 2>/dev/null || true
      cp -f public/robots.txt dist/robots.txt 2>/dev/null || true

      echo "=== Step 4: Restart API Server ==="
      cd server
      npm install
      pm2 restart nivaran-api || pm2 restart all
      systemctl reload nginx || systemctl restart nginx

      echo "=== Step 5: Status Check ==="
      pm2 status
      ls -la ${appDir}/dist/google577a653af43801c7.html
      ls -la ${appDir}/dist/sitemap.xml
      ls -la ${appDir}/dist/robots.txt
    `);

    console.log('STDOUT:\n', result.stdout);
    if (result.stderr) {
      console.log('STDERR:\n', result.stderr);
    }

    ssh.dispose();

    console.log('\n--- LIVE PRODUCTION VERIFICATION ---');
    const tests = [
      'https://www.nivaranupcyclers.com/google577a653af43801c7.html',
      'https://www.nivaranupcyclers.com/sitemap.xml',
      'https://www.nivaranupcyclers.com/robots.txt',
      'https://www.nivaranupcyclers.com/',
      'https://www.nivaranupcyclers.com/api/products',
      'https://www.nivaranupcyclers.com/api/hero-slides',
      'https://www.nivaranupcyclers.com/api/products/categories'
    ];

    for (const url of tests) {
      const res = await checkUrl(url);
      console.log(`[${res.statusCode || 'ERR'}] ${url}`);
      if (res.body) {
        console.log('  Content Preview:', res.body.slice(0, 100).replace(/\n/g, ' '));
      }
    }

  } catch (error) {
    console.error('Error during full deploy:', error);
    ssh.dispose();
  }
}

runDeploy();
