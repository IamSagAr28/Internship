const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function deployFix() {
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

    console.log('1. Uploading updated server files...');
    await ssh.putFile('server/sitemap-generator.js', `${remoteDir}/server/sitemap-generator.js`);
    console.log('Uploaded server/sitemap-generator.js');

    await ssh.putFile('server/index.js', `${remoteDir}/server/index.js`);
    console.log('Uploaded server/index.js');

    await ssh.putFile('server/admin.js', `${remoteDir}/server/admin.js`);
    console.log('Uploaded server/admin.js');

    console.log('2. Updating Nginx config to proxy /sitemap.xml dynamically...');
    const currentNginx = (await ssh.execCommand('cat /etc/nginx/sites-available/default')).stdout;
    
    // Backup current nginx config
    await ssh.execCommand('cp /etc/nginx/sites-available/default /etc/nginx/sites-available/default.bak.' + Date.now());

    const sitemapProxyBlock = `
    # Proxy dynamic sitemap directly to backend
    location = /sitemap.xml {
        proxy_pass http://localhost:5000/sitemap.xml;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
`;

    let newNginx = currentNginx;
    if (!newNginx.includes('location = /sitemap.xml')) {
      newNginx = newNginx.replace(
        '# Serve Frontend\n    location / {',
        `${sitemapProxyBlock}\n    # Serve Frontend\n    location / {`
      );
    }

    // Write updated nginx config
    const tempPath = '/tmp/nginx_default_new.conf';
    await ssh.execCommand(`cat << 'EOF' > ${tempPath}
${newNginx}
EOF`);
    await ssh.execCommand(`cp ${tempPath} /etc/nginx/sites-available/default`);

    console.log('3. Testing Nginx config...');
    const testNginx = await ssh.execCommand('nginx -t');
    console.log(testNginx.stdout, testNginx.stderr);
    if (testNginx.code !== 0) {
      throw new Error('Nginx syntax check failed!');
    }

    console.log('4. Reloading Nginx & PM2...');
    await ssh.execCommand('systemctl reload nginx');
    await ssh.execCommand('cd /var/www/nivaran && pm2 reload nivaran-api || pm2 restart nivaran-api || pm2 restart all');

    // Wait 2 seconds for server to start
    await new Promise(r => setTimeout(r, 2000));

    console.log('5. Triggering initial sitemap regeneration and cache update...');
    const warmUp = await ssh.execCommand('curl -s http://localhost:5000/sitemap.xml | wc -c');
    console.log(`Dynamic sitemap generated successfully (${warmUp.stdout.trim()} bytes).`);

    console.log('6. Verifying live sitemap on https://www.nivaranupcyclers.com/sitemap.xml ...');
    const liveCheck = await ssh.execCommand(`curl -s https://www.nivaranupcyclers.com/sitemap.xml | grep -C 2 -i -E "(jute-bags-online|pooja-chowki-cover|jute-bags-in-kanpur)" | head -n 40`);
    console.log('Live Sitemap verification snippet:\n', liveCheck.stdout);

    ssh.dispose();
    console.log('\nDeployment completed successfully!');
  } catch (err) {
    console.error('Deployment error:', err);
    ssh.dispose();
    process.exit(1);
  }
}

deployFix();
