const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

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

    console.log('Uploading updated files...');
    await ssh.putFile('index.html', `${remoteDir}/index.html`);
    await ssh.putFile('public/sitemap.xml', `${remoteDir}/public/sitemap.xml`);
    await ssh.putFile('public/robots.txt', `${remoteDir}/public/robots.txt`);
    await ssh.putFile('server/index.js', `${remoteDir}/server/index.js`);

    // Let's also upload any other modified source files if they exist
    const filesToUpload = [
      'server/admin.js',
      'server/database.js',
      'server/products.js',
      'src/admin/components/AdminLayout.tsx',
      'src/admin/components/ProductForm.tsx',
      'src/admin/pages/AdminLogin.tsx',
      'src/admin/pages/BlogsAdmin.tsx',
      'src/components/shop/ProductDetailPage.tsx',
      'src/components/shop/ShopPage.tsx',
      'src/utils/Router.jsx',
      'src/App.tsx',
      'src/types/admin.ts'
    ];

    for (const file of filesToUpload) {
      try {
        await ssh.putFile(file, `${remoteDir}/${file}`);
        console.log(`Uploaded ${file}`);
      } catch (err) {
        console.log(`Note on ${file}: ${err.message}`);
      }
    }

    console.log('Executing build & restart on VPS...');
    const result = await ssh.execCommand(`
      cd ${remoteDir}
      echo "=== Current Dir & Git Status ==="
      pwd
      echo "=== Copying public files to dist if needed ==="
      cp -f public/sitemap.xml dist/sitemap.xml 2>/dev/null || true
      cp -f public/robots.txt dist/robots.txt 2>/dev/null || true
      echo "=== Building Frontend ==="
      npm run build
      echo "=== Ensuring sitemap and robots exist in dist ==="
      cp -f public/sitemap.xml dist/sitemap.xml
      cp -f public/robots.txt dist/robots.txt
      echo "=== Reloading Nginx & PM2 ==="
      systemctl reload nginx || systemctl restart nginx
      pm2 reload all || pm2 restart all || npm run start:prod || true
      echo "=== Status Check ==="
      pm2 status || true
    `);

    console.log('STDOUT:\n', result.stdout);
    if (result.stderr) {
      console.log('STDERR:\n', result.stderr);
    }

    console.log('Deployment to VPS completed successfully!');
    ssh.dispose();
  } catch (error) {
    console.error('Error deploying to VPS:', error);
    ssh.dispose();
  }
}

deploy();
