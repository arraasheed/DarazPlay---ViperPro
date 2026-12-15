#!/usr/bin/env node
/**
 * analyze_backend.js — static, read-only inventory of a PHP/Laravel casino codebase.
 *
 * It NEVER runs the application, never connects to a DB, and never executes project code.
 *
 * Usage:
 *   node backend_analysis/analyze_backend.js "D:\path\to\project"
 *   node backend_analysis/analyze_backend.js "D:\path\to\project" --name viperpro
 *
 * Output:
 *   backend_analysis/<name>.json   machine-readable evidence
 *   backend_analysis/<name>.md     human-readable inventory
 */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const root = args.find((a) => !a.startsWith('--'));
if (!root || !fs.existsSync(root)) {
  console.error('Usage: node analyze_backend.js <project-root> [--name <slug>]');
  process.exit(1);
}
const nameFlag = args.indexOf('--name');
const name = nameFlag >= 0 && args[nameFlag + 1]
  ? args[nameFlag + 1]
  : path.basename(path.resolve(root)).replace(/[^\w.-]+/g, '-').toLowerCase();

const OUT = path.resolve(__dirname);
const SKIP_DIRS = new Set(['vendor', 'node_modules', '.git', 'storage', '.idea', '.vscode', '__MACOSX', 'public', 'PTWebSocket']);
const TEXT_EXT = new Set(['.php', '.json', '.env', '.example', '.md', '.yml', '.yaml', '.xml', '.js', '.ts', '.vue', '.sql', '.blade.php', '.htaccess']);
const MAX_FILE = 4 * 1024 * 1024;
const MAX_SCAN = 12000;

const files = [];
const priority = ['app', 'routes', 'database', 'config', 'resources', 'tests', 'lang', 'sql', 'addons'];
const seenDirs = new Set();
function walk(dir) {
  const abs = path.resolve(dir);
  if (seenDirs.has(abs)) return;
  seenDirs.add(abs);
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    const rel = path.relative(root, full).replace(/\\/g, '/');
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name) || SKIP_DIRS.has(rel)) continue;
      walk(full);
    } else if (e.isFile()) {
      const ext = path.extname(e.name).toLowerCase();
      if (!TEXT_EXT.has(ext) && e.name !== '.env' && e.name !== '.env.example' && e.name !== '.htaccess') continue;
      let st; try { st = fs.statSync(full); } catch { continue; }
      if (st.size > MAX_FILE) continue;
      files.push({ full, rel, size: st.size, ext });
      if (files.length >= MAX_SCAN) return;
    }
  }
}
for (const d of priority) if (fs.existsSync(path.join(root, d)) && fs.statSync(path.join(root, d)).isDirectory()) walk(path.join(root, d));
walk(root);
files.sort((a, b) => a.rel.localeCompare(b.rel));

const read = (rel) => {
  try { return fs.readFileSync(path.join(root, rel), 'utf8').replace(/^\uFEFF/, ''); } catch { return ''; }
};
const exists = (rel) => fs.existsSync(path.join(root, rel));
const toObj = (pairs) => Object.fromEntries(pairs);
const uniq = (arr) => [...new Set(arr)];

let composer = {};
try { composer = JSON.parse(read('composer.json') || '{}'); } catch {}

const fileByRel = new Map(files.map((f) => [f.rel, f]));
for (const f of files) f.text = read(f.rel);

/* ------------------------------------------------------------------ routes */
const ROUTE_RE = /Route::(get|post|put|patch|delete|options|any|match|resource|apiResource)\s*\(\s*(?:\[[^\]]*\]\s*,\s*)?['"]([^'"]+)['"]/gi;
const INCLUDE_RE = /include(?:_once)?\s*\(\s*__DIR__\s*\.\s*['"]\/([^'"]+)['"]\s*\)/gi;
const GROUP_FN_RE = /(?:Route::group\s*\(\s*\[([^\]]*)\]\s*,\s*function\s*\([^)]*\)\s*(?:use\s*\([^)]*\))?\s*\{|->group\s*\(\s*function\s*\([^)]*\)\s*(?:use\s*\([^)]*\))?\s*\{)/gi;

