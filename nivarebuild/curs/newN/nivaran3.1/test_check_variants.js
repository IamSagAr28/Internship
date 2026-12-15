const https = require('https');
https.get('https://nivaranupcyclers.com/api/products', (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const list = JSON.parse(d).products;
    let issues = 0;
    for (const p of list) {
      if (p.variant_types) {
        if (!Array.isArray(p.variant_types)) {
          console.log('variant_types NOT ARRAY in product:', p.id, p.title, p.variant_types);
          issues++;
        } else {
          for (const vt of p.variant_types) {
            if (!vt || typeof vt !== 'object' || !Array.isArray(vt.options)) {
              console.log('BAD VARIANT_TYPE in product:', p.id, p.title, vt);
              issues++;
            }
          }
        }
      }
      if (p.colors && !Array.isArray(p.colors)) {
        console.log('colors NOT ARRAY in product:', p.id, p.title, p.colors);
        issues++;
      }
      if (p.variants && !Array.isArray(p.variants)) {
        console.log('variants NOT ARRAY in product:', p.id, p.title, p.variants);
        issues++;
      }
      if (typeof p.price !== 'number' && typeof p.price !== 'string' && p.price != null) {
        console.log('weird price:', p.id, p.price);
        issues++;
      }
    }
    console.log('Check finished, total issues found:', issues);
  });
});
