/**
 * add_fixtures.js — merge extra API bodies pulled from the live tab into the
 * fixture tree + manifest.
 *
 * Input : capture/extra.json   { "<url with query>": { status, body } }
 * Output: capture/api/<path>.json  (+ manifest.json entry, + copy in
 *         site/cdn/darazplay.life/… when the app asks for an asset path)
 *
 *   node add_fixtures.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = __dirname;
const CAP = path.join(DIR, 'capture');
const SRC = path.join(CAP, 'extra.json');
const MF = path.join(CAP, 'manifest.json');

const sha1 = (s) => crypto.createHash('sha1').update(s, 'utf8').digest('hex').slice(0, 16);
const suffixFor = (reqBody) => (reqBody ? '.__' + sha1(reqBody) + '.json' : '');

if (!fs.existsSync(SRC)) {
  console.log('capture/extra.json missing');
  process.exit(1);
}

const extra = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const manifest = JSON.parse(fs.readFileSync(MF, 'utf8'));
manifest.endpoints = manifest.endpoints || [];

let added = 0;
for (const [u, rec] of Object.entries(extra)) {
  const p = new URL(u, 'https://darazplay.life');
  const method = (rec.method || 'GET').toUpperCase();
  let body = rec.body || '';
  try { body = JSON.stringify(JSON.parse(body)); } catch {}

  const rel = p.pathname.replace(/^\/+/, '');
  const suffix = method === 'GET' ? '' : suffixFor(rec.reqBody || '');
  const dest = path.join(CAP, (rel + suffix).split('/').join(path.sep));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, body, 'utf8');

  const entry = {
    url: 'https://darazplay.life' + p.pathname + p.search,
    method,
    path: p.pathname,
    status: rec.status || 200,
    bytes: Buffer.byteLength(body),
    file: path.relative(CAP, dest).split(path.sep).join('/')
  };
  if (method !== 'GET') {
    entry.bodySha = sha1(rec.reqBody || '');
    entry.requestBody = rec.reqBody || '';
  }
  const i = manifest.endpoints.findIndex((e) => e.path === entry.path && (e.method || 'GET') === method);
  if (i >= 0) manifest.endpoints[i] = entry; else manifest.endpoints.push(entry);
  added++;
  console.log('OK', method, String(entry.bytes).padStart(8), entry.path);
}

fs.writeFileSync(MF, JSON.stringify(manifest, null, 2), 'utf8');
console.log('fixtures now:', manifest.endpoints.length);
