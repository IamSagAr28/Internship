const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://lovable.dev/preview/UW1Zor8ePOCWTRcWUB4bT7B6lEYbfRxs', { waitUntil: 'networkidle' });
  // Wait a bit just in case
  await page.waitForTimeout(3000);
  
  const html = await page.evaluate(() => {
    // Also grab the logo area if it's different
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    return {
      header: header ? header.outerHTML : '',
      footer: footer ? footer.outerHTML : ''
    };
  });
  
  fs.writeFileSync('output.json', JSON.stringify(html, null, 2));
  await browser.close();
})();
