const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');
  const r = await ssh.execCommand('cat /var/www/nivaran/.env');
  console.log('Frontend .env:', r.stdout);
  if (r.stderr) console.error(r.stderr);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
