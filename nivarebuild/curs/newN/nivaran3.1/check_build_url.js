const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');
  const r = await ssh.execCommand(`
    echo "=== Searching for API URL in built JS files ==="
    grep -rn "198.38.84.179" /var/www/nivaran/dist/assets/ || echo "No IP found"
    
    echo "=== Searching for http:// in built JS files ==="
    grep -rn "http://nivaranupcyclers" /var/www/nivaran/dist/assets/ || echo "No http://nivaranupcyclers found"

    echo "=== Searching for VITE_API_URL references ==="
    grep -rn "admin/login" /var/www/nivaran/dist/assets/ | head -n 5 || echo "No admin/login references found"
  `);
  console.log(r.stdout);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
