/**
 * build_paste_blocks.js — regenerate 16_PASTE_BLOCKS/B1..B7 from the source docs.
 *
 * Run from anywhere:
 *   node Gemini_Build_Packet/10_VERIFY/build_paste_blocks.js
 *
 * Why: AI Studio has a file-count limit. These 7 text blocks carry the source
 * documents so the user only uploads 3 PDFs + pastes 7 messages.
 * B1–B5 = frontend chat. B6 = backend chat (SEPARATE chat). B7 = brand chat (or
 * last message of the frontend chat, once the clone builds).
 */
const fs = require('fs');
const path = require('path');

const PKT = path.resolve(__dirname, '..');
const OUT = path.join(PKT, '16_PASTE_BLOCKS');
fs.mkdirSync(OUT, { recursive: true });

const rd = (p) => fs.readFileSync(path.join(PKT, p), 'utf8').replace(/^\uFEFF/, '');

const blocks = {
  'B1_SYSTEM.txt': [
    '=== BLOCK 1 of 5 — SYSTEM / ROLE / HARD RULES ===',
    'Paste this as the FIRST message in a new AI Studio chat (attach desktop.pdf to the same message).',
    'Do not summarise it back; reply only "BLOCK 1 OK".',
    'Every reference to 07_DATA/*.json is satisfied by the JSON included in BLOCK 3 and BLOCK 4.',
    'Game launch URLs are intentionally DEFERRED: never hardcode an aggregator domain.',
    'Phase 5 defines the iframe overlay + placeholder; the real launch API comes later.',
    '',
    rd('01_MASTER_PROMPT.txt')
  ].join('\n'),

  'B2_DESIGN.txt': [
    '=== BLOCK 2 of 5 — DESIGN TOKENS + THEMES + GEOMETRY ===',
    'Paste as the SECOND message. Reply only "BLOCK 2 OK".',
    'Load the CSS exactly as given; never replace a token with a literal colour.',
    '',
    '--- FILE: 03_TOKENS.css ---',
    rd('03_TOKENS.css'),
    '',
    '--- FILE: 04_THEMES.json ---',
    rd('04_THEMES.json'),
    '',
    '--- FILE: 05_COMPONENT_GEOMETRY.json ---',
    rd('05_COMPONENT_GEOMETRY.json')
  ].join('\n'),

  'B3_DATA.txt': [
    '=== BLOCK 3 of 5 — DATA (categories / providers / games / home / marketing) ===',
    'Paste as the THIRD message. Reply only "BLOCK 3 OK".',
    'Never invent a game or provider name. Use these ids exactly.',
    '',
    '--- FILE: 07_DATA/categories.json ---',
    rd('07_DATA/categories.json'),
    '',
    '--- FILE: 07_DATA/providers.json ---',
    rd('07_DATA/providers.json'),
    '',
    '--- FILE: 07_DATA/games.json ---',
    rd('07_DATA/games.json'),
    '',
    '--- FILE: 07_DATA/home_sections.json ---',
    rd('07_DATA/home_sections.json'),
    '',
    '--- FILE: 07_DATA/promotion.json ---',
    rd('07_DATA/promotion.json'),
    '',
    '--- FILE: 07_DATA/winners.json ---',
    rd('07_DATA/winners.json'),
    '',
    '--- FILE: 07_DATA/vip.json ---',
    rd('07_DATA/vip.json'),
    '',
    '--- FILE: 07_DATA/referral.json ---',
    rd('07_DATA/referral.json')
  ].join('\n'),

  'B4_COPY.txt': [
    '=== BLOCK 4 of 5 — COPY DECK (Bengali, verbatim) + wallets + footer ===',
    'Paste as the FOURTH message. Reply only "BLOCK 4 OK".',
    'Every Bengali string must match byte-for-byte. Never translate or "fix" spelling.',
    '',
    '--- FILE: 06_COPY_DECK.bn.json ---',
    rd('06_COPY_DECK.bn.json'),
    '',
    '--- FILE: 07_DATA/funds.json ---',
    rd('07_DATA/funds.json'),
    '',
    '--- FILE: 07_DATA/footer.json ---',
    rd('07_DATA/footer.json')
  ].join('\n'),

  'B5_PHASES.txt': [
    '=== BLOCK 5 of 5 — BUILD PHASES + SCREEN MAP + ACCEPTANCE ===',
    'Paste as the FIFTH message. Reply only "BLOCK 5 OK".',
    'Then follow the phases one at a time. Stop after each phase and show the self-audit table.',
    '',
    '--- FILE: 02_PROMPT_PHASES.md ---',
    rd('02_PROMPT_PHASES.md'),
    '',
    '--- FILE: 08_SCREEN_MAP.md ---',
    rd('08_SCREEN_MAP.md'),
    '',
    '--- FILE: 09_ACCEPTANCE.md ---',
    rd('09_ACCEPTANCE.md'),
    '',
    '--- FILE: 11_KNOWN_GAPS.md ---',
    rd('11_KNOWN_GAPS.md')
  ].join('\n'),

  'B6_BACKEND.txt': [
    '=== BLOCK 6 — BACKEND (SEPARATE CHAT) — CONTRACT + EVIDENCE + COMPARISON + GAP ===',
    'Use this in a NEW AI Studio chat. Do NOT paste it into the frontend chat.',
    'The base is already selected with evidence: viperpro (local modified).',
    'Do not re-litigate the choice, do not invent features, do not hardcode aggregator domains or secrets.',
    'Money is always a decimal string. Every wallet mutation uses DB::transaction + lockForUpdate + Idempotency-Key.',
    'Reply only "BLOCK 6 OK" after reading. Then wait for the first slice instruction.',
    '',
    '--- FILE: 18_BACKEND_INTEGRATION_CONTRACT.md ---',
    rd('18_BACKEND_INTEGRATION_CONTRACT.md'),
    '',
    '--- FILE: 21_BACKEND_ANALYSIS.md ---',
    rd('21_BACKEND_ANALYSIS.md'),
    '',
    '--- FILE: 19_BACKEND_COMPARISON_TEMPLATE.md (FILLED) ---',
    rd('19_BACKEND_COMPARISON_TEMPLATE.md'),
    '',
    '--- FILE: 20_BACKEND_GEMINI_PROMPT.md ---',
    rd('20_BACKEND_GEMINI_PROMPT.md')
  ].join('\n'),

  'B7_BRAND.txt': [
    '=== BLOCK 7 — MULTI-BRAND KIT (LOGO + PRIMARY COLOUR → FULL THEME) ===',
    'Paste AFTER the clone already builds (end of BLOCK 5), or in a fresh chat with B1–B2 present.',
    'Brand = tokens + logo only. Layout, spacing, geometry, Bengali copy and routes NEVER change.',
    'No hex literal is allowed in any component file — only var(--brand-*).',
    'Reply only "BLOCK 7 OK" after reading. Then wait for the brand prompt (name + logo + hex).',
    '',
    '--- FILE: 23_BRAND_KIT.md ---',
    rd('23_BRAND_KIT.md'),
    '',
    '--- FILE: 03_TOKENS.css (token contract) ---',
    rd('03_TOKENS.css'),
    '',
    '--- FILE: 04_THEMES.json (existing brands) ---',
    rd('04_THEMES.json')
  ].join('\n')
};

