try {
  require('puppeteer');
  console.log('puppeteer exists');
} catch (e) {
  console.log('no puppeteer:', e.message);
}
