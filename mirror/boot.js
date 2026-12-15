/**
 * boot.js — inspect the booted app's loader state directly, using Angular's
 * dev-mode global (`window.ng`) when available plus raw DOM facts.
 *
 *   node boot.js /bd/bn
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9341);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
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

const INJECT = `
window.__nav = [];
(function () {
  var wrap = function (name) {
    var orig = history[name];
    history[name] = function () {
      window.__nav.push({ t: Math.round(performance.now()), fn: name, url: arguments[2] });
      return orig.apply(this, arguments);
    };
  };
  wrap('pushState'); wrap('replaceState');
  addEventListener('popstate', function () { window.__nav.push({ t: Math.round(performance.now()), fn: 'popstate', url: location.href }); });
})();
`;

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-boot-'));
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
  await s('Page.addScriptToEvaluateOnNewDocument', { source: INJECT });
  await s('Emulation.setDeviceMetricsOverride', { width: 1915, height: 1080, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url: BASE + route });
  await sleep(Number(process.env.WAIT || 9000));

  const r = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const box = document.querySelector('mcd-loader-box');
      const info = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el), b = el.getBoundingClientRect();
        return { tag: el.tagName, cls: (el.className||'').toString(), display: cs.display, vis: cs.visibility,
          op: cs.opacity, pos: cs.position, z: cs.zIndex, rect: [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)],
          html: el.innerHTML.slice(0, 400) };
      };
      let ngComp = null, ngKeys = null, loaderState = null;
      try {
        if (window.ng && box) {
          const c = window.ng.getComponent(box);
          ngComp = c ? c.constructor.name : 'none';
          ngKeys = c ? Object.keys(c) : null;
          if (c) {
            for (const k of Object.keys(c)) {
              const v = c[k];
              if (v && typeof v === 'object' && 'getValue' in v && typeof v.getValue === 'function') {
                try { loaderState = loaderState || {}; loaderState[k] = JSON.stringify(v.getValue()); } catch (e) {}
              }
            }
          }
        }
      } catch (e) { ngComp = 'err:' + e.message; }
      return {
        box: info(box),
        boxChildren: box ? Array.from(box.children).map(info) : [],
        maskEls: Array.from(document.querySelectorAll('.loading-mask, .loader-box')).map(info),
        nav: window.__nav || [],
        ngComp, ngKeys, loaderState,
        docH: document.documentElement.scrollHeight,
        mainLen: (document.querySelector('mcd-root') || {}).innerHTML ? document.querySelector('mcd-root').innerHTML.length : 0,
        apiMisses: performance.getEntriesByType('resource').filter(e => e.name.includes('/api/')).map(e => e.name + ' ' + (e.responseStatus||''))
      };
    })()`
  });
  console.log(JSON.stringify(r.result.value, null, 1));

  await send('Target.closeTarget', { targetId });
  ws.close();
  chrome.kill();
  await sleep(200);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('boot failed:', e.message); process.exit(1); });
