/**
 * get_fonts.js — mirror the Google Fonts CSS + woff2 subsets used by the page.
 * Writes into site/cdn/fonts.googleapis.com and site/cdn/fonts.gstatic.com and
 * rewrites url(...) to /cdn/ paths. Idempotent.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const SITE = path.join(__dirname, 'site');
const CDN = path.join(SITE, 'cdn');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const CSS_URLS = [
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap',
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;700&display=swap',
];

function curl(url, dest, binary) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const out = execFileSync(
    'curl.exe',
    ['-sS', '-L', '--compressed', '--max-time', '60', '-A', UA, '-o', binary ? dest : '-', '-w', '\n%{http_code}', url],
    { windowsHide: true, maxBuffer: 64 * 1024 * 1024 }
  );
  const s = out.toString('utf8');
  const i = s.lastIndexOf('\n');
  const code = s.slice(i + 1).trim();
  return { code, body: s.slice(0, i) };
}

let total = 0;
for (const u of CSS_URLS) {
  const key = 'css2?' + u.split('css2?')[1];
  const name = key.replace(/[^A-Za-z0-9]+/g, '_').slice(0, 90) + '.css';
  const dest = path.join(CDN, 'fonts.googleapis.com', name);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const r = curl(u, dest, false);
  if (r.code !== '200' || !r.body.trim()) {
    console.log('FAIL css', r.code, u);
    continue;
  }
  let css = r.body;
  const urls = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map((m) => m[1]))];
  for (const w of urls) {
    const rel = w.replace('https://fonts.gstatic.com/', '');
    const fp = path.join(CDN, 'fonts.gstatic.com', rel.split('/').join(path.sep));
    if (fs.existsSync(fp) && fs.statSync(fp).size > 0) continue;
    const wof = curl(w, fp, true);
    if (wof.code !== '200') {
      console.log('FAIL woff', wof.code, w);
      try { fs.unlinkSync(fp); } catch {}
    } else total++;
  }
  css = css.replace(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g, (m, w) => 'url(/' + 'cdn/' + w.replace('https://', ''));
  fs.writeFileSync(dest, css, 'utf8');
  console.log('OK', r.body.length, 'bytes css,', urls.length, 'font files ->', path.basename(dest));
}
console.log('woff2 downloaded:', total);
