const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');

  // Clear PM2 logs and restart fresh
  const result = await ssh.execCommand(`
    pm2 flush
    pm2 restart nivaran-api --update-env
    sleep 5
    echo "=== Fresh PM2 logs after restart ==="
    pm2 logs nivaran-api --lines 30 --nostream 2>&1 | tail -30
  `);
  console.log(result.stdout);
  if (result.stderr) console.error(result.stderr);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
