const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://lovable.dev/preview/UW1Zor8ePOCWTRcWUB4bT7B6lEYbfRxs', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  const html = await page.evaluate(() => {
    return document.body.innerHTML;
  });
  
  fs.writeFileSync('full_page.html', html);
  await browser.close();
})();
