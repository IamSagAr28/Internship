const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  const r = await ssh.execCommand(`
    echo "=== Testing product creation ==="
    TOKEN=$(curl -s -X POST http://localhost:5000/api/admin/login \
      -H "Content-Type: application/json" \
      -d '{"username":"admin@9606","password":"admin@9606"}' | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('token','NO_TOKEN'))" 2>/dev/null)
    echo "Token obtained: $TOKEN"

    RESPONSE=$(curl -s -w "\nHTTP_STATUS:%{http_code}" \
      -X POST http://localhost:5000/api/admin/products \
      -H "Content-Type: application/json" \
      -H "Authorization: Bearer $TOKEN" \
      -d '{"title":"Test Product Fix","price":299,"category":"Test","description":"Testing product upload fix","stock":5,"images":"[]","material":"Cotton","featured":false,"variants":"[]","variant_types":"[]"}')
    echo "Response: $RESPONSE"

    echo ""
    echo "=== PM2 error log - ownership errors gone? ==="
    pm2 logs nivaran-api --lines 8 --nostream 2>&1 | grep -v "^$" | tail -8
  `);
  console.log(r.stdout);
  if (r.stderr) console.error(r.stderr);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
