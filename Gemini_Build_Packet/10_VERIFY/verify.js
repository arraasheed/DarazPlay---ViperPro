/**
 * verify.js — clone screenshot capture for pixel comparison.
 *
 * Install:  npm i -D playwright jimp
 * Run:      BASE_URL=http://localhost:4200 node 10_VERIFY/verify.js
 *
 * Output:   verify-out/<slug>__<viewport>.png
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = process.env.BASE_URL || 'http://localhost:4200';
const OUT = path.join(__dirname, '..', 'verify-out');
fs.mkdirSync(OUT, { recursive: true });

const DESKTOP_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';
const MOBILE_UA =
  'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36';
const IPAD_UA =
  'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

const screens = [
  { slug: 'home', route: '/' },
  { slug: 'hot-games', route: '/hot-games' },
  { slug: 'slots', route: '/slot' },
  { slug: 'crash', route: '/crash' },
  { slug: 'casino', route: '/casino' },
  { slug: 'sport', route: '/sport' },
  { slug: 'arcade', route: '/arcade' },
  { slug: 'table', route: '/table' },
  { slug: 'lottery', route: '/lottery' },
  { slug: 'fishing', route: '/fishing' },
  { slug: 'promotion', route: '/promotion' },
  { slug: 'vip', route: '/vip' },
  { slug: 'referral', route: '/referral' },
  { slug: 'provider-pg', route: '/slot?vendor=awcv2_pg' },
  { slug: 'not-found', route: '/not-found' }
];

const viewports = [
  {
    id: 'desktop',
    context: { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, userAgent: DESKTOP_UA, locale: 'bn-BD' },
    expandDesktopScroll: true
  },
  {
    id: 'mobile',
    context: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: MOBILE_UA, locale: 'bn-BD' },
    expandDesktopScroll: false
  },
  {
    id: 'ipad',
    context: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: IPAD_UA, locale: 'bn-BD' },
    expandDesktopScroll: false
  }
];

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  // wait for fonts + images
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    const imgs = [...document.images].filter((i) => !i.complete);
    await Promise.all(imgs.map((i) => new Promise((r) => { i.onload = i.onerror = r; })));
  }).catch(() => {});
  await page.waitForTimeout(800);
}

(async () => {
  const browser = await chromium.launch();
  const results = [];

  for (const vp of viewports) {
    const ctx = await browser.newContext(vp.context);
    const page = await ctx.newPage();

    for (const s of screens) {
      const url = BASE + s.route;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await settle(page);

      if (vp.expandDesktopScroll) {
        // The real desktop app scrolls inside .layout-desktop__body.
        await page.addStyleTag({
          content:
            'html,body{overflow:visible!important;height:auto!important}' +
            '.layout-desktop__body{height:auto!important;max-height:none!important;overflow:visible!important}'
        });
        await page.waitForTimeout(400);
      }

      const file = path.join(OUT, `${s.slug}__${vp.id}.png`);
      await page.screenshot({ path: file, fullPage: true });
      results.push({ slug: s.slug, viewport: vp.id, file, url });
      console.log('captured', path.basename(file));
    }

    await ctx.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'captured.json'), JSON.stringify(results, null, 2));
  console.log('\nDone. Screenshots in', OUT);
})();
