const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function repairSSL() {
  try {
    console.log('Connecting to VPS...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L'
    });
    console.log('Connected!');

    const repairScript = `
      # Check if .in certificate exists
      if [ -f "/etc/letsencrypt/live/nivaranupcyclers.in/fullchain.pem" ]; then
        echo "Found .in certificate!"
      else
        echo "Warning: .in certificate missing. Trying to generate a combined certificate instead..."
        certbot --nginx -d nivaranupcyclers.com -d www.nivaranupcyclers.com -d nivaranupcyclers.in -d www.nivaranupcyclers.in --non-interactive --agree-tos -m info@nivaranupcyclers.in --redirect --expand
        exit 0
      fi

      # We have both certificates! Let's write separate server blocks for them.
      cat > /etc/nginx/sites-available/default << 'EOF'
# HTTP Redirect to HTTPS for ALL domains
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
    
    # Use the old .in certificates
    ssl_certificate /etc/letsencrypt/live/nivaranupcyclers.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nivaranupcyclers.in/privkey.pem;
    
    # Optional let's encrypt includes if they exist, ignoring for robustness
    
    # Redirect to .com
    return 301 https://nivaranupcyclers.com$request_uri;
}

# HTTPS block for .com (Serves the actual app)
server {
    listen 443 ssl http2;
    server_name nivaranupcyclers.com www.nivaranupcyclers.com;
    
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

      # Restart nginx
      systemctl restart nginx
      echo "Nginx successfully reconfigured to use separate SSL certificates!"
    `;

    console.log('Running SSL repair script...');
    const result = await ssh.execCommand(repairScript);
    console.log('STDOUT:', result.stdout);
    if (result.stderr) console.error('STDERR:', result.stderr);

    ssh.dispose();
  } catch (err) {
    console.error('Error:', err);
    ssh.dispose();
  }
}

repairSSL();
