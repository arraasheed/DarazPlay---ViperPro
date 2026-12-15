/**
 * measure2.js — authoritative geometry + typography inventory of the booted app.
 *
 *   node measure2.js /bd/bn 1915 1080  > ../Gemini_Build_Packet/_audit/geometry.json
 *
 * Read-only. Prints JSON to stdout.
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const CHROME = process.env.CHROME || 'C:\\Users\\arraa\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9351);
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

const EXPR = `(() => {
  const info = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el), b = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      cls: String(el.className || '').split(/\\s+/).filter(c => c && !c.startsWith('ng-')).join(' '),
      rect: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)],
      margin: cs.margin, padding: cs.padding, gap: cs.gap,
      display: cs.display, position: cs.position,
      bg: cs.backgroundColor, color: cs.color,
      font: cs.fontFamily.split(',')[0], fontSize: cs.fontSize, weight: cs.fontWeight,
      lineHeight: cs.lineHeight, letterSpacing: cs.letterSpacing,
      radius: cs.borderRadius, border: cs.borderTopWidth + ' ' + cs.borderTopColor
    };
  };
  const pick = (sel) => {
    const els = Array.from(document.querySelectorAll(sel));
    return els.length ? els.slice(0, 3).map(info) : null;
  };

  const sels = {
    layout: 'mcd-layout-desktop',
    leftMenu: 'mcd-left-menu',
    leftGameLayout: 'mcd-left-game-layout',
    headerInner: '.promotion-header-desktop__main, .layout-desktop__header-inner',
    logo: 'mcd-logo',
    carousel: 'mcd-carousel',
    announcement: '.announcement-row',
    gameNav: 'mcd-game-nav-icon-inner',
    sectionTitle: 'mcd-section-title',
    gameList: '.game-list',
    gameItem: '.game-list__item',
    scrollBanner: 'mcd-scroll-banner',
    featureGames: 'mcd-feature-games',
    footer: 'mcd-footer',
    copyright: 'mcd-copyright',
    floatBanner: 'mcd-float-banner',
    pwaDownload: 'mcd-pwa-download',
    body: '.layout-desktop__body',
    content: '.layout-desktop__content'
  };
  const boxes = {};
  for (const [k, sel] of Object.entries(sels)) boxes[k] = pick(sel);

  /* text scale actually used on screen */
  const sizes = {};
  for (const el of document.querySelectorAll('mcd-root *')) {
    const t = (el.childNodes.length === 1 && el.firstChild.nodeType === 3) ? el.textContent.trim() : '';
    if (!t) continue;
    const cs = getComputedStyle(el);
    const key = cs.fontSize + '/' + cs.fontWeight + '/' + cs.lineHeight;
    sizes[key] = (sizes[key] || 0) + 1;
  }
  const top = Object.entries(sizes).sort((a, b) => b[1] - a[1]).slice(0, 18);

  const root = getComputedStyle(document.documentElement);
  const pal = {};
  for (const v of ['--primary-500','--primary-700','--secondary-500','--background-300','--background-400','--surface-default','--black-100','--white-100','--font-family','--font-size-default','--spacing-base','--radius-sm']) {
    pal[v] = root.getPropertyValue(v).trim();
  }

  return {
    viewport: [innerWidth, innerHeight],
    rootFontSize: root.fontSize,
    isDesktop: root.getPropertyValue('--is-desktop').trim(),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    tokens: pal,
    textScale: top,
    boxes
  };
})()`;

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-m2-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let version = null;
  for (let i = 0; i < 120; i++) { try { version = await getJson('/json/version'); break; } catch { await sleep(120); } }
  if (!version) throw new Error('chrome did not expose CDP on port ' + PORT);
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
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url: BASE + route });
  await sleep(Number(process.env.WAIT || 9000));

  const r = await s('Runtime.evaluate', { returnByValue: true, expression: EXPR });
  console.log(JSON.stringify(r.result.value, null, 1));

  await send('Target.closeTarget', { targetId }); ws.close(); chrome.kill();
  await sleep(200); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
})().catch((e) => { console.error('measure2 failed:', e.message); process.exit(1); });
