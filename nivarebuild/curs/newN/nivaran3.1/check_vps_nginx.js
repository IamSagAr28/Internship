const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function run() {
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L'
  });
  
  const r = await ssh.execCommand('cd /var/www/nivaran && pwd && ls -l package.json && date');
  console.log(r.stdout);
  
  const rBuild = await ssh.execCommand('cd /var/www/nivaran && npm run build');
  console.log('Build output:');
  console.log(rBuild.stdout);
  console.log(rBuild.stderr);
  
  const rAfter = await ssh.execCommand('ls -ld /var/www/nivaran/dist && ls -lt /var/www/nivaran/dist/assets | head -n 5');
  console.log('After build:');
  console.log(rAfter.stdout);

  ssh.dispose();
}

run().catch(console.error);
