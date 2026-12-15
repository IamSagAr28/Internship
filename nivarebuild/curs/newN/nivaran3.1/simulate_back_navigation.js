const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const os = require('os');
const fs = require('fs');

async function waitForHttp(url, timeout = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const data = await new Promise((resolve, reject) => {
        const req = http.get(url, res => {
          let d = '';
          res.on('data', c => d += c);
          res.on('end', () => resolve(d));
        });
        req.on('error', reject);
        req.setTimeout(1000, () => req.destroy());
      });
      return JSON.parse(data);
    } catch {
      await new Promise(r => setTimeout(r, 300));
    }
  }
  throw new Error('Timeout waiting for ' + url);
}

async function main() {
  const tempProfile = path.join(os.tmpdir(), 'chrome_cdp_' + Date.now());
  fs.mkdirSync(tempProfile, { recursive: true });

  const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chrome = spawn(chromeExe, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-debugging-port=9225',
    `--user-data-dir=${tempProfile}`,
    'about:blank'
  ]);

  try {
    const targets = await waitForHttp('http://127.0.0.1:9225/json/list');
    const page = targets.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    let id = 1;
    const callbacks = new Map();
    function send(method, params = {}) {
      return new Promise(resolve => {
        const msgId = id++;
        callbacks.set(msgId, resolve);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    let caughtExceptions = [];
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && callbacks.has(data.id)) {
        callbacks.get(data.id)(data.result);
        callbacks.delete(data.id);
      }
      if (data.method === 'Runtime.consoleAPICalled') {
        const type = data.params.type;
        const text = data.params.args.map(a => a.value || a.description || JSON.stringify(a)).join(' ');
        console.log(`[CONSOLE ${type}]:`, text);
      }
      if (data.method === 'Runtime.exceptionThrown') {
        console.error('[UNCAUGHT EXCEPTION]:', JSON.stringify(data.params.exceptionDetails, null, 2));
        caughtExceptions.push(data.params.exceptionDetails);
      }
    };

    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to https://nivaranupcyclers.com/products...');
    await send('Page.navigate', { url: 'https://nivaranupcyclers.com/products' });

    // Wait until product-card elements exist
    let count = 0;
    for (let i = 0; i < 40; i++) {
      await new Promise(r => setTimeout(r, 500));
      const res = await send('Runtime.evaluate', {
        expression: 'document.querySelectorAll(".product-card").length'
      });
      count = res.result.value || 0;
      if (count > 0) break;
    }
    console.log(`Found ${count} products on shop page!`);

    console.log('Clicking on the first product card...');
    await send('Runtime.evaluate', {
      expression: `
        (() => {
          const card = document.querySelector('.product-card .product-media');
          if (card) card.click();
        })()
      `
    });

    await new Promise(r => setTimeout(r, 3000));
    const clickUrlAfter = await send('Runtime.evaluate', { expression: 'window.location.href' });
    console.log('URL on product page:', clickUrlAfter.result.value);

    console.log('Calling window.history.back()...');
    await send('Runtime.evaluate', { expression: 'window.history.back()' });

    await new Promise(r => setTimeout(r, 3000));
    const urlAfterBack = await send('Runtime.evaluate', { expression: 'window.location.href' });
    console.log('URL after back:', urlAfterBack.result.value);

    const check = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const h1 = document.querySelector('h1')?.textContent;
          const h2 = document.querySelector('h2')?.textContent;
          const cards = document.querySelectorAll('.product-card').length;
          return {
            h1,
            h2,
            cards,
            hasSomethingWentWrong: document.body.innerText.includes('Something went wrong'),
            bodySnippet: document.body.innerText.slice(0, 300)
          };
        })()
      `,
      returnByValue: true
    });
    console.log('VERIFICATION RESULT AFTER BACK:', JSON.stringify(check.result.value, null, 2));
    console.log('Total uncaught exceptions during transition:', caughtExceptions.length);

    ws.close();
  } finally {
    chrome.kill();
  }
}

main().catch(console.error);
