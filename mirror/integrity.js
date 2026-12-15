/**
 * integrity.js — compare mirrored JS bundles against the live CDN bytes.
 * Prints a per-file verdict (identical / rewritten / missing) and the first
 * differing region for rewritten files.
 *
 *   node integrity.js            # main + polyfills + runtime + common + 4 chunks
 *   node integrity.js all        # every local .js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const DIR = path.join(__dirname, 'site', 'cdn', 'img.d4040p.com', 'dp', 'h5');
const TMP = path.join(__dirname, '.tmp');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
fs.mkdirSync(TMP, { recursive: true });

const local = fs.readdirSync(DIR).filter((f) => f.endsWith('.js'));
const sample = process.argv[2] === 'all'
  ? local
  : local.filter((f) => /^(runtime|polyfills|main|common)\./.test(f)).concat(local.filter((f) => /^\d+\./.test(f)).slice(0, 4));

const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

const rows = [];
let rewritten = 0, identical = 0, failed = 0;
for (const f of sample) {
  const dest = path.join(TMP, 'live-' + f);
  let ok = false;
  try {
    const out = execFileSync('curl.exe', ['-sS', '-L', '--compressed', '--max-time', '90', '-A', UA,
      '-H', 'Referer: https://darazplay.life/bd/bn', '-o', dest, '-w', '%{http_code}',
      'https://img.d4040p.com/dp/h5/' + f], { windowsHide: true, encoding: 'utf8' });
    ok = out.trim() === '200';
  } catch { ok = false; }
  if (!ok) { failed++; rows.push([f, 'FETCH-FAIL']); continue; }

  const liveBuf = fs.readFileSync(dest);
  const localBuf = fs.readFileSync(path.join(DIR, f));
  if (sha(liveBuf) === sha(localBuf)) { identical++; rows.push([f, 'identical', localBuf.length]); }
  else {
    rewritten++;
    const a = liveBuf.toString('utf8'), b = localBuf.toString('utf8');
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    rows.push([f, 'rewritten', b.length - a.length, 'first-diff@' + i,
      JSON.stringify(a.slice(Math.max(0, i - 30), i + 40)), '->',
      JSON.stringify(b.slice(Math.max(0, i - 30), i + 40))]);
  }
}

for (const r of rows) console.log(r.join('  '));
console.log('\nidentical', identical, 'rewritten', rewritten, 'fetch-fail', failed, 'of', sample.length);
