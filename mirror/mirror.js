/**
 * mirror.js — লাইভ DarazPlay ফ্রন্টএন্ড (Angular 21 SSR) লোকাল মিরর
 * ------------------------------------------------------------------
 * কী করে:
 *   1. প্রতিটি রুটের SSR HTML নামায়
 *   2. HTML + JS + CSS থেকে সব অ্যাসেট URL বের করে
 *   3. সব ফাইল site/ ফোল্ডারে নামায়
 *   4. URL গুলো /cdn/... এ rewrite করে
 *   5. JS <script> বাদ দিয়ে "static mode" HTML বানায় (pixel-perfect, API লাগে না)
 *
 * চালাতে:  node mirror.js
 * কোনো npm প্যাকেজ লাগে না — শুধু curl.exe + Node।
 */
'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const SITE = path.join(__dirname, 'site');
const ROUTES_DIR = path.join(SITE, 'routes');
const CDN_DIR = path.join(SITE, 'cdn');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const ORIGIN = process.env.MIRROR_ORIGIN || 'https://darazplay.life';
const LANG_ROOT = process.env.MIRROR_LANG_ROOT || '/bd/bn';
const EXTRA_ROUTES = (process.env.MIRROR_ROUTES || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const ASSET_EXT =
  /\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|eot|css|js|json|mp3|mp4|webm|ogg|wav)$/i;

const served = new Set();
const queue = [];
const failed = [];
let okCount = 0;

// অ্যাসেট বেস — main.js থেকে বসবে, যেমন https://img.d4040p.com/dp/h5/
let ASSET_BASE = null;
let CDN_HOST = null;

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function curlTo(url, dest) {
  ensureDir(path.dirname(dest));
  try {
    const out = execFileSync(
      'curl.exe',
      [
        '-s',
        '-L',
        '--compressed',
        '--max-time',
        '90',
        '-A',
        UA,
        '-H',
        'Accept: */*',
        '-H',
        'Accept-Language: bn-BD,bn;q=0.9,en;q=0.8',
        '-H',
        'Referer: ' + ORIGIN + '/',
        '-o',
        dest,
        '-w',
        '%{http_code}',
        url
      ],
      { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }
    );
    return parseInt(out.trim(), 10) || 0;
  } catch (e) {
    return 0;
  }
}

function plainUrl(u) {
  return u.split('#')[0];
}

