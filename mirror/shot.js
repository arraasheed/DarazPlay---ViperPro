/**
 * shot.js — headless full-page screenshots of the local demo, no npm deps.
 * Drives Chrome over CDP using Node's built-in WebSocket.
 *
 *   node shot.js bd_bn 1440 900 shots/home-1440.png
 *   node shot.js bd_bn 563  885 shots/home-563.png
 *
 * Serves nothing itself: start serve.js first (port 4300).
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9333);
const BASE = process.env.BASE || 'http://localhost:4300';

const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1440);
const height = Number(process.argv[4] || 900);
const out = path.resolve(process.argv[5] || path.join(__dirname, 'shots', 'shot.png'));
const fullPage = process.env.VIEWPORT_ONLY !== '1';

const urlPath = route.startsWith('/') ? route : '/' + route;

function getJson(p) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (res) => {
      let b = '';
      res.on('data', (c) => (b += c));
      res.on('end', () => {
        try { resolve(JSON.parse(b)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-shot-'));
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + profile,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--disable-extensions',
    '--disable-background-networking',
    '--disable-sync',
    'about:blank'
  ], { stdio: 'ignore', windowsHide: true });

  let version = null;
  for (let i = 0; i < 100; i++) {
    try { version = await getJson('/json/version'); break; } catch { await sleep(120); }
  }
  if (!version) throw new Error('chrome did not expose CDP on ' + PORT);

  const ws = new WebSocket(version.webSocketDebuggerUrl);
  const pending = new Map();
  let uid = 0;
  const events = [];
  const listeners = new Set();

  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.method + ': ' + msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      events.push(msg);
      for (const l of listeners) l(msg);
    }
  });

  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++uid;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
    });

  await new Promise((r, j) => {
    ws.addEventListener('open', r);
    ws.addEventListener('error', j);
  });

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);

  await s('Page.enable');
  await s('Runtime.enable');
  await s('Emulation.setDeviceMetricsOverride', {
    width, height, deviceScaleFactor: 1, mobile: false, screenWidth: width, screenHeight: height
  });

  const loaded = new Promise((resolve) => {
    const l = (msg) => {
      if (msg.sessionId === sessionId && msg.method === 'Page.loadEventFired') {
        listeners.delete(l);
        resolve();
      }
    };
    listeners.add(l);
  });
  await s('Page.navigate', { url: BASE + urlPath });
  await Promise.race([loaded, sleep(15000)]);

  /* wait for fonts + every image to finish (or 6s) */
  await s('Runtime.evaluate', {
    awaitPromise: true,
    expression: `(async () => {
      try { await document.fonts.ready; } catch (e) {}
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => {
        i.addEventListener('load', r, { once: true });
        i.addEventListener('error', r, { once: true });
        setTimeout(r, 5000);
      })));
      await new Promise(r => setTimeout(r, 500));
      return true;
    })()`
  });

  let clipW = width, clipH = height, dpr = 1;
  if (fullPage) {
    const m = await s('Page.getLayoutMetrics');
    const cs = m.cssContentSize || m.contentSize;
    clipW = Math.ceil(cs.width);
    clipH = Math.ceil(cs.height);
  }

  const shot = await s('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: fullPage,
    clip: { x: 0, y: 0, width: clipW, height: clipH, scale: 1 }
  });

  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));

  const info = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `({ title: document.title, w: innerWidth, h: innerHeight, docH: document.documentElement.scrollHeight, broken: Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).length, imgs: document.images.length })`
  });

  console.log(JSON.stringify({
    route: urlPath, file: out, px: clipW + 'x' + clipH,
    bytes: fs.statSync(out).size, page: info.result.value
  }));

  await send('Target.closeTarget', { targetId });
  ws.close();
  chrome.kill();
  await sleep(300);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}

main().catch((e) => {
  console.error('shot failed:', e.message);
  process.exit(1);
});
