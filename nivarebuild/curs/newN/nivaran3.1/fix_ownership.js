const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function fixOwnershipAndTest() {
  try {
    await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
    console.log('Connected!');

    // Fix ownership using postgres superuser properly
    const fixOwnership = await ssh.execCommand(`
      echo "=== Fixing table ownership as postgres superuser ==="
      su postgres -c "psql nivaran_db << 'SQL'
ALTER TABLE IF EXISTS orders OWNER TO nivaran_user;
ALTER TABLE IF EXISTS products OWNER TO nivaran_user;
ALTER TABLE IF EXISTS users OWNER TO nivaran_user;
ALTER TABLE IF EXISTS admin_users OWNER TO nivaran_user;
ALTER TABLE IF EXISTS blogs OWNER TO nivaran_user;
ALTER TABLE IF EXISTS hero_slides OWNER TO nivaran_user;
ALTER TABLE IF EXISTS newsletter_subscribers OWNER TO nivaran_user;
ALTER TABLE IF EXISTS membership_submissions OWNER TO nivaran_user;
ALTER TABLE IF EXISTS subscriptions OWNER TO nivaran_user;
ALTER TABLE IF EXISTS webhook_events OWNER TO nivaran_user;
ALTER TABLE IF EXISTS categories OWNER TO nivaran_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO nivaran_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO nivaran_user;
\\dt
SQL
"
      echo "Done granting!"
    `);
    console.log('Fix ownership result:\n', fixOwnership.stdout);
    if (fixOwnership.stderr) console.error('STDERR:', fixOwnership.stderr);

    // Test login and product create
    const testResult = await ssh.execCommand(`
      sleep 1
      echo "=== Get admin password from DB ==="
      su postgres -c "psql nivaran_db -c 'SELECT id, username FROM admin_users;'"
      
      echo ""
      echo "=== Test admin login ==="
      curl -s -X POST http://localhost:5000/api/admin/login \\
        -H "Content-Type: application/json" \\
        -d '{"username":"admin","password":"admin@9606"}'
    `);
    console.log('Test result:\n', testResult.stdout);

    ssh.dispose();
  } catch(e) { console.error(e); ssh.dispose(); }
}
fixOwnershipAndTest();
