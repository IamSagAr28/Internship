const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function inspectServer() {
  try {
    await ssh.connect({
      host: '198.38.84.179',
      username: 'root',
      password: 'KP7ZFg9zlsLYpj4L',
    });

    console.log('--- GIT STATUS ON VPS ---');
    console.log((await ssh.execCommand('cd /var/www/nivaran && git status')).stdout);

    console.log('--- GIT LOG ON VPS ---');
    console.log((await ssh.execCommand('cd /var/www/nivaran && git log -n 15 --oneline')).stdout);

    console.log('--- GIT REF LOG / BRANCHES ON VPS ---');
    console.log((await ssh.execCommand('cd /var/www/nivaran && git reflog -n 15')).stdout);

    console.log('--- PM2 PROCESS LIST ---');
    console.log((await ssh.execCommand('pm2 list')).stdout);

    console.log('--- PM2 LOGS (last 50 lines) ---');
    console.log((await ssh.execCommand('pm2 logs --lines 50 --nostream')).stdout);

    console.log('--- NGINX SITES ENABLED ---');
    console.log((await ssh.execCommand('cat /etc/nginx/sites-enabled/*')).stdout);

    console.log('--- CHECK BACKUPS ON VPS ---');
    console.log((await ssh.execCommand('ls -la /var/www /root /backup* 2>/dev/null || true')).stdout);

    ssh.dispose();
  } catch (err) {
    console.error('Error:', err);
    ssh.dispose();
  }
}

inspectServer();