function findMatchingBrace(text, openIdx) {
  let depth = 0;
  let quote = null;
  let lineComment = false;
  let blockComment = false;
  for (let i = openIdx; i < text.length; i++) {
    const c = text[i];
    const n = text[i + 1];
    if (lineComment) { if (c === '\n') lineComment = false; continue; }
    if (blockComment) { if (c === '*' && n === '/') { blockComment = false; i++; } continue; }
    if (quote) {
      if (c === '\\') { i++; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '/' && n === '/') { lineComment = true; i++; continue; }
    if (c === '/' && n === '*') { blockComment = true; i++; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '{') depth++;
    if (c === '}') { depth--; if (depth === 0) return i; }
  }
  return text.length - 1;
}

function blankOut(text, start, end) {
  return text.slice(0, start) + text.slice(start, end).replace(/[^\n]/g, ' ') + text.slice(end);
}

const routes = [];
const routeFilesSeen = new Set();

function processRouteText(text, fileRel, absFile, prefix, baseLine = 1) {
  // 1) nested groups: recurse, then blank them out
  let guard = 0;
  while (true) {
    GROUP_FN_RE.lastIndex = 0;
    const m = GROUP_FN_RE.exec(text);
    if (!m || guard++ > 200) break;
    const stmtStart = text.lastIndexOf(';', m.index) + 1;
    const chunk = text.slice(stmtStart, m.index);
    let p = '';
    const pm = chunk.match(/prefix\s*\(\s*['"]([^'"]+)['"]/i) || chunk.match(/['"]prefix['"]\s*=>\s*['"]([^'"]+)['"]/i);
    if (pm) p = pm[1];
    const open = text.indexOf('{', m.index);
    if (open < 0) break;
    const close = findMatchingBrace(text, open);
    const inner = text.slice(open + 1, close);
    const before = text.slice(0, open);
    const lineOffset = baseLine + (before.match(/\n/g) || []).length;
    processRouteText(inner, fileRel, absFile, (prefix.replace(/\/$/, '') + '/' + p).replace(/\/+/g, '/'), lineOffset);
    text = blankOut(text, open, close + 1);
  }

  // 2) includes at this level
  INCLUDE_RE.lastIndex = 0;
  let im;
  while ((im = INCLUDE_RE.exec(text))) {
    const incRel = im[1];
    const incAbs = path.resolve(path.dirname(absFile), incRel);
    const rel = path.relative(root, incAbs).replace(/\\/g, '/');
    if (routeFilesSeen.has(rel) || !fs.existsSync(incAbs)) continue;
    routeFilesSeen.add(rel);
    processRouteText(fs.readFileSync(incAbs, 'utf8').replace(/^\uFEFF/, ''), rel, incAbs, prefix, 1);
  }

  // 3) literal routes
  ROUTE_RE.lastIndex = 0;
  let rm;
  while ((rm = ROUTE_RE.exec(text))) {
    const method = rm[1].toUpperCase();
    let p = rm[2];
    const full = ('/' + prefix.replace(/^\/|\/$/g, '') + '/' + p.replace(/^\/|\/$/g, '')).replace(/\/+/g, '/') || '/';
    const line = baseLine + (text.slice(0, rm.index).match(/\n/g) || []).length;
    routes.push({ method, path: full, file: fileRel, line });
  }
}

for (const entry of ['routes/api.php', 'routes/web.php']) {
  if (!exists(entry)) continue;
  const abs = path.join(root, entry);
  routeFilesSeen.add(entry);
  const base = entry === 'routes/api.php' ? '/api' : '';
  processRouteText(fs.readFileSync(abs, 'utf8').replace(/^\uFEFF/, ''), entry, abs, base, 1);
}
// route files loaded from RouteServiceProvider or modules (not reachable by following includes)
for (const f of files.filter((x) => x.rel.startsWith('routes/groups/') && x.rel.endsWith('.php'))) {
  if (routeFilesSeen.has(f.rel)) continue;
  routeFilesSeen.add(f.rel);
  processRouteText(f.text, f.rel, f.full, '', 1);
}
const routesUniq = [...new Map(routes.map((r) => {
  const clean = r.path.length > 1 ? r.path.replace(/\/+$/, '') : r.path;
  return [`${r.method} ${clean}`, { ...r, path: clean }];
})).values()].sort((a, b) => a.path.localeCompare(b.path));

/* -------------------------------------------------------------- controllers */
function methodsIn(text) {
  const out = [];
  const re = /(?:public|protected|private)?\s*function\s+([A-Za-z_]\w*)\s*\(/g;
  let m;
  while ((m = re.exec(text))) out.push(m[1]);
  return uniq(out).filter((n) => !['__construct', '__invoke'].includes(n));
}
const controllers = [];
for (const f of files.filter((x) => /app\/Http\/Controllers\/.*\.php$/i.test(x.rel))) {
  controllers.push({
    class: path.basename(f.rel, '.php'),
    file: f.rel,
    methods: methodsIn(f.text),
    lines: f.text.split(/\r?\n/).length
  });
}

/* ------------------------------------------------------------------- models */
const models = [];
for (const f of files.filter((x) => /^app\/.*\.php$/i.test(x.rel))) {
  if (!/(extends\s+(Model|Authenticatable)|use\s+HasFactory)/.test(f.text)) continue;
  const cls = (f.text.match(/class\s+([A-Za-z_]\w*)/) || [])[1];
  if (!cls) continue;
  const table = (f.text.match(/\$table\s*=\s*['"]([^'"]+)['"]/) || [])[1] || null;
  const fillable = /protected\s+\$fillable/.test(f.text);
  const guarded = /protected\s+\$guarded/.test(f.text);
  const casts = /protected\s+\$casts/.test(f.text);
  const rels = [];
  const relRe = /\$this->(hasMany|hasOne|belongsTo|belongsToMany|morphMany|morphTo|hasManyThrough)\s*\(\s*([A-Za-z_\\]+)::class/g;
  let rm;
  while ((rm = relRe.exec(f.text))) rels.push(`${rm[1]}:${rm[2].split('\\').pop()}`);
  models.push({ class: cls, file: f.rel, table, fillable, guarded, casts, relations: uniq(rels) });
}

/* --------------------------------------------------------------- migrations */
const migrations = [];
for (const f of files.filter((x) => x.rel.startsWith('database/migrations/'))) {
  const text = f.text;
  const tableM = text.match(/Schema::(?:create|table)\s*\(\s*['"]([^'"]+)['"]/);
  const cols = [];
  const colRe = /\$table->(\w+)\s*\(\s*['"]([^'"]+)['"]/g;
  let cm;
  while ((cm = colRe.exec(text))) cols.push(`${cm[1]}:${cm[2]}`);
  migrations.push({ file: f.rel, table: tableM ? tableM[1] : null, columns: uniq(cols) });
}

/* ---------------------------------------------------------------- SQL dump */
const sqlTables = [];
for (const f of files.filter((x) => x.ext === '.sql')) {
  const text = f.text;
  const re = /CREATE TABLE\s+`?([\w]+)`?\s*\(([\s\S]*?)\)\s*ENGINE/gi;
  let m;
  while ((m = re.exec(text))) {
    const cols = [];
    const body = m[2];
    for (const line of body.split(/\r?\n/)) {
      const cm = line.match(/^\s*`([^`]+)`\s+([a-zA-Z]+)/);
      if (cm) cols.push(`${cm[2].toLowerCase()}:${cm[1]}`);
    }
    const fk = (body.match(/FOREIGN KEY/gi) || []).length;
    const idx = (body.match(/^\s*(UNIQUE\s+)?KEY\s+/gim) || []).length;
    sqlTables.push({ file: f.rel, table: m[1], columns: cols, foreignKeys: fk, indexes: idx });
  }
}

/* -------------------------------------------------------- jobs/commands/etc */
const jobs = files.filter((x) => /app\/Jobs\/.*\.php$/i.test(x.rel)).map((x) => x.rel);
const commands = files.filter((x) => /app\/Console\/Commands\/.*\.php$/i.test(x.rel)).map((x) => x.rel);
const schedule = [];
for (const f of files.filter((x) => /app\/Console\/Kernel\.php$/i.test(x.rel))) {
  f.text.split(/\r?\n/).forEach((l, i) => { if (/schedule\s*\(|->(command|call|job|everyMinute|daily|hourly|everyFiveMinutes)/.test(l)) schedule.push({ file: f.rel, line: i + 1, text: l.trim() }); });
}
const events = files.filter((x) => /app\/Events\/.*\.php$/i.test(x.rel)).map((x) => x.rel);
const listeners = files.filter((x) => /app\/Listeners\/.*\.php$/i.test(x.rel)).map((x) => x.rel);
const notifications = files.filter((x) => /app\/Notifications\/.*\.php$/i.test(x.rel)).map((x) => x.rel);

/* ---------------------------------------------------------- feature scanner */
const FEATURES = {
  auth: /Auth::|auth\(\)|login|register|password/i,
  jwt: /tymon|jwt|JWT/i,
  sanctum: /sanctum/i,
  twofa: /two.?factor|2fa|google2fa/i,
  wallet: /wallet|balance|saldo/i,
  ledger: /ledger|wallet_change|walletchange|transaction|historico|histórico/i,
  deposit: /deposit|deposito|depósito/i,
  withdraw: /withdraw|withdrawal|saque|sacar/i,
  kyc: /kyc|verification|verifica|document|selfie|nid|cpf/i,
  bonus: /bonus|bônus|rollover|wagering|turnover/i,
  affiliate: /affiliate|referral|indicacao|indicação|sub_?affiliate/i,
  vip: /\bvip\b/i,
  mission: /mission|missão|missao/i,
  spin: /spin|roleta|wheel/i,
  sports: /sport|sportsbook|odds|betradar|sportradar|lsports|pinnacle|api-football|apifootball/i,
  livecasino: /live\s*casino|livecasino|evolution|pragmatic|ezugi/i,
  gameLaunch: /launch|game_url|gameurl|startgame|game\/start|token/i,
  providers: /provider|provedor|slotegrator|softswiss|pgsoft|pg soft|jili|venix|salsa|vibra|evergame|worldslot|fivers/i,
  gateway: /gateway|gateways|payment|pagamento/i,
  pix: /\bpix\b/i,
  crypto: /crypto|coinbase|coinpayment|usdt|tron|btc/i,
  webhook: /webhook|callback|postback|notify/i,
  queue: /ShouldQueue|dispatch\(|Queue::/i,
  scheduler: /Schedule::|schedule\(/i,
  admin: /admin|filament|backend|painel/i,
  cms: /banner|promotion|promo|article|faq|page/i,
  tournament: /tournament|torneio|competition|race/i,
  chatbot: /chat|telegram|whatsapp|support/i,
  i18n: /locale|language|translation|lang\//i,
  bengali: /bengali|bangla|বাংলা|bn_BD|bn-BD/i
};

function scanFeature(re) {
  const hits = [];
  for (const f of files) {
    if (!/\.(php|json|js|ts|vue|sql)$/i.test(f.rel)) continue;
    if (f.size > 512 * 1024) continue;
    if (re.test(f.text)) {
      const m = f.text.match(re);
      hits.push({ file: f.rel, sample: (m ? m[0] : '').slice(0, 40) });
    }
  }
  return hits;
}

const features = {};
for (const [k, re] of Object.entries(FEATURES)) {
  const hits = scanFeature(re);
  features[k] = { count: hits.length, evidence: hits.slice(0, 25) };
}

/* ------------------------------------------------------------- integrations */
const integrationFiles = files.filter((x) => /(Traits\/(Providers|Gateways)|Services\/|Providers\/|Games\/)/i.test(x.rel)).map((x) => x.rel);
const providerNames = uniq(integrationFiles
  .map((r) => (r.match(/(?:Providers|Gateways)\/([A-Za-z0-9_]+)/) || [])[1])
  .filter(Boolean));

/* ---------------------------------------------------------------- env keys */
const envText = read('.env.example') || read('.env');
const envKeys = [];
for (const line of envText.split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) envKeys.push({ key: m[1], value: /KEY|SECRET|PASSWORD|TOKEN|PASS/i.test(m[1]) ? '***' : m[2].slice(0, 120) });
}

/* -------------------------------------------------------------- risk flags */
const risk = {
  eval: files.filter((f) => /\beval\s*\(/i.test(f.text)).map((f) => f.rel),
  base64: files.filter((f) => /base64_decode\s*\(/i.test(f.text)).map((f) => f.rel),
  gzinflate: files.filter((f) => /gzinflate|gzuncompress|str_rot13/i.test(f.text)).map((f) => f.rel),
  ioncube: files.filter((f) => /ionCube|ioncube/i.test(f.text)).map((f) => f.rel),
  hardcodedSecrets: files.filter((f) => /(api[_-]?key|secret|password)\s*[=:]\s*['"][^'"]{8,}/i.test(f.text) && !/\.env/i.test(f.rel)).map((f) => f.rel),
  externalDomains: uniq((files.map((f) => f.text).join('\n').match(/https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi) || [])
    .map((u) => u.replace(/^https?:\/\//i, '').toLowerCase())
    .filter((d) => !/^(localhost|127\.0\.0\.1|www\.w3\.org|schema\.org|laravel\.com|php\.net|github\.com|npmjs\.com|packagist\.org|google\.com|fonts\.googleapis\.com|cdnjs\.cloudflare\.com|jquery\.com|unpkg\.com|jsdelivr\.net)$/.test(d)))
};
risk.missingMigrations = migrations.length === 0 && sqlTables.length > 0;

/* ------------------------------------------------------------------- tests */
const tests = files.filter((x) => /^tests\//.test(x.rel)).map((x) => x.rel);

/* ------------------------------------------------------------------- views */
const bladeViews = files.filter((x) => x.rel.startsWith('resources/views/') && x.rel.endsWith('.blade.php')).map((x) => x.rel);
const vueFiles = files.filter((x) => x.ext === '.vue').map((x) => x.rel);

/* ---------------------------------------------------------------- framework */
const isLaravel = exists('artisan') && !!composer.require?.['laravel/framework'];
const framework = isLaravel
  ? `Laravel ${composer.require['laravel/framework']}`
  : (exists('package.json') ? 'Vue/JS (no Laravel backend)' : 'Unknown PHP/JS');

const summary = {
  generatedAt: new Date().toISOString(),
  name,
  root: path.resolve(root),
  framework,
  php: composer.require?.php || null,
  composer: {
    name: composer.name || null,
    description: composer.description || null,
    require: composer.require || {},
    requireDev: composer['require-dev'] || {}
  },
  counts: {
    files: files.length,
    php: files.filter((f) => f.ext === '.php').length,
    blade: bladeViews.length,
    vue: vueFiles.length,
    migrations: migrations.length,
    sqlDumps: files.filter((f) => f.ext === '.sql').length,
    controllers: controllers.length,
    models: models.length,
    routes: routesUniq.length,
    tests: tests.length
  },
  routes: routesUniq,
  controllers,
  models,
  migrations,
  sqlTables,
  jobs,
  commands,
  schedule,
  events,
  listeners,
  notifications,
  features,
  integrationFiles,
  providerNames,
  envKeys,
  risk,
  tests,
  views: { bladeSample: bladeViews.slice(0, 60), vueSample: vueFiles.slice(0, 60) }
};

fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify(summary, null, 2), 'utf8');

/* ---------------------------------------------------------------------- md */
const L = [];
L.push(`# Backend inventory — ${name}`, '');
L.push(`- Generated: ${summary.generatedAt}`);
L.push(`- Root: \`${summary.root}\``);
L.push(`- Framework: **${framework}**`);
L.push(`- PHP: \`${summary.php || 'n/a'}\``);
L.push(`- Files scanned: ${summary.counts.files} (PHP ${summary.counts.php})`);
L.push(`- Routes: ${summary.counts.routes} · Controllers: ${summary.counts.controllers} · Models: ${summary.counts.models} · Migrations: ${summary.counts.migrations} · SQL tables: ${sqlTables.length}`);
L.push('');
L.push('## Composer', '```json', JSON.stringify(summary.composer, null, 2), '```', '');
L.push('## Feature evidence (keyword scan — verify manually)', '');
L.push('| Feature | Files | Sample evidence |', '|---|---:|---|');
for (const [k, v] of Object.entries(features)) {
  L.push(`| ${k} | ${v.count} | ${v.evidence.slice(0, 3).map((e) => '`' + e.file + '`').join(', ') || '—'} |`);
}
L.push('');
L.push(`## Routes (${routesUniq.length})`, '', '| Method | Path | File:Line |', '|---|---|---|');
for (const r of routesUniq) L.push(`| ${r.method} | \`${r.path}\` | ${r.file}:${r.line} |`);
L.push('');
L.push(`## Controllers (${controllers.length})`, '', '| Class | Methods | File |', '|---|---|---|');
for (const c of controllers) L.push(`| ${c.class} | ${c.methods.join(', ') || '—'} | \`${c.file}\` |`);
L.push('');
L.push(`## Models (${models.length})`, '', '| Class | Table | Relations | File |', '|---|---|---|---|');
for (const m of models) L.push(`| ${m.class} | ${m.table || '—'} | ${m.relations.join(', ') || '—'} | \`${m.file}\` |`);
L.push('');
L.push(`## Migrations (${migrations.length})`, '', '| Table | Columns | File |', '|---|---|---|');
for (const m of migrations) L.push(`| ${m.table || '—'} | ${m.columns.join(', ')} | \`${m.file}\` |`);
L.push('');
L.push(`## SQL dump tables (${sqlTables.length})`, '', '| Table | Columns | FKs | Indexes | File |', '|---|---:|---:|---:|---|');
for (const t of sqlTables) L.push(`| ${t.table} | ${t.columns.length} | ${t.foreignKeys} | ${t.indexes} | \`${t.file}\` |`);
L.push('');
L.push('## Jobs / commands / schedule', '', `- Jobs: ${jobs.length ? jobs.map((j) => '`' + j + '`').join(', ') : '—'}`);
L.push(`- Commands: ${commands.length ? commands.map((j) => '`' + j + '`').join(', ') : '—'}`);
L.push(`- Schedule entries: ${schedule.length}`);
for (const s of schedule.slice(0, 30)) L.push(`  - \`${s.file}:${s.line}\` ${s.text}`);
L.push('');
L.push('## Providers / integrations', '', providerNames.length ? providerNames.map((p) => `- ${p}`).join('\n') : '—', '');
L.push('## Env keys (values redacted)', '', envKeys.map((e) => `- \`${e.key}\` = \`${e.value}\``).join('\n') || '—', '');
L.push('## Risk flags', '');
for (const [k, v] of Object.entries(risk)) {
  if (Array.isArray(v)) L.push(`- ${k}: ${v.length}${v.length ? ' → ' + v.slice(0, 12).map((x) => '`' + x + '`').join(', ') : ''}`);
  else L.push(`- ${k}: ${v}`);
}
L.push('', '## Tests', '', tests.length ? tests.map((t) => `- \`${t}\``).join('\n') : '—', '');

fs.writeFileSync(path.join(OUT, name + '.md'), L.join('\n'), 'utf8');
console.log('Wrote', path.join(OUT, name + '.json'));
console.log('Wrote', path.join(OUT, name + '.md'));
console.log(JSON.stringify(summary.counts, null, 2));
