const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const os = require('os');
const fs = require('fs');

const tempProfile = path.join(os.tmpdir(), 'chrome_cdp_' + Date.now());
fs.mkdirSync(tempProfile, { recursive: true });

const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
console.log('Starting Chrome headless with CDP on port 9222...');

const chrome = spawn(chromeExe, [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  `--user-data-dir=${tempProfile}`,
  'https://nivaranupcyclers.com/products'
], { stdio: 'ignore' });

setTimeout(() => {
  http.get('http://127.0.0.1:9222/json/list', (res) => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      console.log('CDP targets:');
      try {
        const list = JSON.parse(d);
        console.log(list.map(t => ({ title: t.title, url: t.url, wsUrl: t.webSocketDebuggerUrl })));
      } catch (err) {
        console.error('Failed to parse CDP JSON:', d);
      }
      chrome.kill();
      process.exit(0);
    });
  }).on('error', (err) => {
    console.error('Failed to connect to CDP:', err.message);
    chrome.kill();
    process.exit(1);
  });
}, 3000);
