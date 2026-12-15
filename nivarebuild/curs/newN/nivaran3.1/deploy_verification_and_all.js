const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
const https = require('https');

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, headers: res.headers, body: data });
      });
    }).on('error', (err) => {
      resolve({ error: err.message });
    });
  });
}

async function deploy() {
  try {
    console.log('Connecting to VPS (198.38.84.179)...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L',
      readyTimeout: 20000
    });
    console.log('Connected to VPS successfully!');

    const remoteDir = '/var/www/nivaran';

    console.log('Uploading updated verification and SEO files...');
    await ssh.putFile('public/google577a653af43801c7.html', `${remoteDir}/public/google577a653af43801c7.html`);
    console.log('Uploaded public/google577a653af43801c7.html');

    if (require('fs').existsSync('public/sitemap.xml')) {
      await ssh.putFile('public/sitemap.xml', `${remoteDir}/public/sitemap.xml`);
      console.log('Uploaded public/sitemap.xml');
    }
    if (require('fs').existsSync('public/robots.txt')) {
      await ssh.putFile('public/robots.txt', `${remoteDir}/public/robots.txt`);
      console.log('Uploaded public/robots.txt');
    }

    await ssh.putFile('index.html', `${remoteDir}/index.html`);
    console.log('Uploaded index.html');

    const filesToUpload = [
      'server/index.js',
      'server/admin.js',
      'server/database.js',
      'server/products.js',
      'server/sitemap-generator.js',
      'generate_sitemap.js',
      'src/admin/components/AdminLayout.tsx',
      'src/admin/components/ProductForm.tsx',
      'src/admin/pages/AdminLogin.tsx',
      'src/admin/pages/BlogsAdmin.tsx',
      'src/components/shop/ProductDetailPage.tsx',
      'src/components/shop/ShopPage.tsx',
      'src/styles/ProductDetailPage.css',
      'src/utils/Router.jsx',
      'src/components/HomePage.jsx',
      'src/App.tsx',
      'src/types/admin.ts'
    ];

    for (const file of filesToUpload) {
      try {
        if (require('fs').existsSync(file)) {
          await ssh.putFile(file, `${remoteDir}/${file}`);
          console.log(`Uploaded ${file}`);
        }
      } catch (err) {
        console.log(`Note on ${file}: ${err.message}`);
      }
    }

    console.log('Building frontend & deploying on VPS...');
    const result = await ssh.execCommand(`
      cd ${remoteDir}
      echo "=== Copying verification and SEO files ==="
      cp -f public/google577a653af43801c7.html dist/google577a653af43801c7.html 2>/dev/null || true
      cp -f public/sitemap.xml dist/sitemap.xml 2>/dev/null || true
      cp -f public/robots.txt dist/robots.txt 2>/dev/null || true
      echo "=== Building Frontend ==="
      npm run build
      echo "=== Ensuring verification and SEO files exist in dist ==="
      cp -f public/google577a653af43801c7.html dist/google577a653af43801c7.html
      cp -f public/sitemap.xml dist/sitemap.xml 2>/dev/null || true
      cp -f public/robots.txt dist/robots.txt 2>/dev/null || true
      echo "=== Reloading Nginx & PM2 ==="
      systemctl reload nginx || systemctl restart nginx
      pm2 reload all || pm2 restart all || true
      echo "=== Verification File Check in Dist ==="
      ls -la dist/google*
      echo "=== PM2 Status ==="
      pm2 status || true
    `);

    console.log('STDOUT:\n', result.stdout);
    if (result.stderr) {
      console.log('STDERR:\n', result.stderr);
    }

    console.log('Deployment complete! Verifying live URLs...');
    ssh.dispose();

    const testVerificationUrl = 'https://www.nivaranupcyclers.in/google577a653af43801c7.html';
    const verifyRes = await checkUrl(testVerificationUrl);
    console.log(`\nGET ${testVerificationUrl}:`);
    console.log('Status Code:', verifyRes.statusCode);
    console.log('Content:\n', verifyRes.body ? verifyRes.body.trim() : verifyRes.error);

    const mainPageRes = await checkUrl('https://www.nivaranupcyclers.in/');
    console.log(`\nGET https://www.nivaranupcyclers.in/:`);
    console.log('Status Code:', mainPageRes.statusCode);
    const hasMetaTag = mainPageRes.body && mainPageRes.body.includes('google577a653af43801c7');
    console.log('Contains google-site-verification meta tag:', hasMetaTag);

  } catch (error) {
    console.error('Error deploying to VPS:', error);
    ssh.dispose();
  }
}

deploy();
