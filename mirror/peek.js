/**
 * peek.js — screenshot the runtime page with the boot mask removed, so we can
 * see whether the app itself is done rendering.
 *
 *   node peek.js /bd/bn 1915 1664 shots/rt-nomask.png
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9336);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1915);
const height = Number(process.argv[4] || 1664);
const out = path.resolve(process.argv[5] || path.join(__dirname, 'shots', 'peek.png'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function getJson(p) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (res) => {
      let b = '';
      res.on('data', (c) => (b += c));
      res.on('end', () => { try { resolve(JSON.parse(b)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-peek-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let version = null;
  for (let i = 0; i < 120; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  const pending = new Map();
  let uid = 0;
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
    }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++uid;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
  });
  await new Promise((r) => ws.addEventListener('open', r));
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  await s('Page.enable');
  await s('Runtime.enable');
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url: BASE + route });
  await sleep(Number(process.env.WAIT || 7000));

  const before = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const vw = innerWidth, vh = innerHeight;
      const overlays = [];
      for (const el of document.querySelectorAll('*')) {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
        const b = el.getBoundingClientRect();
        if (b.width < vw * 0.4 || b.height < vh * 0.3) continue;
        overlays.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60),
          pos: cs.position, z: cs.zIndex, bg: cs.backgroundColor, op: cs.opacity,
          r: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)],
          path: (function (e) { const p = []; while (e && p.length < 4) { p.unshift(e.tagName.toLowerCase() + '.' + (e.className || '').toString().split(' ')[0]); e = e.parentElement; } return p.join(' > '); })(el) });
      }
      const links = Array.from(document.querySelectorAll('link[rel=stylesheet]')).map(l => l.getAttribute('href'));
      const perf = performance.getEntriesByType('resource').filter(e => /styles-|theme/.test(e.name)).map(e => ({ n: e.name, d: Math.round(e.duration), size: e.transferSize, code: e.responseStatus || null }));
      return { overlays: overlays.slice(0, 12), links, perf };
    })()`
  });
  console.log('before:', JSON.stringify(before.result.value, null, 1));

  await s('Runtime.evaluate', {
    expression: `(() => {
      document.querySelectorAll('.loading-mask, mcd-loader-box, .loader-box').forEach(e => e.remove());
      document.documentElement.setAttribute('data-peek', '1');
      return true;
    })()`
  });
  await sleep(400);

  const shot = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, clip: { x: 0, y: 0, width, height, scale: 1 } });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log('wrote', out);

  await send('Target.closeTarget', { targetId });
  ws.close();
  chrome.kill();
  await sleep(200);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('peek failed:', e.message); process.exit(1); });
