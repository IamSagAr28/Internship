const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

ssh.connect({
  host: '198.38.84.179',
  username: 'root',
  password: 'KP7ZFg9zlsLYpj4L'
}).then(async () => {
  console.log('Connected to VPS!');
  
  const deployScript = `
    set -e
    cd /var/www/nivaran
    
    echo "=== Fetching and resetting to latest origin/main ==="
    git config --global --add safe.directory /var/www/nivaran || true
    git fetch origin main
    git reset --hard origin/main
    
    echo "=== Running git log to verify latest commit ==="
    git log -n 1
    
    echo "=== Checking .env.production file content ==="
    cat .env.production
    
    echo "=== Installing dependencies ==="
    npm install
    
    echo "=== Building frontend ==="
    npm run build
    
    echo "=== Installing server dependencies ==="
    cd server
    npm install
    
    echo "=== Restarting Backend ==="
    pm2 restart nivaran-api || pm2 restart all
    
    echo "=== PM2 Status ==="
    pm2 status
  `;

  console.log('Running deployment script...');
  const result = await ssh.execCommand(deployScript);
  console.log('--- STDOUT ---');
  console.log(result.stdout);
  
  if (result.stderr) {
    console.error('--- STDERR ---');
    console.error(result.stderr);
  }

  ssh.dispose();
}).catch(e => {
  console.error('Connection failed:', e);
  ssh.dispose();
});
