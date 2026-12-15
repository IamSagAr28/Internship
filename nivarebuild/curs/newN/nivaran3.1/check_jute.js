const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function checkJuteProducts() {
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L',
  });
  const res = await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "UPDATE products SET city_showcase_sections = json_build_object('Kanpur', showcase_sections::json)::text, showcase_sections = '[]' WHERE id = 40 AND showcase_sections ILIKE '%kanpur%';"`);
  console.log('Update result:', res.stdout);
  const check = await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -t -A -c "SELECT id, showcase_sections, city_showcase_sections FROM products WHERE id = 40;"`);
  console.log('Check result:', check.stdout);
  ssh.dispose();
}

checkJuteProducts();
