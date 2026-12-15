/**
 * mobile.js — boot the demo as a real mobile device (UA + touch + DPR) and
 * screenshot it. Verifies the app's own mobile theme path.
 *
 *   node mobile.js /bd/bn shots/mobile.png [waitMs]
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9347);
const BASE = process.env.BASE || 'http://localhost:4300';
const route = process.argv[2] || '/bd/bn';
const out = path.resolve(process.argv[3] || path.join(__dirname, 'shots', 'mobile.png'));
const waitMs = Number(process.argv[4] || process.env.WAIT || 9000);
const width = Number(process.env.MW || 390);
const height = Number(process.env.MH || 844);
const dpr = Number(process.env.MDPR || 3);
const UA =
  'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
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
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-mob-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let version = null;
  for (let i = 0; i < 120; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  const pending = new Map(); const failed = []; let uid = 0;
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); return; }
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) failed.push(m.params.response.status + ' ' + m.params.response.url);
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++uid; pending.set(id, { resolve, reject });
    ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
  });
  await new Promise((r) => ws.addEventListener('open', r));
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  await s('Page.enable'); await s('Runtime.enable'); await s('Network.enable');
  await s('Emulation.setUserAgentOverride', { userAgent: UA, platform: 'Linux armv8l' });
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: true, screenWidth: width, screenHeight: height });
  await s('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await s('Page.navigate', { url: BASE + route });
  await sleep(waitMs);

  const state = await s('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const cs = getComputedStyle(document.documentElement);
      const sheets = Array.from(document.styleSheets).map(s => s.href).filter(Boolean);
      return { href: location.href, rootStyle: document.documentElement.getAttribute('style'),
        isDesktopVar: cs.getPropertyValue('--is-desktop').trim(),
        rootFont: cs.fontSize, docH: document.documentElement.scrollHeight,
        imgs: document.images.length, broken: Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).length,
        sheets, text: (document.body.innerText||'').slice(0, 140),
        hasRail: !!document.querySelector('.layout-desktop__side, mcd-left-nav, .left-nav') };
    })()`
  });
  console.log(JSON.stringify(state.result.value, null, 1));
  console.log('--- failed requests (' + failed.length + ') ---');
  console.log([...new Set(failed)].slice(0, 25).join('\n'));
  fs.writeFileSync(path.join(__dirname, 'mobile-fails.json'), JSON.stringify([...new Set(failed)], null, 2));

  const shot = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false,
    clip: { x: 0, y: 0, width, height, scale: 1 } });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log('wrote', out, fs.statSync(out).size + 'B');

  await send('Target.closeTarget', { targetId }); ws.close(); chrome.kill();
  await sleep(200); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('mobile failed:', e.message); process.exit(1); });
