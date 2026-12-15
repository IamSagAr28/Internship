const fs = require('fs');

const TARGET_CITIES = [
  { code: 'kn', name: 'kanpur', label: 'Kanpur' },
  { code: 'mum', name: 'mumbai', label: 'Mumbai' },
  { code: 'del', name: 'delhi', label: 'Delhi NCR' },
  { code: 'blr', name: 'bangalore', label: 'Bangalore' },
  { code: 'hyd', name: 'hyderabad', label: 'Hyderabad' },
  { code: 'pune', name: 'pune', label: 'Pune' },
  { code: 'lko', name: 'lucknow', label: 'Lucknow' }
];

const CITY_TO_CODE = {
  'kanpur': 'kn',
  'mumbai': 'mum',
  'delhi ncr': 'del',
  'delhi': 'del',
  'bangalore': 'blr',
  'hyderabad': 'hyd',
  'pune': 'pune',
  'lucknow': 'lko',
};

function categoryToSlug(category) {
  if (!category || typeof category !== 'string') return '';
  const trimmed = category.trim();
  if (trimmed.toLowerCase() === 'all') return '';
  return trimmed
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function generateSitemapXml(products = [], blogs = []) {
  const baseUrl = 'https://www.nivaranupcyclers.com';
  const currentDate = new Date().toISOString().split('T')[0];
  const urlMap = new Map(); // key: loc, value: { loc, lastmod, changefreq, priority }

  function addUrl(loc, priority = '0.8', changefreq = 'weekly', lastmod = currentDate) {
    const cleanLoc = loc.replace(/\/+$/, '').replace(/https?:\/\/(www\.)?nivaranupcyclers\.com/, baseUrl);
    const finalLoc = cleanLoc === baseUrl ? `${baseUrl}/` : cleanLoc;
    if (!urlMap.has(finalLoc)) {
      urlMap.set(finalLoc, { loc: finalLoc, priority, changefreq, lastmod });
    }
  }

  // 1. Static Core Pages
  addUrl(`${baseUrl}/`, '1.0', 'daily');
  addUrl(`${baseUrl}/products`, '0.9', 'daily');
  addUrl(`${baseUrl}/cart`, '0.7', 'weekly');
  addUrl(`${baseUrl}/privacy`, '0.5', 'monthly');
  addUrl(`${baseUrl}/terms`, '0.5', 'monthly');
  addUrl(`${baseUrl}/shipping`, '0.5', 'monthly');

  // 1.5 Category Pages
  if (Array.isArray(products)) {
    const seenCatSlugs = new Set();
    products.forEach(p => {
      const catSlug = categoryToSlug(p.category);
      if (catSlug && !seenCatSlugs.has(catSlug)) {
        seenCatSlugs.add(catSlug);
        addUrl(`${baseUrl}/products/${catSlug}`, '0.8', 'weekly', currentDate);
      }
    });
  }

  // 2. Products
  products.forEach(p => {
    const lastmod = p.updated_at ? new Date(p.updated_at).toISOString().split('T')[0] : currentDate;

    // Canonical Product URL
    addUrl(`${baseUrl}/product/${p.id}`, '0.8', 'weekly', lastmod);

    // City Slugs & Variations
    let citySlugsMap = {};
    if (typeof p.city_slugs === 'string') {
      try { citySlugsMap = JSON.parse(p.city_slugs || '{}'); } catch {}
    } else if (typeof p.city_slugs === 'object' && p.city_slugs !== null) {
      citySlugsMap = { ...p.city_slugs };
    }

    const rawTitle = typeof p.title === 'string' ? p.title : '';
    const rawCustomSlug = typeof p.custom_slug === 'string' ? p.custom_slug.trim() : '';
    const cleanTitleSlug = rawTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || `item-${p.id}`;

    TARGET_CITIES.forEach(city => {
      const code = city.code;
      const cityName = city.name;
      const cityLabel = city.label;

      // Check if custom city slug is defined in city_slugs
      const matchedKey = Object.keys(citySlugsMap).find(k =>
        k.toLowerCase() === cityLabel.toLowerCase() ||
        k.toLowerCase() === cityName.toLowerCase() ||
        (cityName === 'delhi' && k.toLowerCase() === 'delhi ncr')
      );

      if (matchedKey && citySlugsMap[matchedKey]?.trim()) {
        const cleanSlug = citySlugsMap[matchedKey].trim().replace(/^\/+/, '');
        addUrl(`${baseUrl}/${code}/${cleanSlug}`, '0.9', 'weekly', lastmod);
      } else if (rawCustomSlug) {
        addUrl(`${baseUrl}/${code}/${rawCustomSlug}-in-${cityName}`, '0.8', 'weekly', lastmod);
      } else {
        // Fallback standard clean city route
        addUrl(`${baseUrl}/${code}/${cleanTitleSlug}-in-${cityName}`, '0.8', 'weekly', lastmod);
      }
    });
  });

  // 4. Blogs
  blogs.forEach(b => {
    if (b.blog_handle && b.article_handle) {
      const lastmod = b.updated_at ? new Date(b.updated_at).toISOString().split('T')[0] : currentDate;
      addUrl(`${baseUrl}/blogs/${b.blog_handle}/${b.article_handle}`, '0.7', 'weekly', lastmod);
    }
  });

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const item of urlMap.values()) {
    xml += `  <url>\n    <loc>${item.loc}</loc>\n    <lastmod>${item.lastmod}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>\n`;
  }
  xml += `</urlset>\n`;

  return { xml, count: urlMap.size };
}

const products = JSON.parse(fs.readFileSync('scratch_products.json', 'utf8') || '[]');
const blogs = JSON.parse(fs.readFileSync('scratch_blogs.json', 'utf8') || '[]');

const { xml, count } = generateSitemapXml(products, blogs);
fs.writeFileSync('public/sitemap.xml', xml, 'utf8');
console.log(`Generated public/sitemap.xml with ${count} URLs successfully.`);
