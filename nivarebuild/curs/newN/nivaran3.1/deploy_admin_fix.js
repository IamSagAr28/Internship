const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');

  console.log('Uploading fixed admin.js...');
  await ssh.putFile('server/admin.js', '/var/www/nivaran/server/admin.js');

  const result = await ssh.execCommand(`
    pm2 restart nivaran-api --update-env
    sleep 3
    echo "=== Server restarted. Testing product edit (PUT) via API ==="
    TOKEN=$(curl -s -X POST http://localhost:5000/api/admin/login \
      -H "Content-Type: application/json" \
      -d '{"username":"admin@9606","password":"admin@9606"}' | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('token','NO_TOKEN'))" 2>/dev/null)
    echo "Token: $TOKEN"

    # Get first product id
    PROD_ID=$(curl -s http://localhost:5000/api/admin/products \
      -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; d=json.load(sys.stdin); prods=d.get('products',[]); print(prods[0]['id'] if prods else 'NONE')" 2>/dev/null)
    echo "First product ID: $PROD_ID"

    if [ "$PROD_ID" != "NONE" ] && [ -n "$PROD_ID" ]; then
      echo "Testing PUT on product $PROD_ID..."
      EDIT_RESPONSE=$(curl -s -w "\nHTTP_STATUS:%{http_code}" \
        -X PUT http://localhost:5000/api/admin/products/$PROD_ID \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $TOKEN" \
        -d '{"title":"Test Edit Working","price":299,"category":"Test","description":"Edit test","stock":5,"images":"[]","material":"Cotton","featured":false,"variants":"[]","variant_types":"[]"}')
      echo "Edit response: $EDIT_RESPONSE"
    else
      echo "No products found to test with"
    fi
  `);
  console.log(result.stdout);
  if (result.stderr) console.error('STDERR:', result.stderr);
  ssh.dispose();
  console.log('Done!');
}).catch(e => { console.error(e); ssh.dispose(); });
