/**
 * fix_assets.js — pull every local asset the booted app asked for and did not
 * find, straight from the live CDN, into the mirror.
 *
 *   node diag.js /bd/bn            (writes diag-misses.json)
 *   node fix_assets.js             (downloads them)
 *
 * Root-relative /assets/... and /fonts/... paths are fetched from
 * https://img.d4040p.com/dp/h5<path> and stored under
 * site/cdn/img.d4040p.com/dp/h5/assets/... — serve.js looks there after the
 * darazplay.life copy.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DIR = __dirname;
const CDN_H5 = path.join(DIR, 'site', 'cdn', 'img.d4040p.com', 'dp', 'h5');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

let misses = [];
try {
  misses = JSON.parse(fs.readFileSync(path.join(DIR, 'diag-misses.json'), 'utf8'));
} catch {
  console.log('diag-misses.json missing — run: node diag.js /bd/bn');
  process.exit(1);
}

const targets = new Map(); // localPath -> remoteUrl
for (const line of misses) {
  const m = line.match(/(https?:\/\/localhost:4300)(\/[^\s]*)/) || line.match(/http:\/\/localhost:4300(\/[^\s]*)/);
  if (!m) continue;
  const p = m[2] || m[1];
  if (!p) continue;
  const clean = p.replace(/\?.*$/, '');
  if (!/^\/(assets|fonts|BDT|awp|upload)\//.test(clean)) continue;
  targets.set(clean, 'https://img.d4040p.com/dp/h5' + clean);
}

console.log('missing local assets:', targets.size);
let ok = 0, failed = 0;
for (const [local, remote] of targets) {
  const dest = path.join(CDN_H5, local.slice(1).split('/').join(path.sep));
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) continue;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    const out = execFileSync('curl.exe', ['-sS', '-L', '--compressed', '--max-time', '60', '-A', UA,
      '-H', 'Referer: https://darazplay.life/bd/bn', '-o', dest, '-w', '%{http_code} %{size_download}', remote],
      { windowsHide: true, encoding: 'utf8' });
    const [code, size] = out.trim().split(/\s+/);
    if (code === '200' && Number(size) > 0) ok++;
    else { failed++; try { fs.unlinkSync(dest); } catch {} console.log('FAIL', code, local); }
  } catch (e) {
    failed++;
    try { fs.unlinkSync(dest); } catch {}
    console.log('ERR ', local, String(e.message).slice(0, 80));
  }
}
console.log('downloaded', ok, 'failed', failed);
