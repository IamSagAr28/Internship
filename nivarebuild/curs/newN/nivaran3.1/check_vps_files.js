const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function checkVpsFiles() {
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L',
  });

  console.log('=== VPS GIT STATUS ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && git status')).stdout);

  console.log('=== VPS PRODUCT DETAIL PAGE IN SRC ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && head -n 30 src/components/shop/ProductDetailPage.tsx')).stdout);

  console.log('=== VPS DIST INDEX.HTML META TAGS ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && head -n 35 dist/index.html')).stdout);

  console.log('=== VPS PUBLIC SITEMAP ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && head -n 30 public/sitemap.xml')).stdout);

  ssh.dispose();
}

checkVpsFiles();
