const https = require('https');

function get(path) {
  return new Promise(resolve => {
    https.get('https://nivaranupcyclers.com' + path, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          resolve({ path, status: res.statusCode, data: JSON.parse(data) });
        } catch {
          resolve({ path, status: res.statusCode, data: data.slice(0, 300) });
        }
      });
    }).on('error', err => resolve({ path, error: err.message }));
  });
}

async function testSlugs() {
  const tests = [
    '/api/products/jute-bag-in-kanpur',
    '/api/products/jute-shopping-bag-in-kanpur',
    '/api/products/jute-office-bags-in-kanpur',
    '/api/products/small-jute-purse-in-kanpur',
    '/api/products/jute-sling-bag-in-kanpur',
    '/api/products/jute-bag-long-sling-in-kanpur',
    '/api/products/canvas-laptop-bag-in-kanpur',
    '/api/products/denim-shopping-bag-in-kanpur',
    '/api/products/40',
    '/api/products/63',
    '/api/products/44',
    '/api/products/35'
  ];

  for (const t of tests) {
    const res = await get(t);
    if (res.data && res.data.id) {
      console.log(`URL: ${t} => Product ID: ${res.data.id} | Title: "${res.data.title}"`);
    } else {
      console.log(`URL: ${t} => Status: ${res.status} | Output:`, res.data);
    }
  }
}

testSlugs();
