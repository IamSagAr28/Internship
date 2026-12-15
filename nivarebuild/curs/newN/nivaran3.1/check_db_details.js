const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function checkServerDetails() {
  await ssh.connect({
    host: '198.38.84.179',
    username: 'root',
    password: 'KP7ZFg9zlsLYpj4L',
  });

  console.log('=== DATABASE COLUMNS IN PRODUCTS TABLE ===');
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "\\d products"`)).stdout);

  console.log('=== SAMPLE PRODUCTS ROW (COLUMNS) ===');
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT id, title, custom_slug, city_slugs, showcase_sections FROM products LIMIT 3;" 2>/dev/null || true`)).stdout);

  console.log('=== SITE SETTINGS / HERO SLIDES / CATEGORIES ===');
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT * FROM site_settings;" 2>/dev/null || true`)).stdout);
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT id, name FROM categories;" 2>/dev/null || true`)).stdout);
  console.log((await ssh.execCommand(`sudo -u postgres psql -d nivaran_db -c "SELECT id, title FROM hero_slides;" 2>/dev/null || true`)).stdout);

  console.log('=== CHECK GIT REFLOG DETAILS ===');
  console.log((await ssh.execCommand(`cd /var/www/nivaran && git log -g -n 10 --format="%h %ci %gd: %gs"`)).stdout);

  ssh.dispose();
}

checkServerDetails();
