const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');

  // Check the actual admin.js PUT route on server to confirm fix is there
  const r1 = await ssh.execCommand('sed -n "280,340p" /var/www/nivaran/server/admin.js');
  console.log('Server admin.js PUT section:\n', r1.stdout);

  // Check if there's an issue with the dbWrapper - it auto-converts ? to $N
  // So when we pass $1 manually, it might get double-processed
  const r2 = await ssh.execCommand(`
    node -e "
      // Simulate what happens when we pass SQL with \$1 to dbWrapper.get
      const sql = 'UPDATE products SET title=\$1 WHERE id=\$2 RETURNING id';
      let paramIndex = 1;
      const pgSql = sql.replace(/\\?/g, () => '\$' + (paramIndex++));
      console.log('After replace:', pgSql);
    "
  `);
  console.log('SQL processing test:', r2.stdout);

  // Check what error the PUT actually gives
  // Try a direct curl with the admin credentials
  const r3 = await ssh.execCommand(`
    TOKEN=$(curl -s -X POST http://localhost:5000/api/admin/login \
      -H "Content-Type: application/json" \
      -d '{"username":"admin@9606","password":"admin@9606"}' 2>/dev/null | python3 -c "import sys,json; print(json.load(sys.stdin).get('token',''))" 2>/dev/null)
    echo "Token: ${#TOKEN} chars"
    
    # Get a real product ID from DB
    PROD_ID=$(PGPASSWORD=nivaran@secure123 psql -U nivaran_user -d nivaran_db -t -c "SELECT id FROM products LIMIT 1;" 2>/dev/null | tr -d ' ')
    echo "First product in DB: $PROD_ID"
    
    if [ -n "$PROD_ID" ] && [ -n "$TOKEN" ]; then
      RESULT=$(curl -s -w "\nHTTP:%{http_code}" \
        -X PUT http://localhost:5000/api/admin/products/$PROD_ID \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $TOKEN" \
        -d '{"title":"EDIT TEST OK","price":100,"category":"Test","description":"test","stock":5,"images":"[]","material":"","featured":false,"variants":"[]","variant_types":"[]"}')
      echo "PUT result: $RESULT"
    fi
  `);
  console.log('Direct API test:\n', r3.stdout);
  if (r3.stderr) console.error(r3.stderr);

  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
