const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');
  const r = await ssh.execCommand(`
    echo "=== Searching for .in url in index JS ==="
    grep -o -E ".{0,100}nivaranupcyclers.in.{0,100}" /var/www/nivaran/dist/assets/index-gK-Fgm5y.js || echo "Not found"
  `);
  console.log(r.stdout);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
