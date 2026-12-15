/**
 * fetch_pages.js — প্রতিটি রুটের দুটো ভার্সন নামায়
 *   site/app/<slug>.html      → স্ক্রিপ্টসহ (লাইভ অ্যাপ, API প্রক্সি লাগে)
 *   site/routes/<slug>.html   → স্ক্রিপ্ট ছাড়া (স্ট্যাটিক স্ন্যাপশট, pixel-truth)
 *
 * চালাতে: node fetch_pages.js
 */
'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const SITE = path.join(__dirname, 'site');
const APP_DIR = path.join(SITE, 'app');
const STATIC_DIR = path.join(SITE, 'routes');
const TMP = path.join(__dirname, '.tmp');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const ORIGIN = process.env.MIRROR_ORIGIN || 'https://darazplay.life';

const ROUTES = (process.env.ROUTES || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const DEFAULT_ROUTES = [
  '/bd/bn/',
  '/bd/bn/promotion',
  '/bd/bn/winner-board',
  '/bd/bn/app-download',
  '/bd/bn/member/wallet/deposit',
  '/bd/bn/member/wallet/withdraw'
];

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function curl(url, dest) {
  ensureDir(path.dirname(dest));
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
      'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      '-H',
      'Accept-Language: bn-BD,bn;q=0.9,en;q=0.8',
      '-o',
      dest,
      '-w',
      '%{http_code}',
      url
    ],
    { encoding: 'utf8' }
  );
  return parseInt(out.trim(), 10) || 0;
}

function slug(route) {
  const s = route.replace(/[?#].*$/, '').replace(/^\/+|\/+$/g, '');
  return s.replace(/[^a-zA-Z0-9]+/g, '_') || 'home';
}

function rewriteAssets(html) {
  return html
    .replace(/https:\/\/img\.d4040p\.com/g, '/cdn/img.d4040p.com')
    .replace(/https:\/\/[a-z0-9.-]*d4040p\.com/g, (m) => '/cdn/' + m.replace('https://', ''));
}

function stripScripts(html) {
  let out = html.replace(/<script[^>]*\ssrc=["'][^"']+["'][^>]*><\/script>/gi, '');
  out = out.replace(/<script[^>]*\ssrc=["'][^"']+["'][^>]*\/>/gi, '');
  return out.replace(
    '</head>',
    '<style id="mirror-offline">.loading-mask,.loader-box{display:none!important}</style></head>'
  );
}

const routes = DEFAULT_ROUTES.concat(ROUTES);
const map = [];

for (const r of routes) {
  const s = slug(r);
  const tmp = path.join(TMP, s + '.raw.html');
  const st = curl(ORIGIN + r, tmp);
  if (st !== 200) {
    console.log('FAIL', r, st);
    continue;
  }
  const raw = fs.readFileSync(tmp, 'utf8');
  const appHtml = rewriteAssets(raw);

  ensureDir(APP_DIR);
  ensureDir(STATIC_DIR);
  fs.writeFileSync(path.join(APP_DIR, s + '.html'), appHtml, 'utf8');
  fs.writeFileSync(path.join(STATIC_DIR, s + '.html'), stripScripts(appHtml), 'utf8');

  map.push({ route: r, slug: s });
  console.log('OK', r, '->', s + '.html', Math.round(appHtml.length / 1024) + ' KB');
}

fs.writeFileSync(path.join(SITE, 'routes.json'), JSON.stringify(map, null, 2), 'utf8');
console.log('\nroutes:', map.length);
