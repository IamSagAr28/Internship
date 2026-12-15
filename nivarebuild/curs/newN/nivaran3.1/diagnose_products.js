const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function checkProductError() {
  try {
    await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
    console.log('Connected!');

    const result = await ssh.execCommand(`
      echo "=== Last 100 PM2 error logs ==="
      pm2 logs nivaran-api --lines 100 --nostream 2>&1 | grep -i "product\\|error\\|413\\|payload\\|large\\|timeout\\|images" | tail -50

      echo ""
      echo "=== Nginx client max body size ==="
      grep -r "client_max_body_size" /etc/nginx/ 2>/dev/null

      echo ""
      echo "=== Test product POST with small payload ==="
      TOKEN=$(curl -s -X POST http://localhost:5000/api/admin/login \\
        -H "Content-Type: application/json" \\
        -d '{"username":"admin","password":"admin@9606"}' | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('token',''))" 2>/dev/null)
      echo "Token: $TOKEN"

      RESPONSE=$(curl -s -o /tmp/product_test_response.txt -w "%{http_code}" \\
        -X POST http://localhost:5000/api/admin/products \\
        -H "Content-Type: application/json" \\
        -H "Authorization: Bearer $TOKEN" \\
        -d '{"title":"Test Product","price":100,"category":"Test","description":"Test desc","stock":10,"images":"[]"}')
      echo "HTTP status: $RESPONSE"
      cat /tmp/product_test_response.txt
    `);

    console.log(result.stdout);
    if (result.stderr) console.error('STDERR:', result.stderr);
    ssh.dispose();
  } catch(e) { console.error(e); ssh.dispose(); }
}
checkProductError();
