/**
 * trace_links.js — record every stylesheet the app injects and whether it
 * loaded, plus the DOM life of mcd-loader-box. Answers "why is the boot mask
 * still up".
 *
 *   node trace_links.js /bd/bn
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9337);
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
(function () {
  window.__trace = { start: performance.now(), links: [], loader: [], errors: [] };
  function t() { return Math.round(performance.now() - window.__trace.start); }
  document.addEventListener('error', function (e) {
    var el = e.target;
    if (el && (el.tagName === 'LINK' || el.tagName === 'SCRIPT')) {
      window.__trace.errors.push({ at: t(), tag: el.tagName, href: el.getAttribute('href') || el.getAttribute('src') });
    }
  }, true);
  new MutationObserver(function (muts) {
    for (var m of muts) {
      for (var n of m.addedNodes) {
        if (n.nodeType !== 1) continue;
        if (n.tagName === 'LINK' && /styles-/.test(n.getAttribute('href') || '')) {
          var rec = { at: t(), href: n.getAttribute('href'), state: 'added' };
          window.__trace.links.push(rec);
          n.addEventListener('load', function () { rec.state = 'load@' + t(); });
          n.addEventListener('error', function () { rec.state = 'error@' + t(); });
        }
        if (n.tagName === 'MCD-LOADER-BOX') window.__trace.loader.push({ at: t(), ev: 'added' });
      }
      for (var r of m.removedNodes) {
        if (r.nodeType === 1 && r.tagName === 'MCD-LOADER-BOX') window.__trace.loader.push({ at: t(), ev: 'removed' });
        if (r.nodeType === 1 && r.tagName === 'LINK') {
          var h = r.getAttribute('href') || '';
          if (/styles-/.test(h)) window.__trace.links.push({ at: t(), href: h, state: 'removed' });
        }
      }
    }
  }).observe(document, { childList: true, subtree: true });
})();
`;

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-trace-'));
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
  const r = await s('Runtime.evaluate', { expression: 'window.__trace', returnByValue: true });
  console.log(JSON.stringify(r.result.value, null, 1));
  await send('Target.closeTarget', { targetId });
  ws.close();
  chrome.kill();
  await sleep(200);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('trace failed:', e.message); process.exit(1); });
