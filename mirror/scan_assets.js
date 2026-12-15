/**
 * scan_assets.js — scan mirrored HTML/CSS for remote asset URLs and report
 * which ones are missing from site/cdn. Read-only.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SITE = path.join(__dirname, 'site');
const RENDERED = path.join(SITE, 'rendered');
const CDN = path.join(SITE, 'cdn');

const files = [];
for (const d of [RENDERED]) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) if (f.endsWith('.html')) files.push(path.join(d, f));
}
for (const f of ['styles-desktop.css', 'styles-mobile.css']) {
  const p = path.join(SITE, f);
  if (fs.existsSync(p)) files.push(p);
}

const urls = new Map(); // url -> {from}
const re = /(?:https?:)?\/\/(?:img\.d4040p\.com|darazplay\.life)\/[^\s"'`)<>,]+/g;
const reRoot = /["'(](\/(?:assets|fonts)\/[^\s"'`)<>,]+)/g;

function add(u, from) {
  u = u.replace(/&amp;/g, '&').replace(/\\\//g, '/');
  const clean = u.replace(/[?#].*$/, '');
  if (!clean || /\$\{|\{\{|%7B/.test(clean)) return;
  if (!urls.has(clean)) urls.set(clean, new Set());
  urls.get(clean).add(path.basename(from));
}

for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = re.exec(c))) add(m[0], f);
  while ((m = reRoot.exec(c))) add(m[1], f);
}

function localPath(u) {
  let p;
  if (u.startsWith('/cdn/')) p = u.slice('/cdn/'.length);
  else if (/^https?:\/\/img\.d4040p\.com\//.test(u)) p = 'img.d4040p.com/' + u.replace(/^https?:\/\/img\.d4040p\.com\//, '');
  else if (/^https?:\/\/darazplay\.life\//.test(u)) p = 'darazplay.life/' + u.replace(/^https?:\/\/darazplay\.life\//, '');
  else if (u.startsWith('/assets/') || u.startsWith('/fonts/')) p = 'darazplay.life' + u;
  else return null;
  return path.join(CDN, p.split('/').join(path.sep));
}

const missing = [];
const present = [];
for (const [u, from] of urls) {
  const lp = localPath(u);
  if (!lp) continue;
  (fs.existsSync(lp) ? present : missing).push({ u, lp, from: [...from] });
}

missing.sort((a, b) => a.u.localeCompare(b.u));
console.log('files scanned:', files.length);
console.log('asset urls:', urls.size, 'present:', present.length, 'missing:', missing.length);
for (const m of missing.slice(0, 40)) console.log('MISS', m.u);
if (missing.length) fs.writeFileSync(path.join(__dirname, 'missing-assets.json'), JSON.stringify(missing, null, 2));
