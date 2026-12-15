const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function permanentFix() {
  try {
    await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
    console.log('Connected!');

    // Step 1: Grant ownership of all tables to nivaran_user
    const fixPerms = await ssh.execCommand(`
      echo "=== Fixing PostgreSQL table ownership ==="
      su -c "psql -d nivaran_db -c \"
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
      \"" postgres
      echo "Permissions fixed!"
    `);
    console.log(fixPerms.stdout);
    if (fixPerms.stderr) console.error('STDERR:', fixPerms.stderr);

    // Step 2: Make sure products table has all needed columns 
    const fixProducts = await ssh.execCommand(`
      su -c "psql -d nivaran_db -c \"
        ALTER TABLE IF EXISTS products ADD COLUMN IF NOT EXISTS variant_types TEXT DEFAULT '[]';
        ALTER TABLE IF EXISTS products ADD COLUMN IF NOT EXISTS variants TEXT DEFAULT '[]';
        ALTER TABLE IF EXISTS products ADD COLUMN IF NOT EXISTS colors TEXT DEFAULT '[]';
      \"" postgres 2>/dev/null || \\
      PGPASSWORD=nivaran@secure123 psql -U nivaran_user -d nivaran_db -c "
        ALTER TABLE IF EXISTS products ADD COLUMN IF NOT EXISTS variant_types TEXT DEFAULT '[]';
        ALTER TABLE IF EXISTS products ADD COLUMN IF NOT EXISTS variants TEXT DEFAULT '[]';
        ALTER TABLE IF EXISTS products ADD COLUMN IF NOT EXISTS colors TEXT DEFAULT '[]';
      " 2>&1
      echo "Products table columns ensured!"
    `);
    console.log(fixProducts.stdout);

    // Step 3: Add nginx client_max_body_size and restart
    const fixNginx = await ssh.execCommand(`
      echo "=== Adding nginx body size limit ==="
      # Check if client_max_body_size already set
      if grep -q "client_max_body_size" /etc/nginx/sites-available/default; then
        echo "client_max_body_size already set"
      else
        # Add it inside the server blocks
        sed -i 's/server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;/server_name nivaranupcyclers.com www.nivaranupcyclers.com nivaranupcyclers.in www.nivaranupcyclers.in;\\n    client_max_body_size 60M;/' /etc/nginx/sites-available/default
        echo "Added client_max_body_size 60M to nginx"
      fi
      nginx -t && systemctl reload nginx
      echo "Nginx reloaded"
    `);
    console.log(fixNginx.stdout);

    // Step 4: Restart backend so it picks up the fixed DB ownership
    const restart = await ssh.execCommand(`
      cd /var/www/nivaran
      pm2 restart nivaran-api --update-env
      sleep 3
      echo "Backend restarted"
      pm2 logs nivaran-api --lines 20 --nostream 2>&1 | grep -v "^$" | tail -20
    `);
    console.log(restart.stdout);

    // Step 5: Test product creation via API
    const testProduct = await ssh.execCommand(`
      sleep 2
      echo "=== Testing product creation ==="
      TOKEN=$(curl -s -X POST http://localhost:5000/api/admin/login \\
        -H "Content-Type: application/json" \\
        -d '{"username":"admin","password":"admin@9606"}' 2>/dev/null | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('token','NO_TOKEN'))" 2>/dev/null)
      echo "Token: $TOKEN"
      
      RESPONSE=$(curl -s -w "\\nHTTP_STATUS:%{http_code}" \\
        -X POST http://localhost:5000/api/admin/products \\
        -H "Content-Type: application/json" \\
        -H "Authorization: Bearer $TOKEN" \\
        -d '{"title":"Test Product Fix","price":299,"category":"Test","description":"Testing product upload fix","stock":5,"images":"[]","material":"Cotton","featured":false,"variants":"[]","variant_types":"[]"}' 2>/dev/null)
      echo "Response: $RESPONSE"
    `);
    console.log(testProduct.stdout);
    if (testProduct.stderr) console.error('STDERR:', testProduct.stderr);

    ssh.dispose();
    console.log('Done!');
  } catch(e) { console.error(e); ssh.dispose(); }
}
permanentFix();
