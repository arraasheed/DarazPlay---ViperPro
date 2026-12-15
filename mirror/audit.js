/**
 * audit.js — extract hard facts from the mirrored artifact set.
 *
 * Writes Gemini_Build_Packet/_audit/{bundle,css,dom,api,i18n,assets}.json and
 * prints a compact summary. Read-only.
 *
 *   node audit.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SITE = path.join(ROOT, 'site');
const H5 = path.join(SITE, 'cdn', 'img.d4040p.com', 'dp', 'h5');
const OUT = path.join(ROOT, '..', 'Gemini_Build_Packet', '_audit');
fs.mkdirSync(OUT, { recursive: true });

const audit = {};

/* ---------------------------------------------------------------- bundle */
const jsFiles = fs.existsSync(H5) ? fs.readdirSync(H5).filter((f) => f.endsWith('.js')) : [];
const sizes = jsFiles.map((f) => ({ f, b: fs.statSync(path.join(H5, f)).size })).sort((a, b) => b.b - a.b);
const main = jsFiles.find((f) => f.startsWith('main.'));
const runtime = jsFiles.find((f) => f.startsWith('runtime.'));
const mainText = main ? fs.readFileSync(path.join(H5, main), 'utf8') : '';
const rtText = runtime ? fs.readFileSync(path.join(H5, runtime), 'utf8') : '';

const chunkIds = new Set();
{
  const i = rtText.indexOf('a.u=');
  const m = i >= 0 ? rtText.slice(i).match(/\{([^{}]+)\}/) : null;
  if (m) for (const pair of m[1].split(',')) chunkIds.add(pair.split(':')[0].replace(/"/g, ''));
}

const cssVarInMain = new Set([...(mainText.matchAll(/--[a-z0-9-]{3,}/gi) || [])].map((m) => m[0]));

audit.bundle = {
  files: sizes.length,
  totalBytes: sizes.reduce((s, x) => s + x.b, 0),
  main: main || null,
  runtime: runtime || null,
  chunkCount: chunkIds.size,
  chunkFilesDownloaded: jsFiles.length,
  top: sizes.slice(0, 12),
  angularVersion: (mainText.match(/21\.\d+\.\d+/) || [])[0] || null,
  standaloneSignals: /signal\(|computed\(|effect\(/.test(mainText),
  hydration: /provideClientHydration|ng-server-context/.test(mainText),
  pwa: /ngsw|serviceWorker|manifest\.webmanifest/.test(mainText),
  cssVarsReferencedInJs: [...cssVarInMain].length
};

/* ------------------------------------------------------------------- css */
const cssFiles = ['styles-desktop.css', 'styles-mobile.css'].map((f) => path.join(SITE, f)).filter(fs.existsSync);
const css = {};
for (const f of cssFiles) {
  const t = fs.readFileSync(f, 'utf8');
  const vars = new Set([...(t.matchAll(/--[a-z0-9-]{2,}/gi) || [])].map((m) => m[0]));
  const brand = [...vars].filter((v) => /^--(brand|theme|primary|secondary|accent|bg|text|btn|header|footer)/i.test(v));
  css[path.basename(f)] = {
    bytes: t.length,
    customProperties: vars.size,
    brandLike: brand.length,
    selectors: (t.match(/\}/g) || []).length,
    mediaQueries: (t.match(/@media/g) || []).length,
    keyframes: (t.match(/@keyframes/g) || []).length,
    sampleBrand: brand.slice(0, 40),
    sampleAll: [...vars].slice(0, 60)
  };
}
audit.css = css;

/* ------------------------------------------------------------------- dom */
let dom = null;
const snap = path.join(SITE, 'pages', 'bd_bn.html');
if (fs.existsSync(snap)) {
  const h = fs.readFileSync(snap, 'utf8');
  const tags = new Set([...(h.matchAll(/<([a-z][a-z0-9-]*)[\s>]/gi) || [])].map((m) => m[1].toLowerCase()));
  const classes = new Set();
  for (const m of h.matchAll(/class="([^"]+)"/g)) for (const c of m[1].split(/\s+/)) if (c) classes.add(c);
  const mcd = [...tags].filter((t) => t.startsWith('mcd-')).sort();
  dom = {
    bytes: h.length,
    elements: (h.match(/<[a-z]/gi) || []).length,
    uniqueTags: tags.size,
    components: mcd.length,
    componentList: mcd,
    classes: classes.size,
    sampleClasses: [...classes].slice(0, 60),
    images: (h.match(/<img\b/gi) || []).length
  };
}
audit.dom = dom;

/* ------------------------------------------------------------------- api */
const mf = path.join(ROOT, 'capture', 'manifest.json');
if (fs.existsSync(mf)) {
  const m = JSON.parse(fs.readFileSync(mf, 'utf8'));
  const eps = (m.endpoints || []).map((e) => {
    let shape = null;
    try {
      const p = path.join(ROOT, 'capture', e.file);
      const j = JSON.parse(fs.readFileSync(p, 'utf8'));
      const d = j.data !== undefined ? j.data : j;
      shape = {
        topKeys: j && typeof j === 'object' ? Object.keys(j).slice(0, 8) : [],
        dataType: Array.isArray(d) ? 'array' : typeof d,
        dataKeys: d && typeof d === 'object' && !Array.isArray(d) ? Object.keys(d).slice(0, 14) : [],
        arrayLens: d && typeof d === 'object' && !Array.isArray(d)
          ? Object.fromEntries(Object.entries(d).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.length]))
          : (Array.isArray(d) ? { root: d.length } : {})
      };
    } catch {}
    return { method: e.method || 'GET', path: e.path, bytes: e.bytes, status: e.status, shape };
  });
  audit.api = { count: eps.length, endpoints: eps, i18n: m.i18n || null };
}

/* ------------------------------------------------------------------ i18n */
const i18nDir = path.join(ROOT, 'capture', 'i18n');
if (fs.existsSync(i18nDir)) {
  const out = {};
  for (const f of fs.readdirSync(i18nDir).filter((x) => x.endsWith('.json'))) {
    try {
      const j = JSON.parse(fs.readFileSync(path.join(i18nDir, f), 'utf8'));
      const flat = (o, p = '', acc = []) => {
        for (const [k, v] of Object.entries(o)) {
          if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, p ? p + '.' + k : k, acc);
          else acc.push(p ? p + '.' + k : k);
        }
        return acc;
      };
      const keys = flat(j);
      out[f] = { bytes: fs.statSync(path.join(i18nDir, f)).size, keys: keys.length, sample: keys.slice(0, 25) };
    } catch (e) { out[f] = { error: e.message }; }
  }
  audit.i18n = out;
}

/* ---------------------------------------------------------------- assets */
function walk(dir, base = dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, acc);
    else acc.push({ rel: path.relative(base, p).split(path.sep).join('/'), bytes: fs.statSync(p).size });
  }
  return acc;
}
const imgRoot = path.join(H5, 'assets');
const files = walk(imgRoot);
const byExt = {};
for (const f of files) {
  const ext = path.extname(f.rel).toLowerCase() || '(none)';
  byExt[ext] = byExt[ext] || { count: 0, bytes: 0 };
  byExt[ext].count++;
  byExt[ext].bytes += f.bytes;
}
audit.assets = {
  files: files.length,
  bytes: files.reduce((s, f) => s + f.bytes, 0),
  byExt,
  largest: files.sort((a, b) => b.bytes - a.bytes).slice(0, 15)
};

