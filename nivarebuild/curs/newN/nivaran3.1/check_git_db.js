const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function checkGitAndDb() {
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L',
  });

  console.log('=== GIT STATUS ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && git status')).stdout);

  console.log('=== GIT REFLOG ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && git reflog -n 20')).stdout);

  console.log('=== GIT DIFF IF ANY ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && git diff --name-only')).stdout);

  console.log('=== CHECK POSTGRES DB ON VPS ===');
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';" 2>/dev/null || true`)).stdout);
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT COUNT(*) FROM products;" 2>/dev/null || true`)).stdout);
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT COUNT(*) FROM blogs;" 2>/dev/null || true`)).stdout);

  console.log('=== CHECK LOCAL ENVIRONMENT / DB CONFIG IN /var/www/nivaran ===');
  console.log((await ssh.execCommand('cd /var/www/nivaran && cat .env')).stdout);
  console.log((await ssh.execCommand('cd /var/www/nivaran && cat server/.env')).stdout);

  ssh.dispose();
}

checkGitAndDb();
