/**
 * inspect_laravel.js — quick, read-only inventory of a Laravel codebase.
 *
 * It does NOT run the app, touch the DB, or need composer install.
 * Use it to produce evidence for 19_BACKEND_COMPARISON_TEMPLATE.md.
 *
 * Usage:
 *   node Gemini_Build_Packet/10_VERIFY/inspect_laravel.js "C:\path\to\laravel"
 *
 * Output:
 *   backend_analysis/<folder-name>.json
 *   backend_analysis/<folder-name>.md
 *
 * Safety: reads files only; skips vendor, node_modules, storage, .git.
 */
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
if (!root || !fs.existsSync(root)) {
  console.error('Usage: node inspect_laravel.js <laravel-project-folder>');
  process.exit(1);
}

const SKIP = new Set(['vendor', 'node_modules', 'storage', '.git', 'bootstrap/cache', 'public/build']);
const TEXT_EXT = new Set(['.php', '.json', '.env', '.example', '.md', '.yml', '.yaml', '.xml', '.js', '.ts', '.blade.php']);
const MAX = 2 * 1024 * 1024;

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(root, full).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      if (SKIP.has(entry.name) || SKIP.has(rel)) continue;
      walk(full);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (TEXT_EXT.has(ext) || entry.name === '.env.example' || entry.name === 'composer.json') {
        const st = fs.statSync(full);
        if (st.size <= MAX) files.push({ full, rel, size: st.size });
      }
    }
  }
}
walk(root);

const read = (rel) => {
  try { return fs.readFileSync(path.join(root, rel), 'utf8').replace(/^\uFEFF/, ''); } catch { return ''; }
};
const has = (rel) => fs.existsSync(path.join(root, rel));

let composer = {};
try { composer = JSON.parse(read('composer.json') || '{}'); } catch (_) {}

const all = files.map((f) => ({ ...f, text: read(f.rel) }));
const grep = (re) => all.filter((f) => re.test(f.text)).map((f) => f.rel);

const routes = [];
for (const f of all.filter((x) => x.rel.startsWith('routes/') && x.rel.endsWith('.php'))) {
  const lines = f.text.split(/\r?\n/);
  lines.forEach((line, i) => {
    const m = line.match(/Route::(get|post|put|patch|delete|any|resource|apiResource)\s*\(\s*['"]([^'"]+)['"]/i);
    if (m) routes.push({ method: m[1].toUpperCase(), path: m[2], file: f.rel, line: i + 1 });
  });
}

const tables = [];
for (const f of all.filter((x) => x.rel.includes('database/migrations'))) {
  const re = /Schema::create\s*\(\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(f.text))) tables.push({ table: m[1], file: f.rel });
}

const models = [];
for (const f of all.filter((x) => x.rel.startsWith('app/Models/') && x.rel.endsWith('.php'))) {
  models.push({
    class: path.basename(f.rel, '.php'),
    file: f.rel,
    table: (f.text.match(/\$table\s*=\s*['"]([^'"]+)['"]/) || [])[1] || null,
    fillable: /protected\s+\$fillable/.test(f.text),
    casts: /protected\s+\$casts/.test(f.text)
  });
}

