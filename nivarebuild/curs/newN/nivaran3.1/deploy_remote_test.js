const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

const updatedNginxConfig = `# HTTP Redirect to HTTPS for ALL domains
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
    
    # Use the old .in certificates
    ssl_certificate /etc/letsencrypt/live/nivaranupcyclers.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nivaranupcyclers.in/privkey.pem;
    
    # Redirect to .com
    return 301 https://nivaranupcyclers.com$request_uri;
}

# HTTPS block for .com (Serves the actual app)
server {
    listen 443 ssl http2;
    server_name nivaranupcyclers.com www.nivaranupcyclers.com;
    
    client_max_body_size 100M;
    
    # Use the new .com certificates
    ssl_certificate /etc/letsencrypt/live/nivaranupcyclers.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nivaranupcyclers.com/privkey.pem;
    
    root /var/www/nivaran/dist;
    index index.html;

    # Serve Frontend
    location / {
        try_files $uri $uri/ /index.html;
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
}
`;

async function run() {
  try {
    await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
    console.log('Connected!');

    // 1. Write the new Nginx configuration to Sites-Available
    console.log('Writing updated Nginx config...');
    await ssh.execCommand(`cat << 'EOF' > /etc/nginx/sites-available/default\n${updatedNginxConfig}\nEOF`);

    // 2. Test Nginx config
    console.log('Testing Nginx config...');
    const testResult = await ssh.execCommand('nginx -t');
    console.log(testResult.stdout || testResult.stderr);

    if (testResult.stderr.includes('successful') || testResult.stdout.includes('successful')) {
      console.log('✓ Nginx configuration is valid. Restarting Nginx...');
      
      // 3. Restart Nginx
      const restartResult = await ssh.execCommand('systemctl restart nginx');
      console.log(restartResult.stdout || restartResult.stderr || '✓ Nginx restarted successfully!');
      
      // 4. Verify systemctl status Nginx
      const statusResult = await ssh.execCommand('systemctl status nginx | head -n 5');
      console.log(statusResult.stdout);
    } else {
      console.error('❌ Nginx configuration test failed! Not restarting.');
    }

  } catch (err) {
    console.error(err);
  } finally {
    ssh.dispose();
  }
}

run();
