const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function deepCheckVPS() {
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L',
  });

  console.log('=== VPS GIT LOG WITH COMMITS AND AUTHORS ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && git log -n 10 --pretty=fuller')).stdout);

  console.log('=== VPS GIT REFLOG DETAILED ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && git reflog --date=iso -n 30')).stdout);

  console.log('=== VPS CHECK FILE MODIFICATION DATES IN /var/www/nivaran ===');
  console.log((await ssh.execCommand('find /var/www/nivaran -maxdepth 3 -type f -mtime -30 -ls | head -n 50')).stdout);

  console.log('=== VPS CHECK NGINX LOGS (RECENT ERRORS / REQUESTS) ===');
  console.log((await ssh.execCommand('tail -n 40 /var/log/nginx/access.log')).stdout);
  console.log((await ssh.execCommand('tail -n 40 /var/log/nginx/error.log')).stdout);

  ssh.dispose();
}

deepCheckVPS();
