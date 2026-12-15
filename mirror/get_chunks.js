/**
 * get_chunks.js — download the real Angular runtime chunks from the live CDN
 * into site/cdn/img.d4040p.com/dp/h5/. Idempotent.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DIR = path.join(__dirname, 'site', 'cdn', 'img.d4040p.com', 'dp', 'h5');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const CAP = path.join(__dirname, 'capture', 'resources.json');
const known = JSON.parse(fs.readFileSync(CAP, 'utf8'))
  .filter((u) => u.includes('/dp/h5/'))
  .map((u) => u.split('/dp/h5/')[1].replace(/\?.*$/, ''))

/* the lazy chunks the live home page asked for; the rest are fetched on demand */
const extra = [
  '3804.07f6a4ce526f11e1.js',
  '9050.3eff615621d0de97.js',
  '4718.8c4184dea611aeb0.js',
  '9314.22707ecc299547cf.js',
  'common.8f28edf3e222fcba.js',
  '7364.3cdbabb96f85eb06.js'
];

const want = [...new Set([...known, ...extra])].filter((f) => f.endsWith('.js'));
fs.mkdirSync(DIR, { recursive: true });

let ok = 0, skip = 0, fail = 0;
for (const f of want) {
  const dest = path.join(DIR, f.split('/').join(path.sep));
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skip++; continue; }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const url = 'https://img.d4040p.com/dp/h5/' + f;
  try {
    const out = execFileSync('curl.exe', ['-sS', '-L', '--compressed', '--max-time', '90', '-A', UA,
      '-H', 'Referer: https://darazplay.life/bd/bn', '-o', dest, '-w', '%{http_code} %{size_download}', url],
      { windowsHide: true, encoding: 'utf8' });
    const [code, size] = out.trim().split(/\s+/);
    if (code === '200' && Number(size) > 0) { ok++; console.log('OK  ', String(size).padStart(9), f); }
    else { fail++; try { fs.unlinkSync(dest); } catch {} console.log('FAIL', code, f); }
  } catch (e) {
    fail++;
    try { fs.unlinkSync(dest); } catch {}
    console.log('ERR ', f, String(e.message).slice(0, 90));
  }
}
console.log('\ndownloaded', ok, 'skipped', skip, 'failed', fail);
