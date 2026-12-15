const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  console.log('Connected!');
  const r = await ssh.execCommand(`
    echo "=== Last 30 lines of PM2 error log ==="
    tail -30 /root/.pm2/logs/nivaran-api-error.log

    echo ""
    echo "=== Last 30 lines of PM2 out log ==="
    tail -30 /root/.pm2/logs/nivaran-api-out.log
  `);
  console.log(r.stdout);
  if (r.stderr) console.error(r.stderr);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
