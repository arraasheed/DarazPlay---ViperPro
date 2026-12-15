/**
 * shotwait.js — screenshot after the app has actually settled.
 *
 *   node shotwait.js /bd/bn 1915 1664 shots/settled.png [waitMs]
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9343);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1915);
const height = Number(process.argv[4] || 1664);
const out = path.resolve(process.argv[5] || path.join(__dirname, 'shots', 'settled.png'));
const waitMs = Number(process.argv[6] || process.env.WAIT || 8000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function getJson(p) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (res) => {
      let b = ''; res.on('data', (c) => (b += c));
      res.on('end', () => { try { resolve(JSON.parse(b)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-sw-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1', 'about:blank'], { stdio: 'ignore', windowsHide: true });
  let version = null;
  for (let i = 0; i < 120; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  const pending = new Map(); let uid = 0;
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++uid; pending.set(id, { resolve, reject });
    ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
  });
  await new Promise((r) => ws.addEventListener('open', r));
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  await s('Page.enable'); await s('Runtime.enable');
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false, screenWidth: width, screenHeight: height });
  await s('Page.navigate', { url: BASE + route });
  await sleep(waitMs);

  const state = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const vis = (sel) => { const e = document.querySelector(sel); if (!e) return null;
        const cs = getComputedStyle(e), b = e.getBoundingClientRect();
        return { d: cs.display, v: cs.visibility, o: cs.opacity, z: cs.zIndex,
                 r: [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)] }; };
      return { mask: vis('.loading-mask'), box: vis('mcd-loader-box'), loaderBox: vis('.loader-box'),
        docH: document.documentElement.scrollHeight, imgs: document.images.length,
        broken: Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).length,
        text: (document.body.innerText||'').slice(0,120) };
    })()`
  });
  console.log(JSON.stringify(state.result.value));

  const shot = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false,
    clip: { x: 0, y: 0, width, height, scale: 1 } });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log('wrote', out, fs.statSync(out).size + 'B');

  await send('Target.closeTarget', { targetId }); ws.close(); chrome.kill();
  await sleep(200); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('shotwait failed:', e.message); process.exit(1); });
