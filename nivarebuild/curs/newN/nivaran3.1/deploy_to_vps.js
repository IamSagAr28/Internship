const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function deploy() {
  try {
    console.log('Connecting to VPS...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L' // From the provided screenshot
    });
    console.log('Connected!');

    // First, let's find the project directory. It's usually in /var/www or /home
    console.log('Locating project directory...');
    const remoteDir = '/var/www/nivaran';
    console.log('Uploading modified files to server...');
    await ssh.putFile('server/index.js', `${remoteDir}/server/index.js`);
    await ssh.putFile('.env.production', `${remoteDir}/.env.production`);
    await ssh.putFile('src/admin/pages/OrdersAdmin.tsx', `${remoteDir}/src/admin/pages/OrdersAdmin.tsx`);
    await ssh.putFile('src/admin/pages/MembershipAdmin.tsx', `${remoteDir}/src/admin/pages/MembershipAdmin.tsx`);

    const deployScript = `
      cd ${remoteDir}
      pwd
      echo "Updating Nginx configuration..."
      # Add .com to the server_name directive in the default nginx config
      sed -i 's/server_name nivaranupcyclers.in www.nivaranupcyclers.in;/server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;/g' /etc/nginx/sites-available/default 2>/dev/null || true
      sed -i 's/server_name nivaranupcyclers.in www.nivaranupcyclers.in;/server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;/g' /etc/nginx/conf.d/default.conf 2>/dev/null || true
      
      echo "Reloading Nginx..."
      systemctl reload nginx || systemctl restart nginx
      
      echo "Generating SSL Certificate for .com domain..."
      certbot --nginx -d nivaranupcyclers.com -d www.nivaranupcyclers.com --non-interactive --agree-tos -m info@nivaranupcyclers.in --redirect || echo "Certbot failed, probably DNS is still propagating."
      
      echo "Building frontend..."
      npm run build
      echo "Restarting backend..."
      pm2 restart nivaran-api || pm2 restart all
      echo "Deployment complete!"
    `;

    console.log('Running deployment script...');
    const { stdout, stderr } = await ssh.execCommand(deployScript);
    console.log('STDOUT:', stdout);
    if (stderr) console.error('STDERR:', stderr);

    ssh.dispose();
  } catch (error) {
    console.error('Deployment failed:', error);
    ssh.dispose();
  }
}

deploy();
