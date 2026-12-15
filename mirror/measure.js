/**
 * measure.js — dump real geometry + component inventory from the booted app.
 *
 *   node measure.js /bd/bn 1915 1080     > geometry.json
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9348);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1915);
const height = Number(process.argv[4] || 1080);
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
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-meas-'));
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
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url: BASE + route });
  await sleep(Number(process.env.WAIT || 9000));

  const r = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const rect = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; };
      const pick = (sel, n = 1) => Array.from(document.querySelectorAll(sel)).slice(0, n).map((e) => ({
        sel, cls: (e.className||'').toString().slice(0, 70), rect: rect(e),
        font: getComputedStyle(e).fontSize, bg: getComputedStyle(e).backgroundColor,
        text: (e.innerText||'').replace(/\\s+/g,' ').slice(0, 60)
      }));
      const sels = [
        'mcd-header', 'header.header, header', '.layout-desktop__side', '.layout-desktop__content',
        '.layout-desktop__main', 'mcd-carousel, .banner-carousel, .carousel', '.announcement-row',
        '.game-nav, mcd-game-nav', '.hot-game, mcd-hot-game, .game-list', '.game-list__item',
        '.promotion, .promotion-list, mcd-promotion', '.footer, mcd-footer', '.layout-desktop__body'
      ];
      const out = {};
      for (const sel of sels) out[sel] = pick(sel, 2);

      const tags = {};
      for (const el of document.querySelectorAll('*')) {
        const t = el.tagName.toLowerCase();
        if (t.startsWith('mcd-') || t === 'ng-component') tags[t] = (tags[t] || 0) + 1;
      }
      const root = getComputedStyle(document.documentElement);
      return {
        viewport: [innerWidth, innerHeight],
        rootFontSize: root.fontSize,
        isDesktop: root.getPropertyValue('--is-desktop').trim(),
        bodyBg: getComputedStyle(document.body).backgroundColor,
        components: tags,
        boxes: out
      };
    })()`
  });
  console.log(JSON.stringify(r.result.value, null, 1));

  await send('Target.closeTarget', { targetId }); ws.close(); chrome.kill();
  await sleep(200); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('measure failed:', e.message); process.exit(1); });
