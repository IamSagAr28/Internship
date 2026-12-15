const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function deepDiagnose() {
  try {
    await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
    console.log('Connected!');

    // Step 1: find admin credentials and test product upload
    const result = await ssh.execCommand(`
      cd /var/www/nivaran

      echo "=== Admin users in DB ==="
      node -e "
        const db = require('./server/database');
        db.allAsync('SELECT id, username, email FROM admin_users').then(rows => {
          console.log(JSON.stringify(rows, null, 2));
          process.exit(0);
        }).catch(e => { console.error(e.message); process.exit(1); });
      "
    `);
    console.log('DB users:', result.stdout);

    // Step 2: check nginx body size limit
    const nginxCheck = await ssh.execCommand(`
      echo "=== Nginx config for body size ==="
      cat /etc/nginx/sites-available/default | grep -i "max_body\\|client_max"

      echo ""
      echo "=== Express body limit in server code ==="
      grep -n "limit\\|50mb\\|json" /var/www/nivaran/server/index.js | head -20

      echo ""
      echo "=== Check if Postgres products table exists ==="
      su -c "psql -d nivaran_db -c '\\\\dt products;'" postgres 2>/dev/null || \\
      PGPASSWORD=nivaran@secure123 psql -U nivaran_user -d nivaran_db -c '\\dt products;' 2>/dev/null || \\
      echo "Checking via node..."
      node -e "
        const db = require('./server/database');
        db.getAsync('SELECT COUNT(*) as count FROM products').then(r => {
          console.log('Products count:', r.count);
          process.exit(0);
        }).catch(e => { console.error('DB error:', e.message); process.exit(1); });
      " 2>&1

      echo ""
      echo "=== Recent error log lines ==="
      tail -30 /root/.pm2/logs/nivaran-api-error.log
    `);
    console.log(nginxCheck.stdout);
    if (nginxCheck.stderr) console.error('STDERR:', nginxCheck.stderr);

    ssh.dispose();
  } catch(e) { console.error(e); ssh.dispose(); }
}
deepDiagnose();
