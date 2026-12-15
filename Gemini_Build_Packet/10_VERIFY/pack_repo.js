#!/usr/bin/env node
/**
 * pack_repo.js — turn a local Laravel/SPA repo into ONE portable "evidence pack"
 * that Gemini (AI Studio / web chat) can read without importing the repo.
 *
 * Usage:
 *   node pack_repo.js <repo-root> <slug> [--max-kb=140] [--focus=all|backend|frontend]
 *
 * Output:
 *   backend_analysis/pack-<slug>.md   (sections + manifest + sha256)
 *   backend_analysis/pack-<slug>.json (same data, structured)
 *
 * Rules:
 *  - READ ONLY. Never writes inside the repo, never runs composer/artisan/npm.
 *  - Skips vendor/, node_modules/, .git/, storage/, dist/, build caches.
 *  - NEVER reads .env; only .env.example KEY names (values stripped).
 *  - Deterministic: same repo -> same pack (sorted paths).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const args = process.argv.slice(2);
const root = args[0];
const slug = args[1];
const opt = (name, def) => {
  const hit = args.find((a) => a.startsWith('--' + name + '='));
  return hit ? hit.split('=').slice(1).join('=') : def;
};
const MAX_KB = Math.max(20, parseInt(opt('max-kb', '140'), 10) || 140);
const FOCUS = opt('focus', 'all');

if (!root || !slug) {
  console.error('Usage: node pack_repo.js <repo-root> <slug> [--max-kb=140] [--focus=all|backend|frontend]');
  process.exit(1);
}
if (!fs.existsSync(root)) {
  console.error('Repo not found: ' + root);
  process.exit(1);
}

const SKIP_DIRS = new Set([
  'vendor', 'node_modules', '.git', '.idea', '.vscode', 'storage', 'dist',
  '.next', '.nuxt', 'coverage', 'tmp', 'cache', '.cache', 'bower_components'
]);
const SKIP_FILE = /\.(png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|mp4|webm|zip|rar|7z|exe|dll|so|dylib|map|min\.js|min\.css)$/i;

const files = [];
function walk(dir, rel, depth) {
  if (depth > 6) return;
  let ents;
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  ents.sort((a, b) => a.name.localeCompare(b.name));
  for (const e of ents) {
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), r, depth + 1);
    } else {
      if (!SKIP_FILE.test(e.name) && e.name !== '.env.example') files.push(r);
    }
  }
}
walk(root, '', 0);

const read = (rel, max = 200000) => {
  try {
    const buf = fs.readFileSync(path.join(root, rel));
    return buf.slice(0, max).toString('utf8').replace(/^\uFEFF/, '');
  } catch { return ''; }
};
const exists = (rel) => fs.existsSync(path.join(root, rel));
const byRe = (re) => files.filter((f) => re.test(f));
const firstLines = (text, n) => text.split(/\r?\n/).slice(0, n).join('\n');

function jsonDeps(rel) {
  if (!exists(rel)) return '';
  try {
    const j = JSON.parse(read(rel));
    const d = Object.assign({}, j.dependencies, j.devDependencies);
    const keep = Object.keys(d).filter((k) => !/^(laravel-mix|vite|sass|postcss|autoprefixer|tailwindcss|axios)$/.test(k));
    return keep.sort().map((k) => `${k}@${d[k]}`).join(', ');
  } catch { return '(unreadable)'; }
}

// ---------- sections ----------
const S = [];
const add = (title, body, priority = 5) => {
  if (body && body.trim()) S.push({ title, body: body.trim(), priority });
};

const meta = [];
meta.push('slug: ' + slug);
meta.push('root: ' + path.basename(root));
meta.push('focus: ' + FOCUS);
meta.push('files_scanned: ' + files.length);
if (exists('composer.json')) {
  try {
    const c = JSON.parse(read('composer.json'));
    meta.push('php: ' + ((c.require && c.require.php) || 'ABSENT'));
    meta.push('laravel: ' + ((c.require && (c.require['laravel/framework'] || c.require['laravel/lumen-framework'])) || 'ABSENT'));
    const pkgs = Object.keys(c.require || {}).filter((k) => /jwt|sanctum|passport|filament|permission|modules|stripe|socialite|2fa/i.test(k));
    if (pkgs.length) meta.push('key_packages: ' + pkgs.map((k) => `${k}@${c.require[k]}`).join(', '));
  } catch { meta.push('composer.json: unreadable'); }
}
if (exists('package.json')) meta.push('node_deps: ' + jsonDeps('package.json').slice(0, 700));
add('1. Manifest', meta.join('\n'), 1);

// tree (backend-relevant top dirs only)
const top = {};
files.forEach((f) => {
  const p = f.split('/');
  if (p.length > 1) top[p[0]] = (top[p[0]] || 0) + 1;
});
add('2. Top-level inventory', Object.keys(top).sort().map((k) => `${k}/ (${top[k]} files)`).join('\n'), 2);

// routes
const routeFiles = byRe(/^routes\/.*\.php$|^routes\/.*\.php$/).slice(0, 40);
if (routeFiles.length) {
  const lines = [];
  for (const f of routeFiles) {
    const t = read(f);
    const rs = t.split(/\r?\n/).filter((l) => /Route::(get|post|put|patch|delete|any|match|group|middleware|prefix|name)\b/.test(l));
    lines.push(`--- ${f} (${rs.length} route lines) ---`);
    lines.push(firstLines(rs.join('\n'), 140));
  }
  add('3. Routes (excerpt)', lines.join('\n'), 1);
}

// migrations
const mig = byRe(/^database\/migrations\/.*\.php$/);
if (mig.length) {
  const lines = [`count: ${mig.length}`];
  for (const f of mig.slice(0, 160)) {
    const t = read(f, 60000);
    const tbl = (t.match(/Schema::(?:create|table)\s*\(\s*['"]([^'"]+)['"]/g) || []).map((x) => x.replace(/.*['"]/, '').replace(/['"]$/, ''));
    const cols = (t.match(/\$table->[a-zA-Z_]+\s*\(\s*['"]([^'"]+)['"]/g) || []).map((x) => x.replace(/.*['"]/, '').replace(/['"]$/, ''));
    lines.push(`${path.basename(f)} :: ${[...new Set(tbl)].join(',') || '?'} :: ${[...new Set(cols)].join(', ')}`);
  }
  add('4. Migrations (table :: columns)', lines.join('\n'), 1);
}

// models
const models = byRe(/^app\/(Models|Entities)\/.*\.php$/);
if (models.length) {
  const lines = [`count: ${models.length}`];
  for (const f of models.slice(0, 120)) {
    const t = read(f, 60000);
    const cls = (t.match(/class\s+(\w+)/) || [])[1] || path.basename(f, '.php');
    const table = (t.match(/\$table\s*=\s*['"]([^'"]+)['"]/) || [])[1] || '';
    const fill = (t.match(/\$fillable\s*=\s*\[([\s\S]*?)\]/) || [])[1] || '';
    const cols = (fill.match(/['"]([^'"]+)['"]/g) || []).map((x) => x.slice(1, -1));
    const rels = (t.match(/public function\s+(\w+)\s*\([^)]*\)\s*:\s*(BelongsTo|HasMany|HasOne|BelongsToMany|Morph\w+)/g) || [])
      .map((x) => x.replace(/public function\s+/, '').replace(/\s*\([^)]*\)\s*:\s*/, ' -> '));
    lines.push(`${cls} [${table}] fillable(${cols.length}): ${cols.join(', ')}${rels.length ? ' | rel: ' + rels.join(', ') : ''}`);
  }
  add('5. Models (table/fillable/relations)', lines.join('\n'), 1);
}

