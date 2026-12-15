/**
 * flows.js — capture the critical user journeys on the CLONE (not the live site).
 *
 * It never submits a real deposit/withdraw: it stops before the final money action.
 *
 * Usage:
 *   BASE_URL=http://localhost:4200 TEST_USER=arabir TEST_PASS=... \
 *     node Gemini_Build_Packet/10_VERIFY/flows.js
 *
 * Output:
 *   verify-out/flows/desktop/01-home.png ...
 *   verify-out/flows/mobile/...
 *   verify-out/flows/ipad/...
 *   verify-out/flows/report.json
 *
 * Requires: playwright (same install as verify.js).
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = process.env.BASE_URL || 'http://localhost:4200';
const USER = process.env.TEST_USER || '';
const PASS = process.env.TEST_PASS || '';
const OUT = path.resolve('verify-out', 'flows');

const VIEWPORTS = [
  { id: 'desktop', width: 1920, height: 1080, dpr: 1, mobile: false },
  { id: 'mobile', width: 390, height: 844, dpr: 2, mobile: true },
  { id: 'ipad', width: 820, height: 1180, dpr: 2, mobile: true }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function shot(page, vp, n, name) {
  const dir = path.join(OUT, vp.id);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${String(n).padStart(2, '0')}-${name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  console.log('  ', path.relative(process.cwd(), file));
  return file;
}

async function tryClick(page, locators, timeout = 2500) {
  for (const loc of locators) {
    try {
      await loc.first().click({ timeout });
      return true;
    } catch (_) {}
  }
  return false;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const report = { base: BASE, startedAt: new Date().toISOString(), viewports: {}, errors: [] };
  const browser = await chromium.launch();

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.dpr,
      isMobile: vp.mobile,
      hasTouch: vp.mobile
    });
    const page = await context.newPage();
    const logs = [];
    page.on('console', (m) => { if (m.type() === 'error') logs.push(m.text()); });
    page.on('pageerror', (e) => logs.push('PAGEERROR: ' + e.message));

    let n = 0;
    const steps = [];
    const step = async (name) => {
      n++;
      const f = await shot(page, vp, n, name);
      steps.push({ n, name, file: path.relative(process.cwd(), f) });
    };

    try {
      /* 1. home */
      await page.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
      await sleep(800);
      await step('home');

      /* 2. login popup */
      const login = page.getByText('লগ ইন', { exact: true });
      await tryClick(page, [login, page.locator('header a, header button').filter({ hasText: 'লগ ইন' })]);
      await sleep(600);
      await step('login-popup');

      /* 3. authenticated home */
      if (USER && PASS) {
        const userInput = page.locator('input[name="userId"], input[name="username"]').first();
        const passInput = page.locator('input[name="password"], input[type="password"]').first();
        if (await userInput.count()) {
          await userInput.fill(USER);
          await passInput.fill(PASS);
          const submit = page.locator('button, a').filter({ hasText: /^লগ ইন$/ }).last();
          await submit.click({ timeout: 5000 }).catch(() => {});
          await sleep(2500);
          await step('home-logged-in');
        }
      } else {
        console.log('  (TEST_USER/TEST_PASS not set — skipping login submit)');
      }

      /* 4. funds popup */
      const funds = page.locator('.promotion-deposit-label, [data-testid="funds"]');
      const openedFunds = await tryClick(page, [funds, page.getByText('ফান্ডস', { exact: true })]);
      if (openedFunds) {
        await sleep(700);
        await step('funds-deposit');
      }

      /* 5. withdraw tab */
      const withdrawTab = page.getByText('উইথড্র', { exact: true });
      if (await withdrawTab.count()) {
        await withdrawTab.first().click().catch(() => {});
        await sleep(700);
        await step('funds-withdraw');
      }

      /* 6. amount + phone (NO submit) */
      const preset = page.getByText('৫,০০০', { exact: true });
      if (await preset.count()) {
        await preset.first().click().catch(() => {});
        await sleep(400);
        await step('withdraw-amount');
      }

      /* 7. KYC (from withdraw gate or direct route) */
      const verify = page.getByText('ভেরিফিকেশন প্রয়োজন', { exact: false });
      if (await verify.count()) {
        await step('withdraw-kyc-gate');
      }

      /* 8. close any modal */
      const close = page.locator('[aria-label="close"], .modal__close, button:has-text("×")');
      await tryClick(page, [close]);
      await sleep(400);
      await step('closed');
    } catch (e) {
      report.errors.push({ viewport: vp.id, message: e.message });
      await shot(page, vp, 99, 'error').catch(() => {});
    }

    report.viewports[vp.id] = { steps, consoleErrors: logs };
    await context.close();
  }

  await browser.close();
  report.finishedAt = new Date().toISOString();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log('\nreport ->', path.join(OUT, 'report.json'));
  if (report.errors.length) {
    console.error('ERRORS:', report.errors);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
