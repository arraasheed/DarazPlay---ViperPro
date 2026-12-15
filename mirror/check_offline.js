/**
 * check_offline.js — verify every local URL referenced by a built page actually
 * resolves on the demo server (and that no remote hosts are left).
 *
 *   node check_offline.js bd_bn
 */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');

const PAGES = path.join(__dirname, 'site', 'pages');
const slug = process.argv[2] || 'bd_bn';
const html = fs.readFileSync(path.join(PAGES, slug + '.html'), 'utf8');

const refs = new Set();
for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) refs.add(m[1]);
for (const m of html.matchAll(/url\(\s*&quot;?([^)'"&]+)&quot;?\s*\)/g)) refs.add(m[1]);
for (const m of html.matchAll(/url\(\s*'([^']+)'\s*\)/g)) refs.add(m[1]);
for (const m of html.matchAll(/data-[\w-]*(?:src|bg)="([^"]+)"/g)) refs.add(m[1]);
for (const m of html.matchAll(/content="(https?:\/\/[^\"]+)"/g)) refs.add(m[1]);

const local = [...refs].filter((u) => u.startsWith('/'));
const remote = [...refs].filter((u) => /^https?:/.test(u));

function head(u) {
  return new Promise((resolve) => {
    const req = http.request({ host: 'localhost', port: 4300, path: u, method: 'GET' }, (res) => {
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', () => resolve(0));
    req.end();
  });
}

(async () => {
  const bad = [];
  for (const u of local) {
    const code = await head(u);
    if (code !== 200) bad.push({ u, code });
  }
  console.log('page:', slug);
  console.log('local refs:', local.length, '| OK:', local.length - bad.length, '| FAIL:', bad.length);
  for (const b of bad) console.log('  FAIL', b.code, b.u);
  const hosts = {};
  for (const u of remote) {
    let h = 'invalid';
    try { h = new URL(u).host; } catch {}
    hosts[h] = (hosts[h] || 0) + 1;
  }
  console.log('remote refs:', remote.length, JSON.stringify(hosts));
})();
