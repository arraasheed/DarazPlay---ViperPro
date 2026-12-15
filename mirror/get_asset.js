/**
 * get_asset.js — mirror specific root paths from the live CDN.
 *
 *   node get_asset.js /assets/shared/icon-set/icon-sort.svg /assets/images/no-data.png ...
 *
 * Saves to site/cdn/img.d4040p.com/dp/h5/<path>. Idempotent.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DIR = path.join(__dirname, 'site', 'cdn', 'img.d4040p.com', 'dp', 'h5');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const args = process.argv.slice(2).filter((a) => a.startsWith('/'));
if (!args.length) {
  console.log('usage: node get_asset.js /assets/foo.svg [/assets/bar.png ...]');
  process.exit(1);
}

let ok = 0, skip = 0, fail = 0;
for (const p of args) {
  const clean = p.replace(/\?.*$/, '');
  const dest = path.join(DIR, clean.replace(/^\/+/, '').split('/').join(path.sep));
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skip++; continue; }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    const out = execFileSync('curl.exe', ['-sS', '-L', '--compressed', '--max-time', '60', '-A', UA,
      '-H', 'Referer: https://darazplay.life/bd/bn', '-o', dest, '-w', '%{http_code} %{size_download}',
      'https://img.d4040p.com/dp/h5' + clean], { windowsHide: true, encoding: 'utf8' });
    const [code, size] = out.trim().split(/\s+/);
    if (code === '200' && Number(size) > 0) { ok++; console.log('OK  ', String(size).padStart(8), clean); }
    else { fail++; try { fs.unlinkSync(dest); } catch {} console.log('FAIL', code, clean); }
  } catch (e) {
    fail++;
    try { fs.unlinkSync(dest); } catch {}
    console.log('ERR ', clean, String(e.message).slice(0, 80));
  }
}
console.log('downloaded', ok, 'skipped', skip, 'failed', fail);
