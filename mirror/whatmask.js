/** whatmask.js — identify the element painting the gray boot overlay. */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9342);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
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
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-wm-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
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
  await s('Emulation.setDeviceMetricsOverride', { width: 1915, height: 1080, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url: BASE + route });
  await sleep(Number(process.env.WAIT || 9000));
  const r = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const desc = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el), b = el.getBoundingClientRect();
        return { tag: el.tagName, id: el.id, cls: (el.className||'').toString().slice(0,80),
          bg: cs.backgroundColor, bgImg: cs.backgroundImage.slice(0,120), display: cs.display, vis: cs.visibility,
          op: cs.opacity, pos: cs.position, z: cs.zIndex,
          rect: [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)] };
      };
      const stack = [];
      let el = document.elementFromPoint(957, 540);
      while (el) { stack.push(desc(el)); el = el.parentElement; }
      const big = [];
      for (const e of document.querySelectorAll('body *')) {
        const b = e.getBoundingClientRect();
        if (b.width < innerWidth * 0.8 || b.height < innerHeight * 0.8) continue;
        const cs = getComputedStyle(e);
        if (cs.visibility === 'hidden' || cs.opacity === '0' || cs.display === 'none') continue;
        big.push(desc(e));
      }
      const header = document.querySelector('mcd-root header, mcd-root .header, mcd-root mcd-header');
      return { stack, big: big.slice(0, 10), header: desc(header), bodyBg: getComputedStyle(document.body).backgroundColor,
        htmlBg: getComputedStyle(document.documentElement).backgroundColor,
        bodyClass: document.body.className, htmlClass: document.documentElement.className };
    })()`
  });
  console.log(JSON.stringify(r.result.value, null, 1));
  await send('Target.closeTarget', { targetId }); ws.close(); chrome.kill();
  await sleep(200); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('whatmask failed:', e.message); process.exit(1); });
