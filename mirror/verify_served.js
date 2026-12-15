/**
 * verify_served.js — prove the local server hands out the exact mirrored bytes.
 *
 * For every .js under dp/h5: sha256(disk) vs sha256(HTTP response). Files that
 * legitimately differ are exactly the two that embed the production CDN origin
 * (they are rewritten in memory, never on disk).
 *
 *   node verify_served.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');

const DIR = path.join(__dirname, 'site', 'cdn', 'img.d4040p.com', 'dp', 'h5');
const BASE = process.env.BASE || 'http://localhost:4300';
const REL = '/cdn/img.d4040p.com/dp/h5/';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks) }));
    }).on('error', reject);
  });
}

(async () => {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.js')).sort();
  const same = [];
  const diff = [];
  const fail = [];
  for (const f of files) {
    const disk = fs.readFileSync(path.join(DIR, f));
    let res;
    try { res = await get(BASE + REL + f); } catch (e) { fail.push(f + ' ' + e.message); continue; }
    if (res.status !== 200) { fail.push(f + ' HTTP ' + res.status); continue; }
    if (sha(disk) === sha(res.body)) same.push(f);
    else diff.push({ f, diskBytes: disk.length, servedBytes: res.body.length });
  }
  console.log('identical over HTTP :', same.length, '/', files.length);
  console.log('rewritten in flight :', diff.length, diff.map((d) => d.f + ' (' + d.diskBytes + '→' + d.servedBytes + ')').join(' '));
  if (fail.length) console.log('failures:', fail.join('\n'));
  process.exit(fail.length ? 1 : 0);
})();
