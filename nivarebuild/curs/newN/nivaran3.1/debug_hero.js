const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function debugHeroSlides() {
  try {
    console.log('Connecting to VPS...');
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L'
    });
    console.log('Connected!');

    // Check logs and test the API
    const debugScript = `
      cd /var/www/nivaran

      echo "=== PM2 logs (last 50 lines) ==="
      pm2 logs nivaran-api --lines 50 --nostream 2>&1 | tail -80

      echo ""
      echo "=== Test GET hero slides admin ==="
      # Get admin token first - try login
      TOKEN=$(curl -s -X POST http://localhost:5000/api/admin/login \
        -H "Content-Type: application/json" \
        -d '{"username":"admin","password":"admin123"}' | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('token',''))" 2>/dev/null)
      echo "Token obtained: $TOKEN"

      echo ""
      echo "=== Test hero slides GET ==="
      curl -s http://localhost:5000/api/hero-slides/admin \
        -H "Authorization: Bearer $TOKEN" | python3 -m json.tool

      echo ""
      echo "=== Check hero_slides table ==="
      sqlite3 /var/www/nivaran/nivaran.db "SELECT id, title, image FROM hero_slides LIMIT 5;" 2>/dev/null || \
      sqlite3 /var/www/nivaran/server/nivaran.db "SELECT id, title, image FROM hero_slides LIMIT 5;" 2>/dev/null || \
      echo "Could not access SQLite DB directly"
    `;

    const result = await ssh.execCommand(debugScript);
    console.log('STDOUT:', result.stdout);
    if (result.stderr) console.error('STDERR:', result.stderr);

    ssh.dispose();
  } catch (err) {
    console.error('Error:', err);
    ssh.dispose();
  }
}

debugHeroSlides();
