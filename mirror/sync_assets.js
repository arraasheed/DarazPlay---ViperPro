/**
 * sync_assets.js — download every asset referenced by mirrored HTML/CSS that is
 * still missing from site/cdn. Safe to re-run; existing files are skipped.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const SITE = path.join(__dirname, 'site');
const CDN = path.join(SITE, 'cdn');
const REPORT = path.join(__dirname, 'sync-report.json');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function localPath(u) {
  if (u.startsWith('/cdn/')) return path.join(CDN, u.slice(5).split('/').join(path.sep));
  if (/^https?:\/\/img\.d4040p\.com\//.test(u)) return path.join(CDN, 'img.d4040p.com', u.replace(/^https?:\/\/img\.d4040p\.com\//, '').split('/').join(path.sep));
  if (/^https?:\/\/darazplay\.life\//.test(u)) return path.join(CDN, 'darazplay.life', u.replace(/^https?:\/\/darazplay\.life\//, '').split('/').join(path.sep));
  if (u.startsWith('/assets/') || u.startsWith('/fonts/') || u.startsWith('/BDT/')) return path.join(CDN, 'darazplay.life', u.slice(1).split('/').join(path.sep));
  return null;
}

function fetchUrl(u) {
  // root-relative assets live on darazplay.life
  if (u.startsWith('/')) return 'https://darazplay.life' + u;
  return u;
}

function curl(url, dest) {
  return new Promise((resolve) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const args = [
      '-sS', '-L', '--compressed', '--max-time', '60',
      '-A', UA,
      '-H', 'Accept: image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      '-H', 'Referer: https://darazplay.life/bd/bn',
      '-o', dest,
      '-w', '%{http_code} %{size_download}',
      url
    ];
    execFile('curl.exe', args, { windowsHide: true }, (err, stdout) => {
      if (err) return resolve({ ok: false, err: String(err.message || err) });
      const [code, size] = String(stdout).trim().split(/\s+/);
      resolve({ ok: code === '200' && Number(size) > 0, code, size: Number(size) });
    });
  });
}

(async () => {
  // re-scan first
  require('./scan_assets.js');
  let missing = [];
  try { missing = JSON.parse(fs.readFileSync(path.join(__dirname, 'missing-assets.json'), 'utf8')); } catch {}
  missing = missing.filter((m) => !/\.js(\?|$)/i.test(m.u));
  const report = { downloaded: [], failed: [], skipped: [] };
  console.log('to download:', missing.length);

  for (const m of missing) {
    const dest = localPath(m.u);
    if (!dest) { report.skipped.push(m.u); continue; }
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { report.skipped.push(m.u); continue; }
    const url = fetchUrl(m.u);
    let r = await curl(url, dest);
    if (!r.ok) {
      // one retry without compression (some CDNs mishandle it)
      r = await curl(url, dest);
    }
    if (r.ok) {
      report.downloaded.push({ u: m.u, bytes: r.size });
      console.log('OK ', r.size, m.u);
    } else {
      try { fs.unlinkSync(dest); } catch {}
      report.failed.push({ u: m.u, code: r.code || null, err: r.err || null });
      console.log('FAIL', r.code || r.err, m.u);
    }
  }

  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log('\ndownloaded:', report.downloaded.length, 'failed:', report.failed.length, 'skipped:', report.skipped.length);
})();
