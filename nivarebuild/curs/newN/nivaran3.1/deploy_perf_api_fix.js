const { NodeSSH } = require('node-ssh');
const https = require('https');
const fs = require('fs');
const path = require('path');

const ssh = new NodeSSH();

function fetchUrl(url, extraHeaders = {}) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 NivaranPerfVerifier/1.0', ...extraHeaders } }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, headers: res.headers, body: data, ms: Date.now() - t0 });
      });
    }).on('error', (err) => {
      resolve({ error: err.message, statusCode: 500, ms: Date.now() - t0 });
    });
  });
}

const filesToUpload = [
  'server/products.js',
  'server/blogs.js',
  'src/utils/shopApi.ts',
  'src/hooks/useShopifyBlogs.ts',
  'src/components/BlogSection.tsx',
];

async function main() {
  console.log('=== STEP 1: Connecting to Production VPS ===');
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L',
    readyTimeout: 30000
  });
  console.log('✓ SSH Connected');

  const remoteDir = '/var/www/nivaran';

  console.log('\n=== STEP 2: Cleaning duplicate Nginx backup file from sites-enabled ===');
  const nginxClean = await ssh.execCommand('mv /etc/nginx/sites-enabled/default.bak.* /root/ 2>/dev/null || true; ls -la /etc/nginx/sites-enabled/ && nginx -t');
  console.log(nginxClean.stdout);
  if (nginxClean.stderr) console.log('nginx -t:', nginxClean.stderr);

  console.log('\n=== STEP 3: Uploading API & Frontend Payload Fixes ===');
  for (const relPath of filesToUpload) {
    const localPath = path.resolve(__dirname, relPath);
    const remotePath = `${remoteDir}/${relPath.replace(/\\/g, '/')}`;
    await ssh.putFile(localPath, remotePath);
    console.log(`✓ Uploaded: ${relPath}`);
  }

  console.log('\n=== STEP 4: Building Frontend on VPS ===');
  const buildResult = await ssh.execCommand(`
    cd ${remoteDir}
    npm run build
    cp -f public/sitemap.xml dist/sitemap.xml 2>/dev/null || true
    cp -f public/robots.txt dist/robots.txt 2>/dev/null || true
  `);
  console.log(buildResult.stdout);

  console.log('\n=== STEP 5: Restarting PM2 & Reloading Nginx ===');
  const restartRes = await ssh.execCommand(`
    pm2 restart nivaran-api || pm2 restart all
    systemctl reload nginx || systemctl restart nginx
    sleep 2
    pm2 status
  `);
  console.log(restartRes.stdout);

  ssh.dispose();
  await new Promise(r => setTimeout(r, 3000));

  console.log('\n=== STEP 6: Measuring API Payload Sizes & Speeds ===');
  for (const ep of ['/api/products', '/api/blogs?limit=3&summary=1', '/api/hero-slides']) {
    const res = await fetchUrl(`https://nivaranupcyclers.com${ep}`, { 'Accept-Encoding': 'gzip' });
    console.log(`${ep} -> Status: ${res.statusCode} | Time: ${res.ms}ms | Wire Bytes: ${res.body.length} | Cache: ${res.headers['cache-control'] || 'none'} | Encoding: ${res.headers['content-encoding'] || 'none'}`);
  }

  console.log('\n=== STEP 7: Verifying All SEO Routes ===');
  const seoChecks = [
    'https://nivaranupcyclers.com/robots.txt',
    'https://nivaranupcyclers.com/sitemap.xml',
    'https://nivaranupcyclers.com/api/page-seo',
    'https://nivaranupcyclers.com/products/aasan',
    'https://nivaranupcyclers.com/products/bags',
    'https://nivaranupcyclers.com/DEL/eco-friendly-corporate-gifts',
    'https://nivaranupcyclers.com/blogs/news/pooja-waste-disposal-in-kanpur',
  ];
  for (const u of seoChecks) {
    const r = await fetchUrl(u);
    console.log(`[SEO ${r.statusCode}] ${u}`);
  }
}

main().catch((err) => {
  console.error('Deployment error:', err);
  process.exit(1);
});
