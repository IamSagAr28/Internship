const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function testBagQueries() {
  await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
  const sql = "SELECT id, title, category FROM products WHERE LOWER(category) LIKE '%bag%' OR LOWER(title) LIKE '%bag%' OR LOWER(title) LIKE '%jute%' ORDER BY id;";
  const res = await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "${sql}"`);
  console.log(res.stdout);
  ssh.dispose();
}

testBagQueries();
