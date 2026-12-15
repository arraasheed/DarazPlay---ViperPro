/**
 * build_manifest.js — regenerate 07_DATA/asset_manifest.json from Assets/extracted + games.json.
 * Run after crop_assets.js:  node 10_VERIFY/build_manifest.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const EX = path.join(ROOT, 'Assets', 'extracted');
const DATA = path.join(ROOT, 'Gemini_Build_Packet', '07_DATA');

const games = JSON.parse(fs.readFileSync(path.join(DATA, 'games.json'), 'utf8')).games;
const byId = Object.fromEntries(games.map((g) => [g.id, g]));
const list = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => ({
        file: f,
        bytes: fs.statSync(path.join(dir, f)).size
      }))
    : [];
const idOf = (f) => f.replace(/^game-\d+-/, '').replace(/\.png$/, '');
const ordOf = (f) => parseInt(f.slice(5, 7), 10);

const out = {
  _comment:
    'Extracted from the 96 reference screenshots. Every entry: file, source screenshot, crop rect (px of that source). These are the ground-truth pixels for the clone.',
  rule:
    'Use these files as-is. Do not recolor, crop further, or replace with stock art. If a game has no asset, use the thumbnailRule in games.json.',
  brand: {
    desktop: { file: 'desktop/brand-logo.png', source: 'Screenshot Desktop View/01 - Home.jpeg', rect: [426, 16, 120, 29] },
    mobile: { file: 'mobile/brand-logo.png', source: 'Screenshot Mobile View/01 - Home.jpeg', rect: [117, 23, 252, 59] },
    ipad: { file: 'ipad/brand-logo.png', source: 'Screenshot iPad View/02 - Home (Full).jpeg', rect: [245, 53, 278, 93] }
  },
  hero: {
    desktop: { file: 'desktop/hero-01.png', source: 'Screenshot Desktop View/01 - Home.jpeg', rect: [392, 77, 1200, 301] },
    mobile: { file: 'mobile/hero-01.png', source: 'Screenshot Mobile View/01 - Home.jpeg', rect: [0, 202, 780, 218] },
    ipad: {
      file: 'ipad/hero-01.png',
      source: 'Screenshot iPad View/02 - Home (Full).jpeg',
      rect: [0, 415, 1640, 185],
      partial: true,
      note: 'top clipped by sticky tab bar in the capture — prefer desktop hero scaled'
    }
  },
  categories: ['hot-games', 'slot', 'crash', 'casino', 'sport', 'arcade', 'table', 'lottery', 'fishing'].map(
    (slug) => ({ slug, file: `desktop/cat-${slug}.png`, note: 'circular 42px icon from the category bar' })
  ),
  games: { desktop: [], mobile: [], ipad: [] },
  payments: [],
  partners: [],
  promotions: [],
  notes: [
    'Desktop cards: 8 columns, card 144x78, gap ~7px; crop keeps the top 56px (art + card bg), title is drawn by CSS.',
    'Mobile cards: 4 columns, card 172x160 at 2x (86x80 CSS); crop keeps the top 112px.',
    'iPad cards: 4 columns, card 358 wide at 2x; only the first 8 are in the full-page capture.',
    'Payment logos are 26px in the source; upscale in CSS with image-rendering:auto, or re-capture at higher DPI.'
  ]
};

for (const vp of ['desktop', 'mobile', 'ipad']) {
  for (const f of list(path.join(EX, vp))) {
    if (!f.file.startsWith('game-')) continue;
    const id = idOf(f.file);
    out.games[vp].push({
      id,
      order: ordOf(f.file),
      file: `${vp}/${f.file}`,
      name: (byId[id] || {}).name || id,
      provider: (byId[id] || {}).provider || ''
    });
  }
}

for (const f of list(path.join(EX, 'payments'))) {
  out.payments.push({
    slug: f.file.replace('.png', ''),
    file: `payments/${f.file}`,
    source: 'Screenshot Desktop View/22 - Deposit - Method & Channel.jpeg',
    note: 'logo only; the +4.5% badge is drawn in CSS'
  });
}

for (const f of list(path.join(EX, 'partners'))) {
  out.partners.push({
    slug: f.file.replace('.png', ''),
    file: `partners/${f.file}`,
    source: 'Screenshot Desktop View/01 - Home.jpeg',
    note: 'footer official-partner badge (HEYVIP)'
  });
}

for (const f of list(path.join(EX, 'promotions'))) {
  out.promotions.push({
    slug: f.file.replace('.png', ''),
    file: `promotions/${f.file}`,
    source: 'Screenshot Desktop View/11 - Promotion.jpeg',
    rect: [390 + ((out.promotions.length % 3) * 405), 220 + (Math.floor(out.promotions.length / 3) * 277), 390, 102],
    note: 'promotion card banner art (390x102)'
  });
}

fs.writeFileSync(path.join(DATA, 'asset_manifest.json'), JSON.stringify(out, null, 2), 'utf8');
console.log('asset_manifest.json ->', {
  desktop: out.games.desktop.length,
  mobile: out.games.mobile.length,
  ipad: out.games.ipad.length,
  payments: out.payments.length,
  promotions: out.promotions.length
});
