const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function fixNginxAndBuild() {
  try {
    console.log('Connecting to VPS...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L'
    });
    console.log('Connected!');

    const fixScript = `
      # Create proper nginx config with SSL
      cat > /etc/nginx/sites-available/default << 'EOF'
server {
    listen 80;
    server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;
    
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
EOF

      # Ensure symlink
      ln -sf /etc/nginx/sites-available/default /etc/nginx/sites-enabled/default
      
      # Restart nginx
      systemctl restart nginx
      systemctl status nginx --no-pager
      
      # Now rebuild the frontend and backend with .com env vars
      cd /var/www/nivaran
      echo "Building frontend..."
      npm run build
      
      echo "Restarting backend..."
      pm2 restart nivaran-api || pm2 restart all
    `;

    console.log('Running final setup script...');
    const result = await ssh.execCommand(fixScript);
    console.log('STDOUT:', result.stdout);
    if (result.stderr) console.error('STDERR:', result.stderr);

    ssh.dispose();
  } catch (err) {
    console.error('Error:', err);
    ssh.dispose();
  }
}

fixNginxAndBuild();
