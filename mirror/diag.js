/**
 * diag.js — boot the demo page headless and report what actually happens:
 * console messages, page errors, failed requests, and the app's own state.
 *
 *   node diag.js /bd/bn 1915 1080
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9335);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1915);
const height = Number(process.argv[4] || 1080);
const WAIT = Number(process.env.WAIT || 9000);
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
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-diag-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let version = null;
  for (let i = 0; i < 120; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  const pending = new Map();
  const logs = [];
  const failed = [];
  let uid = 0;
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      return;
    }
    if (m.method === 'Runtime.consoleAPICalled') {
      logs.push('[' + m.params.type + '] ' + m.params.args.map((a) => a.value !== undefined ? String(a.value) : (a.description || a.type)).join(' ').slice(0, 400));
    } else if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      logs.push('[exception] ' + (d.exception && (d.exception.description || d.exception.value) || d.text) + ' @' + (d.url || '') + ':' + (d.lineNumber || 0));
    } else if (m.method === 'Log.entryAdded') {
      const e = m.params.entry;
      logs.push('[log:' + e.level + '] ' + e.text.slice(0, 300) + (e.url ? ' <- ' + e.url : ''));
    } else if (m.method === 'Network.responseReceived') {
      const r = m.params.response;
      if (r.status >= 400) failed.push(r.status + ' ' + r.url);
    } else if (m.method === 'Network.loadingFailed') {
      failed.push('FAILED ' + m.params.errorText + ' ' + (m.params.requestId || ''));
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
  await s('Log.enable');
  await s('Network.enable');
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url: BASE + route });
  await sleep(WAIT);

  const state = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `({
      title: document.title,
      href: location.href,
      hasRoot: !!document.querySelector('mcd-root'),
      rootClass: (document.querySelector('mcd-root')||{}).className || null,
      ngVersion: (document.querySelector('[ng-version]')||{}).getAttribute ? document.querySelector('[ng-version]').getAttribute('ng-version') : null,
      loader: !!document.querySelector('mcd-loader-box'),
      appHtmlLen: (document.querySelector('mcd-root')||{outerHTML:''}).outerHTML.length,
      imgs: document.images.length,
      brokenImgs: Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).length,
      stylesheets: Array.from(document.styleSheets).length,
      rootStyle: document.documentElement.getAttribute('style'),
      bodyText: (document.body.innerText||'').slice(0,160)
    })`
  });

  console.log('--- state ---');
  console.log(JSON.stringify(state.result.value, null, 1));
  console.log('--- failed requests (' + failed.length + ') ---');
  console.log([...new Set(failed)].slice(0, 40).join('\n'));
  fs.writeFileSync(path.join(__dirname, 'diag-misses.json'), JSON.stringify([...new Set(failed)], null, 2));
  console.log('--- console (' + logs.length + ') ---');
  console.log(logs.slice(0, 60).join('\n'));

  await send('Target.closeTarget', { targetId });
  ws.close();
  chrome.kill();
  await sleep(200);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('diag failed:', e.message); process.exit(1); });