function localForCdn(u) {
  const url = new URL(u);
  let p = decodeURIComponent(url.pathname);
  if (p.endsWith('/')) p += 'index.html';
  const clean = p.replace(/^\/+/, '').replace(/[:*?"<>|]/g, '_');
  return path.join(CDN_DIR, url.hostname, clean);
}

function publicPathForCdn(u) {
  const url = new URL(u);
  let p = url.pathname;
  return '/cdn/' + url.hostname + p;
}

function enqueue(u) {
  u = plainUrl(u).trim();
  if (!/^https?:\/\//.test(u)) return;
  if (u.includes('${') || u.includes('%7B') || u.includes('%7D')) return; // টেমপ্লেট লিটারেল
  let parsed;
  try {
    parsed = new URL(u);
  } catch {
    return;
  }
  // শুধু গেম/অ্যাসেট CDN — অ্যানালিটিক্স, chat, GTM বাদ
  if (!/^img\./i.test(parsed.hostname)) return;
  if (ASSET_BASE && parsed.hostname !== CDN_HOST && !/^img\./i.test(parsed.hostname)) return;
  if (!ASSET_EXT.test(parsed.pathname)) return;
  if (served.has(u)) return;
  served.add(u);
  queue.push(u);
}

/** root-relative পাথকে অ্যাসেট বেসের সাথে জোড়া লাগায় (/assets/x → /dp/h5/assets/x) */
function resolveAsset(v, baseUrl) {
  if (!v || v.startsWith('data:') || v.startsWith('blob:') || v.startsWith('#')) return null;
  if (v.startsWith('/cdn/')) return 'https://' + v.slice(5); // আগের রানে rewrite হওয়া
  if (v.startsWith('/')) {
    const base = ASSET_BASE || baseUrl;
    return new URL(v.replace(/^\/+/, ''), base).href;
  }
  if (/^https?:\/\//.test(v)) return v;
  // relative → ফাইলের ডিরেক্টরি ধরে, তবু না মিললে অ্যাসেট বেস
  try {
    return new URL(v, baseUrl).href;
  } catch {
    return null;
  }
}

/** HTML/JS/CSS টেক্সট থেকে সব অ্যাসেট URL বের করা */
function harvest(text, baseUrl) {
  const found = new Set();

  // 1) পূর্ণ URL
  for (const m of text.matchAll(/https?:\/\/[^\s"'`<>\\)]+/g)) found.add(m[0]);

  // 2) url(...) — CSS
  for (const m of text.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
    const r = resolveAsset(m[2], baseUrl);
    if (r) found.add(r);
  }

  // 3) src / href অ্যাট্রিবিউট
  for (const m of text.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/g)) {
    const r = resolveAsset(m[1], baseUrl);
    if (r) found.add(r);
  }

  // 4) Angular bundle-এ string literal হিসেবে অ্যাসেট path
  for (const m of text.matchAll(
    /["'`]((?:\/?assets\/)[A-Za-z0-9_\-./@$%]+\.(?:png|jpe?g|webp|svg|gif|json|css|webm|mp4|mp3|woff2?))["'`]/g
  )) {
    const r = resolveAsset(m[1], baseUrl);
    if (r) found.add(r);
  }

  return [...found].filter((u) => u && !u.includes('${'));
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

async function runPool(items, worker, concurrency) {
  let i = 0;
  const runners = Array.from({ length: concurrency }, async () => {
    while (i < items.length) {
      const idx = i++;
      await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
}

function slugForRoute(route) {
  const s = route.replace(ORIGIN, '').replace(/[?#].*$/, '');
  const clean = s.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '_');
  return clean || 'home';
}

function stripApp(html) {
  // external <script src> বাদ => Angular boot হবে না, SSR DOM অটুট থাকে
  let out = html.replace(/<script[^>]*\ssrc=["'][^"']+["'][^>]*><\/script>/gi, '');
  out = out.replace(/<script[^>]*\ssrc=["'][^"']+["'][^>]*\/>/gi, '');
  const patch =
    '<style id="mirror-offline">.loading-mask,.loader-box{display:none!important}</style></head>';
  out = out.replace('</head>', patch);
  return out;
}

function rewrite(text) {
  return text
    .replace(/https:\/\/img\.d4040p\.com/g, '/cdn/img.d4040p.com')
    .replace(/https:\/\/[a-z0-9.-]*d4040p\.com/g, (m) => '/cdn/' + m.replace('https://', ''));
}

(async function main() {
  ensureDir(ROUTES_DIR);
  ensureDir(CDN_DIR);
  const started = Date.now();

  // ---------- 1) হোম HTML ----------
  const homeTmp = path.join(__dirname, '.tmp', 'home.html');
  ensureDir(path.dirname(homeTmp));
  const code = curlTo(ORIGIN + '/', homeTmp);
  if (code !== 200) {
    console.error('FATAL: home page fetch failed, status', code);
    process.exit(1);
  }
  const homeHtml = fs.readFileSync(homeTmp, 'utf8');
  console.log('home ok:', (homeHtml.length / 1024).toFixed(0) + ' KB');

  // ---------- 1.5) অ্যাসেট বেস বের করা (main.js-এর ডিরেক্টরি) ----------
  const mainJs = (homeHtml.match(/https:\/\/[^"']+\/main\.[a-f0-9]+\.js/) || [])[0];
  if (mainJs) {
    const u = new URL(mainJs);
    ASSET_BASE = u.origin + u.pathname.replace(/[^/]+$/, '');
    CDN_HOST = u.hostname;
    console.log('asset base:', ASSET_BASE);
  } else {
    console.log('WARN: main.js পাওয়া যায়নি, fallback base ব্যবহার হবে');
    ASSET_BASE = ORIGIN + '/';
  }

  // ---------- 2) রুট লিস্ট ----------
  const routes = new Set([ORIGIN + '/', ORIGIN + LANG_ROOT + '/']);
  for (const m of homeHtml.matchAll(/href="(\/bd\/[a-z]{2}\/?[^"#?]*)"/g)) {
    routes.add(ORIGIN + m[1]);
  }
  for (const r of EXTRA_ROUTES) routes.add(ORIGIN + (r.startsWith('/') ? r : '/' + r));
  const routeList = [...routes];
  console.log('routes:', routeList.length);

  // ---------- 3) প্রতিটি রুটের SSR HTML ----------
  const routeFiles = [];
  for (const r of routeList) {
    const slug = slugForRoute(r);
    const dest = path.join(ROUTES_DIR, slug + '.html');
    if (code === 200 && fs.existsSync(dest)) {
      routeFiles.push({ route: r, slug, file: dest });
      continue;
    }
    const st = curlTo(r, dest);
    if (st === 200) {
      const raw = fs.readFileSync(dest, 'utf8');
      fs.writeFileSync(dest, stripApp(rewrite(raw)), 'utf8');
      routeFiles.push({ route: r, slug, file: dest });
      console.log('  route ok', r);
    } else {
      failed.push(r + ' (status ' + st + ')');
      console.log('  route FAIL', r, st);
    }
  }

  // ---------- 4) হোম অ্যাসেট হарвест ----------
  const baseUrl = ORIGIN + '/';
  for (const u of harvest(homeHtml, baseUrl)) enqueue(u);

  // ---------- 5) ক্রল + ডাউনলোড ----------
  let passes = 0;
  while (queue.length && passes < 6) {
    passes++;
    const batch = queue.splice(0, queue.length);
    console.log(`pass ${passes}: ${batch.length} files`);
    await runPool(
      batch,
      async (u) => {
        const dest = localForCdn(u);
        if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
          okCount += 0; // already there
        } else {
          const st = curlTo(u, dest);
          if (st !== 200) {
            failed.push(u + ' (' + st + ')');
            try {
              fs.unlinkSync(dest);
            } catch {}
            return;
          }
          okCount++;
        }
        // টেক্সট ফাইল হলে ভেতরে আরও URL খুঁজি
        const low = dest.toLowerCase();
        if (/\.(js|css|json|svg|html)$/.test(low)) {
          let txt;
          try {
            txt = fs.readFileSync(dest, 'utf8');
          } catch {
            return;
          }
          for (const v of harvest(txt, u)) enqueue(v);
          if (low.endsWith('.js') || low.endsWith('.css') || low.endsWith('.json') || low.endsWith('.svg')) {
            const rw = rewrite(txt);
            if (rw !== txt) fs.writeFileSync(dest, rw, 'utf8');
          }
        }
      },
      8
    );
  }

  // ---------- 6) index + route map ----------
  fs.writeFileSync(path.join(SITE, 'routes', 'home.html'), stripApp(rewrite(homeHtml)), 'utf8');
  fs.writeFileSync(
    path.join(SITE, 'routes.json'),
    JSON.stringify(routeFiles.map(({ route, slug }) => ({ route, file: slug + '.html' })), null, 2),
    'utf8'
  );

  const stats = {
    origin: ORIGIN,
    mirroredAt: new Date().toISOString(),
    routes: routeFiles.length,
    assets: okCount,
    failed: failed.length,
    seconds: Math.round((Date.now() - started) / 1000)
  };
  fs.writeFileSync(path.join(SITE, 'mirror-stats.json'), JSON.stringify(stats, null, 2), 'utf8');

  console.log('\n==== DONE ====', stats);
  if (failed.length) {
    fs.writeFileSync(path.join(__dirname, 'mirror-failed.txt'), failed.join('\n'), 'utf8');
    console.log('failed list -> mirror-failed.txt (' + failed.length + ')');
  }
})();
