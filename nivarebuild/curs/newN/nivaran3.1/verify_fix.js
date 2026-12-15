const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();
ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' }).then(async () => {
  const r = await ssh.execCommand('grep -n "DATABASE_URL" /var/www/nivaran/server/admin.js | head -10');
  console.log('DATABASE_URL checks in admin.js:\n', r.stdout);
  const r2 = await ssh.execCommand('grep -c "pgSql" /var/www/nivaran/server/admin.js');
  console.log('pgSql occurrences in admin.js:', r2.stdout.trim());
  const r3 = await ssh.execCommand('pm2 logs nivaran-api --lines 5 --nostream 2>&1 | tail -5');
  console.log('PM2 logs:\n', r3.stdout);
  ssh.dispose();
}).catch(e => { console.error(e); ssh.dispose(); });
