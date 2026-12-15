const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function fixCorsAndEnv() {
  try {
    console.log('Connecting to VPS...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L'
    });
    console.log('Connected!');

    const fixScript = `
      cd /var/www/nivaran

      echo "=== Current server .env ==="
      cat server/.env 2>/dev/null || cat .env

      echo ""
      echo "=== Updating FRONTEND_URL and CLIENT_URL in server .env ==="
      # Update FRONTEND_URL to com
      if [ -f "server/.env" ]; then
        sed -i 's|FRONTEND_URL=https://nivaranupcyclers.in|FRONTEND_URL=https://nivaranupcyclers.com|g' server/.env
        sed -i 's|CLIENT_URL=https://nivaranupcyclers.in|CLIENT_URL=https://nivaranupcyclers.com|g' server/.env
        # Add FRONTEND_URL if it doesn't exist
        grep -q "FRONTEND_URL" server/.env || echo "FRONTEND_URL=https://nivaranupcyclers.com" >> server/.env
        grep -q "CLIENT_URL" server/.env || echo "CLIENT_URL=https://nivaranupcyclers.com" >> server/.env
        cat server/.env
      fi

      if [ -f ".env" ]; then
        sed -i 's|FRONTEND_URL=https://nivaranupcyclers.in|FRONTEND_URL=https://nivaranupcyclers.com|g' .env
        sed -i 's|CLIENT_URL=https://nivaranupcyclers.in|CLIENT_URL=https://nivaranupcyclers.com|g' .env
        grep -q "FRONTEND_URL" .env || echo "FRONTEND_URL=https://nivaranupcyclers.com" >> .env
        grep -q "CLIENT_URL" .env || echo "CLIENT_URL=https://nivaranupcyclers.com" >> .env
      fi
    `;

    const result1 = await ssh.execCommand(fixScript);
    console.log('Env check:\n', result1.stdout);

    // Now upload our fixed server/index.js and restart
    console.log('Uploading fixed server/index.js...');
    await ssh.putFile('server/index.js', '/var/www/nivaran/server/index.js');

    const restartScript = `
      cd /var/www/nivaran
      echo "Restarting backend with updated env..."
      pm2 restart nivaran-api --update-env
      sleep 3
      echo "Last PM2 logs:"
      pm2 logs nivaran-api --lines 10 --nostream 2>&1 | tail -20
    `;

    const result2 = await ssh.execCommand(restartScript);
    console.log('Restart result:\n', result2.stdout);
    if (result2.stderr) console.error('STDERR:', result2.stderr);

    ssh.dispose();
  } catch (err) {
    console.error('Error:', err);
    ssh.dispose();
  }
}

fixCorsAndEnv();
