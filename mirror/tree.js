/**
 * tree.js — print the live hydrated DOM skeleton (tag + stable classes).
 *
 *   node tree.js /bd/bn 1915 1080 [maxDepth] > tree.txt
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9352);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const width = Number(process.argv[3] || 1915);
const height = Number(process.argv[4] || 1080);
const maxDepth = Number(process.argv[5] || 5);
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
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-tree-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let version = null;
  for (let i = 0; i < 120; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
  if (!version) throw new Error('no CDP on ' + PORT);
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  const pending = new Map(); let uid = 0;
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id); pending.delete(m.id);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
    }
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
  if (process.env.MOBILE === '1') {
    const UA = 'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
    await s('Emulation.setUserAgentOverride', { userAgent: UA, platform: 'Linux armv8l' });
    await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 3, mobile: true, screenWidth: width, screenHeight: height });
    await s('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  } else {
    await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  }
  await s('Page.navigate', { url: BASE + route });
  await sleep(Number(process.env.WAIT || 9000));

  const r = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const lines = [];
      const walk = (el, depth) => {
        if (depth > ${maxDepth}) return;
        const cls = Array.from(el.classList).filter(c => !c.startsWith('ng-') && !c.startsWith('_ng')).slice(0, 4).join('.');
        const b = el.getBoundingClientRect();
        const box = Math.round(b.width) + 'x' + Math.round(b.height) + '@' + Math.round(b.x) + ',' + Math.round(b.y);
        const txt = (el.children.length === 0 ? (el.textContent || '').trim().slice(0, 26) : '');
        lines.push('  '.repeat(depth) + el.tagName.toLowerCase() + (cls ? '.' + cls : '') + ' [' + box + ']' + (txt ? ' "' + txt + '"' : ''));
        for (const c of el.children) walk(c, depth + 1);
      };
      walk(document.querySelector('mcd-root'), 0);
      return lines;
    })()`
  });
  console.log(r.result.value.join('\n'));

  await send('Target.closeTarget', { targetId }); ws.close(); chrome.kill();
  await sleep(200); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('tree failed:', e.message); process.exit(1); });
