const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

async function run() {
  try {
    await ssh.connect({ host: '198.38.84.179', username: 'root', password: 'KP7ZFg9zlsLYpj4L' });
    console.log('Connected!');

    // Let's run a node script that intercepts the call or does a console.log in dbWrapper.get
    const runRemoteTest = await ssh.execCommand('cd /var/www/nivaran && node -e "' +
      'const db = require(\'./server/database.js\');' +
      'const originalGet = db.get;' +
      'db.get = function(sql, params, callback) {' +
      '  console.log(\'db.get CALLED WITH:\');' +
      '  console.log(\'sql:\', sql);' +
      '  console.log(\'params type:\', typeof params, Array.isArray(params) ? \'Array\' : \'\');' +
      '  console.log(\'params:\', params);' +
      '  console.log(\'callback type:\', typeof callback);' +
      '  return originalGet.call(this, sql, params, callback);' +
      '};' +
      'async function test() {' +
      '  try {' +
      '    const p = await db.getAsync(\'SELECT * FROM products LIMIT 1\');' +
      '    if (!p) return;' +
      '    ' +
      '    const params = [' +
      '      p.title + \' (Edit Test)\', p.description || \'\',' +
      '      parseFloat(p.price),' +
      '      p.compare_at_price ? parseFloat(p.compare_at_price) : null,' +
      '      p.images,' +
      '      p.category || \'\',' +
      '      p.material || \'\',' +
      '      parseInt(p.stock) || 0,' +
      '      p.featured ? 1 : 0,' +
      '      p.variants,' +
      '      p.variant_types,' +
      '      p.id' +
      '    ];' +
      '    ' +
      '    const pgSql = `UPDATE products SET ' +
      '      title=$1, description=$2, price=$3, compare_at_price=$4, images=$5, ' +
      '      category=$6, material=$7, stock=$8, featured=$9, variants=$10, variant_types=$11, ' +
      '      updated_at=CURRENT_TIMESTAMP ' +
      '      WHERE id=$12 RETURNING id, title`;' +
      '    ' +
      '    await db.getAsync(pgSql, params);' +
      '  } catch (e) {' +
      '    console.error(\'Error in test:\', e);' +
      '  }' +
      '}' +
      'test().then(() => process.exit(0));' +
      '"'
    );

    console.log('--- Intercepted output ---');
    console.log(runRemoteTest.stdout || runRemoteTest.stderr);

  } catch (err) {
    console.error(err);
  } finally {
    ssh.dispose();
  }
}

run();
