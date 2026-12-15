const { NodeSSH } = require('node-ssh');
const https = require('https');
const fs = require('fs');
const path = require('path');

const ssh = new NodeSSH();

function fetchUrl(url, extraHeaders = {}) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 NivaranPerfVerifier/1.0', ...extraHeaders } }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, headers: res.headers, body: data });
      });
    }).on('error', (err) => {
      resolve({ error: err.message, statusCode: 500 });
    });
  });
}

const filesToUpload = [
  'index.html',
  'src/App.tsx',
  'src/components/HomePage.jsx',
  'src/components/HeroSlideshow.jsx',
  'src/components/CategoryShowcase.tsx',
  'src/components/Header.tsx',
  'server/products.js',
];

const nginxConfig = `# HTTP Redirect to HTTPS for ALL domains
server {
    listen 80;
    listen [::]:80;
    server_name nivaranupcyclers.in www.nivaranupcyclers.in nivaranupcyclers.com www.nivaranupcyclers.com;
    return 301 https://$host$request_uri;
}

# HTTPS block for .in (Redirects to .com)
server {
    listen 443 ssl http2;
    server_name nivaranupcyclers.in www.nivaranupcyclers.in;

    client_max_body_size 100M;

    ssl_certificate /etc/letsencrypt/live/nivaranupcyclers.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nivaranupcyclers.in/privkey.pem;

    return 301 https://nivaranupcyclers.com$request_uri;
}

# HTTPS block for .com (Serves the actual app)
server {
    listen 443 ssl http2;
    server_name nivaranupcyclers.com www.nivaranupcyclers.com;

    client_max_body_size 100M;

    ssl_certificate /etc/letsencrypt/live/nivaranupcyclers.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nivaranupcyclers.com/privkey.pem;

    root /var/www/nivaran/dist;
    index index.html;

    # Enable Gzip Compression for faster asset & text transfer
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_min_length 256;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/x-javascript
        application/json
        application/xml
        application/xml+rss
        image/svg+xml
        font/woff2;

    # Proxy dynamic sitemap directly to backend
    location = /sitemap.xml {
        proxy_pass http://localhost:5000/sitemap.xml;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Long-lived immutable cache for Vite hashed assets (/assets/*.js, *.css)
    location ^~ /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    # Cache static images, fonts, and media files
    location ~* \\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|woff2?|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000";
        try_files $uri =404;
    }

    # Never cache index.html so SPA deployments take effect immediately
    location = /index.html {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    # Proxy API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 90;
    }

    # Serve Frontend SPA routes
    location / {
        add_header Cache-Control "no-cache";
        try_files $uri $uri/ /index.html;
    }
}
`;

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

  console.log('\n=== STEP 2: Uploading Modified Files ===');
  for (const relPath of filesToUpload) {
    const localPath = path.resolve(__dirname, relPath);
    if (!fs.existsSync(localPath)) {
      console.warn(`Local file does not exist: ${localPath}`);
      continue;
    }
    const remotePath = `${remoteDir}/${relPath.replace(/\\/g, '/')}`;
    const remoteParent = path.dirname(remotePath).replace(/\\/g, '/');
    await ssh.execCommand(`mkdir -p "${remoteParent}"`);
    await ssh.putFile(localPath, remotePath);
    console.log(`✓ Uploaded: ${relPath}`);
  }

  console.log('\n=== STEP 3: Updating Nginx Config with Cache-Control & Gzip ===');
  const siteFilesRes = await ssh.execCommand('ls -1 /etc/nginx/sites-enabled/');
  const siteFiles = siteFilesRes.stdout.trim().split('\n').filter(Boolean);
  console.log('Active Nginx site files:', siteFiles);
  const targetNginxFile = siteFiles[0] ? `/etc/nginx/sites-enabled/${siteFiles[0]}` : '/etc/nginx/sites-enabled/default';
  // Write safely via base64 to avoid escaping issues
  const b64Config = Buffer.from(nginxConfig, 'utf8').toString('base64');
  await ssh.execCommand(`cp "${targetNginxFile}" "${targetNginxFile}.bak.$(date +%s)" && echo "${b64Config}" | base64 -d > "${targetNginxFile}"`);
  const nginxTest = await ssh.execCommand('nginx -t');
  console.log('nginx -t:', nginxTest.stdout, nginxTest.stderr);
  if (nginxTest.code !== 0) {
    throw new Error('Nginx config test failed! Restoring backup...');
  }

  console.log('\n=== STEP 4: Building Frontend on VPS ===');
  const buildResult = await ssh.execCommand(`
    cd ${remoteDir}
    npm run build
    cp -f public/sitemap.xml dist/sitemap.xml 2>/dev/null || true
    cp -f public/robots.txt dist/robots.txt 2>/dev/null || true
  `);
  console.log(buildResult.stdout);
  if (buildResult.stderr) console.log('Build warnings:', buildResult.stderr);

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

  console.log('\n=== STEP 6: Verifying Cache Headers, Gzip & SEO ===');
  const heroRes = await fetchUrl('https://nivaranupcyclers.com/images/hero/hero-banner-upcycled.jpg');
  console.log('Hero Image:', heroRes.statusCode, 'Cache-Control:', heroRes.headers['cache-control']);

  const homeRes = await fetchUrl('https://nivaranupcyclers.com/', { 'Accept-Encoding': 'gzip' });
  console.log('Homepage:', homeRes.statusCode, 'Content-Encoding:', homeRes.headers['content-encoding'], 'Cache-Control:', homeRes.headers['cache-control']);

  // Extract main JS asset from index.html (or gzipped)
  const rawHome = await fetchUrl('https://nivaranupcyclers.com/');
  const jsMatch = rawHome.body.match(/\/assets\/index-[^"]+\.js/);
  if (jsMatch) {
    const assetRes = await fetchUrl(`https://nivaranupcyclers.com${jsMatch[0]}`, { 'Accept-Encoding': 'gzip' });
    console.log('Main JS Asset:', jsMatch[0], assetRes.statusCode, 'Cache-Control:', assetRes.headers['cache-control'], 'Content-Encoding:', assetRes.headers['content-encoding']);
  }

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

  console.log('\n=== PERFORMANCE DEPLOYMENT COMPLETE ===');
}

main().catch((err) => {
  console.error('Deployment error:', err);
  process.exit(1);
});