// controllers
const ctrls = byRe(/^app\/Http\/Controllers\/.*\.php$/);
if (ctrls.length) {
  const lines = [`count: ${ctrls.length}`];
  for (const f of ctrls.slice(0, 120)) {
    const t = read(f, 90000);
    const cls = (t.match(/class\s+(\w+)/) || [])[1] || path.basename(f, '.php');
    const fns = (t.match(/public function\s+(\w+)\s*\(([^)]*)\)/g) || [])
      .filter((x) => !/__construct|middleware/.test(x))
      .map((x) => x.replace(/public function\s+/, '').replace(/\s+/g, ' '));
    lines.push(`${cls}(${fns.length}): ${fns.slice(0, 40).join(' | ')}${fns.length > 40 ? ' | …' : ''}`);
  }
  add('6. Controllers (public methods)', lines.join('\n'), 2);
}

// services / traits / jobs / events
const svc = files.filter((f) => /^app\/(Services|Traits|Jobs|Events|Helpers)\//.test(f));
if (svc.length) add('7. Services/Traits/Jobs/Events', svc.slice(0, 160).join('\n'), 3);

// sql dumps
const sqls = files.filter((f) => /\.sql$/i.test(f) && !/vendor|node_modules/.test(f));
if (sqls.length) {
  const lines = [];
  for (const f of sqls.slice(0, 6)) {
    const t = read(f, 4 * 1024 * 1024);
    const tables = [...t.matchAll(/CREATE TABLE\s+`?([\w]+)`?\s*\(/gi)].map((m) => m[1]);
    lines.push(`${f}: ${tables.length} tables`);
    lines.push(tables.slice(0, 120).join(', '));
  }
  add('8. SQL dumps (table names)', lines.join('\n'), 2);
}

// config / services / env keys
const cfg = [];
if (exists('.env.example')) {
  const keys = read('.env.example').split(/\r?\n/).map((l) => l.split('=')[0].trim()).filter((k) => k && !k.startsWith('#'));
  cfg.push('env_keys: ' + keys.slice(0, 120).join(', '));
}
const serviceCfg = byRe(/^config\/.*\.php$/).slice(0, 30);
if (serviceCfg.length) cfg.push('config_files: ' + serviceCfg.join(', '));
if (cfg.length) add('9. Config surface (values stripped)', cfg.join('\n'), 2);

// frontend
const vue = byRe(/\.vue$/);
const tsx = byRe(/\.(tsx?|jsx?)$/).filter((f) => /^(resources|src|public)\//.test(f) && !/public\/(back|vendor|build)/.test(f));
if (FOCUS !== 'backend') {
  const lines = [];
  if (vue.length) lines.push('vue_components(' + vue.length + '): ' + vue.slice(0, 60).join(', '));
  if (tsx.length) lines.push('js_ts(' + tsx.length + '): ' + tsx.slice(0, 60).join(', '));
  const pages = files.filter((f) => /^(resources\/js\/Pages|src\/views|src\/pages)\//.test(f)).slice(0, 80);
  if (pages.length) lines.push('pages: ' + pages.join(', '));
  add('10. Frontend surface', lines.join('\n'), 3);
}

// readme
if (exists('README.md')) add('11. README (first 120 lines)', firstLines(read('README.md', 40000), 120), 4);

// ---------- assemble under budget ----------
S.sort((a, b) => a.priority - b.priority || a.title.localeCompare(b.title));
const header = `# Evidence Pack — ${slug}\n\n` +
  `> Generated by pack_repo.js (read-only). Use this INSTEAD of importing the repo.\n` +
  `> Read every section; answer only from this file. Write ABSENT/UNKNOWN where missing.\n` +
  `> Budget: ${MAX_KB} KB · focus: ${FOCUS}\n\n`;

let out = header;
const budget = MAX_KB * 1024;
const omitted = [];
for (const sec of S) {
  const chunk = `\n## ${sec.title}\n\n\`\`\`\n${sec.body}\n\`\`\`\n`;
  if (out.length + chunk.length > budget) {
    const room = budget - out.length - 120;
    if (room > 800) {
      out += `\n## ${sec.title} (truncated)\n\n\`\`\`\n${sec.body.slice(0, room)}\n… [truncated]\n\`\`\`\n`;
    } else {
      omitted.push(sec.title);
    }
  } else {
    out += chunk;
  }
}
if (omitted.length) out += `\n## Omitted sections (budget)\n\n${omitted.join(', ')}\n`;

const hash = crypto.createHash('sha256').update(out).digest('hex');
const manifest = `\n## Pack manifest\n\n- sha256: \`${hash}\`\n- files_scanned: ${files.length}\n- sections: ${S.length}\n- bytes: ${Buffer.byteLength(out, 'utf8')}\n`;

const outDir = path.resolve(__dirname, '..', '..', 'backend_analysis');
fs.mkdirSync(outDir, { recursive: true });
const mdPath = path.join(outDir, `pack-${slug}.md`);
fs.writeFileSync(mdPath, out + manifest, 'utf8');
fs.writeFileSync(path.join(outDir, `pack-${slug}.json`), JSON.stringify({
  slug, root: path.resolve(root), files: files.length, focus: FOCUS,
  sections: S.map((s) => ({ title: s.title, chars: s.body.length, priority: s.priority })),
  omitted, sha256: hash, bytes: Buffer.byteLength(out, 'utf8')
}, null, 2), 'utf8');

console.log('pack:', mdPath);
console.log('files:', files.length, '| sections:', S.length, '| KB:', (Buffer.byteLength(out, 'utf8') / 1024).toFixed(1));
console.log('sha256:', hash);
console.log('omitted:', omitted.length ? omitted.join(', ') : 'none');
