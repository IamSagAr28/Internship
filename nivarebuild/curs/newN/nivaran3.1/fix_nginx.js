const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function fixNginx() {
  try {
    console.log('Connecting to VPS...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L'
    });
    console.log('Connected!');

    const fixScript = `
      # Stop nginx fully
      killall nginx || true
      systemctl stop nginx || true
      
      # We probably duplicated server_name in sites-enabled and conf.d
      # Let's just restore from a clean state or fix it
      
      # Remove any conflicting conf.d if sites-enabled is used
      rm -f /etc/nginx/conf.d/default.conf
      
      # Let's just create a clean config for /etc/nginx/sites-available/default
      cat > /etc/nginx/sites-available/default << 'EOF'
server {
    listen 80;
    server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;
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

      # Start nginx
      systemctl start nginx
      
      # Check status
      systemctl status nginx --no-pager
      
      echo "Running certbot..."
      certbot --nginx -d nivaranupcyclers.com -d www.nivaranupcyclers.com --non-interactive --agree-tos -m info@nivaranupcyclers.in --redirect
    `;

    console.log('Running fix script...');
    const result = await ssh.execCommand(fixScript);
    console.log('STDOUT:', result.stdout);
    if (result.stderr) console.error('STDERR:', result.stderr);

    ssh.dispose();
  } catch (err) {
    console.error('Error:', err);
    ssh.dispose();
  }
}

fixNginx();
