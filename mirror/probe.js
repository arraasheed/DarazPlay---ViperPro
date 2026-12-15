/**
 * probe.js — load a demo page headless at a given size and dump a layout
 * fingerprint + the CSS rules that actually apply to chosen elements.
 *
 *   node probe.js /bd/bn 1920 1080
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9334);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1920);
const height = Number(process.argv[4] || 1080);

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
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-probe-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1', 'about:blank'], { stdio: 'ignore', windowsHide: true });

  let version = null;
  for (let i = 0; i < 100; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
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
  await sleep(2500);

  const expr = `(() => {
    const out = { viewport: [innerWidth, innerHeight], rootFont: getComputedStyle(document.documentElement).fontSize,
      mq1200: matchMedia('(width>=1200px)').matches, mqMin1200: matchMedia('(min-width:1200px)').matches,
      ready: document.documentElement.getAttribute('data-demo-ready') };
    const sels = ['.layout-desktop__content', '.layout-desktop__body', 'mcd-promotion-header-desktop',
      '.carousel', '.carousel__image', '.announcement-row', '.nav.nav-category', '.nav .btn', '.nav .btn .icon',
      '.nav .btn p', '.nav-wrap', '.nav-content-wrap', '.nav-content-inner', '.layout-brand', '.layout-brand .card1',
      '.card1 img', '.game-nav-section-title', '.scroll-banner', '.recommend-bg', '.recommend-main'];
    out.rects = sels.map(sel => {
      const el = document.querySelector(sel);
      if (!el) return { sel, missing: true };
      const b = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return { sel, r: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)],
        w: cs.width, h: cs.height, fs: cs.fontSize, display: cs.display, overflow: cs.overflowX, flex: cs.flex };
    });
    /* which rules mention .nav .btn and are currently active */
    const hits = [];
    function walk(list, media) {
      for (const r of list) {
        if (r.media) {
          const items = r.media.mediaText;
          let active = true;
          try { active = matchMedia(items).matches; } catch (e) {}
          walk(r.cssRules || [], (media ? media + ' && ' : '') + items + (active ? '' : ' [inactive]'));
        } else if (r.selectorText) {
          if (/\\.nav[\\s.]|nav-category|nav-auto/.test(r.selectorText) && /width|flex|overflow|font-size|padding/.test(r.style.cssText)) {
            hits.push({ media: media || '', sel: r.selectorText.slice(0, 160), css: r.style.cssText.slice(0, 200) });
          }
        }
      }
    }
    for (const sh of document.styleSheets) {
      try { walk(sh.cssRules, ''); } catch (e) {}
    }
    out.navRules = hits.slice(0, 25);
    out.sheetCount = document.styleSheets.length;
    out.ruleCount = (function(){ let n=0; for(const sh of document.styleSheets){ try{ n += sh.cssRules.length }catch(e){} } return n })();
    return out;
  })()`;

  const res = await s('Runtime.evaluate', { expression: expr, returnByValue: true });
  console.log(JSON.stringify(res.result.value, null, 1));

  await send('Target.closeTarget', { targetId });
  ws.close();
  chrome.kill();
  await sleep(200);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('probe failed:', e.message); process.exit(1); });