for (const [name, text] of Object.entries(blocks)) {
  fs.writeFileSync(path.join(OUT, name), text, 'utf8');
  console.log(name, text.length, 'chars', (Buffer.byteLength(text, 'utf8') / 1024).toFixed(1) + ' KB');
}

// ---- A0: one continuous build (frontend only) ----
const oneShotFiles = [
  '01_MASTER_PROMPT.txt',
  '03_TOKENS.css',
  '04_THEMES.json',
  '05_COMPONENT_GEOMETRY.json',
  '07_DATA/categories.json',
  '07_DATA/providers.json',
  '07_DATA/games.json',
  '07_DATA/home_sections.json',
  '07_DATA/promotion.json',
  '07_DATA/winners.json',
  '07_DATA/vip.json',
  '07_DATA/referral.json',
  '06_COPY_DECK.bn.json',
  '07_DATA/funds.json',
  '07_DATA/footer.json',
  '02_PROMPT_PHASES.md',
  '08_SCREEN_MAP.md',
  '09_ACCEPTANCE.md',
  '11_KNOWN_GAPS.md',
  '23_BRAND_KIT.md'
];

const oneShotHeader = [
  '=== ALL-IN-ONE BUILD - DarazPlay clone (Angular 21 + SSR + PWA + tokens) ===',
  'This is ONE continuous build, not a Q&A. Read every file below before writing code.',
  'Attached: desktop.pdf (and mobile.pdf / ipad.pdf if provided).',
  '',
  'OVERRIDES (these beat anything inside the phase docs):',
  '- Ignore every "stop after this phase" / "reply BLOCK OK" instruction. Build Phase 1 -> 9 in one run.',
  '- Output files in batches by phase. After each batch write "BATCH n DONE - say CONTINUE".',
  '- Never repeat a file you already sent. Never write "...", "rest unchanged" or partial code.',
  '- If you hit an output limit, stop cleanly and continue from the exact next file on "CONTINUE".',
  '',
  'FIXED STACK: Angular 21 standalone + SSR (server.ts/main.server.ts/app.config.server.ts) +',
  'Angular Router 21 + signals/RxJS + HttpClient + Tailwind 3.4 with CSS variables + @angular/pwa.',
  'No React, no Vue, no NgRx by default, no UI kit. API base = environment.apiBase ("/api/v1").',
  'SSR-safe: no window/document/localStorage outside afterNextRender or isPlatformBrowser.',
  '',
  'TARGET: 90% on first pass.',
  'Done means: all 14 routes exist; 3 shells (1920 desktop / 820 mobile-shell / 390 mobile);',
  '8/6/4 column grids; header 61px; rail 63<->250; container 1200; cards 193x156;',
  'zero literal hex in components; Bengali copy byte-exact; all interaction states;',
  'build + serve:ssr works with no hydration mismatch; PWA manifest + service worker.',
  '',
  'BACKEND: do NOT invent endpoints or DB tables. Use the /api/v1 shapes implied by the data files.',
  'For anything missing, write API_GAPS.md (screen, action, method, path, request, response) and',
  'keep the UI working with a typed mock. Real backend is built separately from 18/21.',
  '',
  'MULTI-BRAND: implement BrandService + public/assets/brands/<id>/{brand.json,theme.css}.',
  'Default brand = darazplay. Layout/spacing/copy/routes never change between brands.',
  '',
  'AT THE END output exactly these 5 files:',
  '1) FILE_TREE.md  2) ROUTES.md  3) SELF_AUDIT.md (10-row pass/fail table from 24_ONE_PROMPT_BUILD.md)',
  '4) API_GAPS.md   5) TODO_ASSETS.md',
  '',
  'Start now with Phase 1. Do not summarise this header back.',
  ''
].join('\n');

blocks['A0_ALL_IN_ONE.txt'] = oneShotHeader + '\n' +
  oneShotFiles.map((p) => `\n--- FILE: ${p} ---\n${rd(p)}`).join('\n');

for (const name of ['A0_ALL_IN_ONE.txt']) {
  const text = blocks[name];
  fs.writeFileSync(path.join(OUT, name), text, 'utf8');
  console.log(name, text.length, 'chars', (Buffer.byteLength(text, 'utf8') / 1024).toFixed(1) + ' KB');
}