const features = {
  sanctum: has('config/sanctum.php') || JSON.stringify(composer).includes('sanctum'),
  passport: has('config/passport.php') || JSON.stringify(composer).includes('passport'),
  jwt: JSON.stringify(composer).includes('tymon/jwt') || JSON.stringify(composer).includes('jwt-auth'),
  wallet: grep(/wallet|balance/i).length > 0,
  ledger: grep(/ledger|wallet_transactions|transactions/i).length > 0,
  deposit: grep(/deposit/i).length > 0,
  withdraw: grep(/withdraw/i).length > 0,
  kyc: grep(/kyc|nid|verification/i).length > 0,
  gameLaunch: grep(/game.*launch|launch.*game|provider.*token/i).length > 0,
  callback: grep(/callback|webhook|postback/i).length > 0,
  queue: grep(/ShouldQueue|dispatch\(|Queue::/i).length > 0,
  scheduler: has('routes/console.php') || grep(/Schedule::/i).length > 0,
  admin: grep(/admin/i).length > 0,
  tests: files.some((f) => f.rel.startsWith('tests/'))
};

const domains = new Set();
const domainRe = /https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi;
for (const f of all.filter((x) => x.text.includes('http'))) {
  let m;
  while ((m = domainRe.exec(f.text))) {
    const d = m[1].toLowerCase();
    if (/^(localhost|127\.0\.0\.1|schema\.org|w3\.org|laravel\.com|php\.net|github\.com|npmjs\.com|packagist\.org)$/.test(d)) continue;
    domains.add(d);
  }
}

const envKeys = [];
for (const key of ['APP_ENV', 'APP_URL', 'DB_CONNECTION', 'DB_HOST', 'DB_DATABASE', 'CACHE_DRIVER', 'QUEUE_CONNECTION', 'SESSION_DRIVER', 'FILESYSTEM_DISK', 'MAIL_MAILER']) {
  const re = new RegExp('^' + key + '=(.*)$', 'm');
  const m = read('.env.example').match(re);
  envKeys.push({ key, value: m ? m[1].replace(/(KEY|SECRET|PASSWORD|TOKEN).*/i, '***') : null });
}

const out = {
  generatedAt: new Date().toISOString(),
  root: path.resolve(root),
  name: path.basename(path.resolve(root)),
  composer: {
    name: composer.name || null,
    require: composer.require || {},
    requireDev: composer['require-dev'] || {},
    scripts: Object.keys(composer.scripts || {})
  },
  files: files.length,
  routes,
  tables: [...new Map(tables.map((t) => [t.table, t])).values()],
  models,
  features,
  domains: [...domains].sort(),
  envKeys,
  keyFiles: {
    authConfig: has('config/auth.php'),
    dbMigrations: has('database/migrations'),
    seeders: has('database/seeders'),
    tests: has('tests'),
    docker: has('docker-compose.yml') || has('Dockerfile'),
    readme: has('README.md')
  }
};

const outDir = path.join(path.resolve('.'), 'backend_analysis');
fs.mkdirSync(outDir, { recursive: true });
const base = out.name.replace(/[^a-z0-9._-]+/gi, '-');
fs.writeFileSync(path.join(outDir, base + '.json'), JSON.stringify(out, null, 2), 'utf8');

const md = [
  `# Backend inventory — ${out.name}`,
  '',
  `Generated: ${out.generatedAt}`,
  `Root: \`${out.root}\``,
  '',
  '## Composer',
  '```json',
  JSON.stringify(out.composer, null, 2),
  '```',
  '',
  '## Features (keyword evidence only — verify manually)',
  ...Object.entries(out.features).map(([k, v]) => `- ${v ? '✅' : '❌'} ${k}`),
  '',
  `## Routes (${out.routes.length})`,
  '| Method | Path | File:Line |',
  '|---|---|---|',
  ...out.routes.map((r) => `| ${r.method} | \`${r.path}\` | ${r.file}:${r.line} |`),
  '',
  `## Tables (${out.tables.length})`,
  ...out.tables.map((t) => `- \`${t.table}\` — ${t.file}`),
  '',
  `## Models (${out.models.length})`,
  '| Class | Table | Fillable | Casts |',
  '|---|---|---|---|',
  ...out.models.map((m) => `| ${m.class} | ${m.table || '—'} | ${m.fillable ? '✅' : '❌'} | ${m.casts ? '✅' : '❌'} |`),
  '',
  '## External domains found',
  ...out.domains.map((d) => `- \`${d}\``),
  '',
  '## .env keys (values redacted)',
  ...out.envKeys.map((e) => `- \`${e.key}\` = ${e.value === null ? '(missing)' : '`' + e.value + '`'}`),
  ''
].join('\n');

fs.writeFileSync(path.join(outDir, base + '.md'), md, 'utf8');
console.log('Wrote', path.join(outDir, base + '.json'));
console.log('Wrote', path.join(outDir, base + '.md'));
console.log('Summary:', {
  routes: out.routes.length,
  tables: out.tables.length,
  models: out.models.length,
  domains: out.domains.length,
  features: Object.entries(out.features).filter(([, v]) => v).map(([k]) => k)
});
