/**
 * get_all_chunks.js — mirror every lazy chunk the runtime can ask for.
 *
 * The real runtime (runtime.aa33886d2b5ab552.js) carries the authoritative
 * chunk map: `a.u=e=>".../"+(2076===e?"common":e)+"."+{<id>:<hash>,...}[e]+".js"`.
 * Parse it, download each file into site/cdn/img.d4040p.com/dp/h5/.
 * Idempotent: existing non-empty files are skipped.
 *
 *   node get_all_chunks.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DIR = path.join(__dirname, 'site', 'cdn', 'img.d4040p.com', 'dp', 'h5');
const RUNTIME = path.join(DIR, 'runtime.aa33886d2b5ab552.js');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

if (!fs.existsSync(RUNTIME)) {
  console.log('runtime bundle missing:', RUNTIME);
  process.exit(1);
}
const rt = fs.readFileSync(RUNTIME, 'utf8');
const start = rt.indexOf('a.u=');
const end = rt.indexOf('.js', start);
if (start < 0 || end < 0) {
  console.log('chunk map not found in runtime');
  process.exit(1);
}
const mapText = rt.slice(start, end + 3);
const brace = mapText.match(/\{([^{}]+)\}/);
if (!brace) {
  console.log('chunk hash table not found');
  process.exit(1);
}
const pairs = brace[1].split(',').map((x) => x.split(':'));
const names = pairs.map(([id, hash]) => {
  const key = id.replace(/"/g, '');
  const h = hash.replace(/"/g, '');
  return (key === '2076' ? 'common' : key) + '.' + h + '.js';
});

console.log('chunks in runtime map:', names.length);
fs.mkdirSync(DIR, { recursive: true });

let ok = 0, skip = 0, fail = 0;
const failed = [];
for (const f of names) {
  const dest = path.join(DIR, f);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skip++; continue; }
  const url = 'https://img.d4040p.com/dp/h5/' + f;
  try {
    const out = execFileSync('curl.exe', ['-sS', '-L', '--compressed', '--max-time', '60', '-A', UA,
      '-H', 'Referer: https://darazplay.life/bd/bn', '-o', dest, '-w', '%{http_code} %{size_download}', url],
      { windowsHide: true, encoding: 'utf8' });
    const [code, size] = out.trim().split(/\s+/);
    if (code === '200' && Number(size) > 0) { ok++; process.stdout.write('.'); }
    else { fail++; failed.push(f + ' (' + code + ')'); try { fs.unlinkSync(dest); } catch {} }
  } catch (e) {
    fail++;
    failed.push(f + ' (err)');
    try { fs.unlinkSync(dest); } catch {}
  }
}
console.log('\ndownloaded', ok, 'skipped', skip, 'failed', fail);
if (failed.length) console.log(failed.join('\n'));