for (const [k, v] of Object.entries(audit)) {
  fs.writeFileSync(path.join(OUT, k + '.json'), JSON.stringify(v, null, 2), 'utf8');
}

/* --------------------------------------------------------------- summary */
console.log('== bundle ==');
console.log('js files', audit.bundle.files, 'bytes', (audit.bundle.totalBytes / 1048576).toFixed(2) + ' MB');
console.log('angular', audit.bundle.angularVersion, '| chunks in map', audit.bundle.chunkCount, '| downloaded', audit.bundle.chunkFilesDownloaded);
console.log('hydration', audit.bundle.hydration, '| pwa', audit.bundle.pwa, '| signals', audit.bundle.standaloneSignals);
console.log('== css ==');
for (const [k, v] of Object.entries(css)) console.log(k, v.bytes + 'B', 'vars', v.customProperties, 'brandLike', v.brandLike, 'selectors', v.selectors);
console.log('== dom ==');
if (dom) console.log('elements', dom.elements, 'components', dom.components, 'classes', dom.classes, 'imgs', dom.images);
console.log('== api ==');
if (audit.api) for (const e of audit.api.endpoints) console.log(e.method.padEnd(4), String(e.bytes).padStart(8), e.path);
console.log('== i18n ==');
for (const [k, v] of Object.entries(audit.i18n || {})) console.log(k, v.keys + ' keys', v.bytes + 'B');
console.log('== assets ==');
console.log(audit.assets.files, 'files', (audit.assets.bytes / 1048576).toFixed(2) + ' MB');
console.log(Object.entries(audit.assets.byExt).map(([e, v]) => e + ':' + v.count).join(' '));
console.log('\nwrote', OUT);
