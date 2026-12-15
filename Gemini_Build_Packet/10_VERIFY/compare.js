/**
 * compare.js — compare clone screenshots with the original reference set.
 *
 * Install: npm i -D jimp
 * Run:     node 10_VERIFY/compare.js
 *
 * Inputs : verify-out/<slug>__<viewport>.png  (from verify.js)
 *          ../Screenshot Desktop View|Mobile View|iPad View/*.jpeg
 *          masks.json (dynamic areas excluded from the score)
 * Output : verify-out/diff/<slug>__<viewport>.diff.png
 *          verify-out/report.csv
 *
 * Notes  : Reference images may have a different height than the clone because of
 *          dynamic content. We compare the overlapping top area and report MAE.
 *          Masks are percent-based and are applied to the compared area.
 */

const fs = require('fs');
const path = require('path');
const Jimp = require('jimp');

const ROOT = path.join(__dirname, '..', '..');      // Daraz_Play_Discribe
const OUT = path.join(__dirname, '..', 'verify-out');
const DIFF = path.join(OUT, 'diff');
fs.mkdirSync(DIFF, { recursive: true });

const MASKS_PATH = path.join(__dirname, 'masks.json');
const MASKS = fs.existsSync(MASKS_PATH)
  ? JSON.parse(fs.readFileSync(MASKS_PATH, 'utf8').replace(/^\uFEFF/, ''))
  : { screens: {}, globalMasks: [], viewportPixelHeights: {} };

const MAP = {
  desktop: {
    dir: path.join(ROOT, 'Screenshot Desktop View'),
    files: {
      'home': '01 - Home.jpeg',
      'hot-games': '02 - Hot Games.jpeg',
      'slots': '03 - Slots.jpeg',
      'crash': '04 - Crash.jpeg',
      'casino': '05 - Casino.jpeg',
      'sport': '06 - Sport.jpeg',
      'arcade': '07 - Arcade.jpeg',
      'table': '08 - Table.jpeg',
      'lottery': '09 - Lottery.jpeg',
      'fishing': '10 - Fishing.jpeg',
      'promotion': '11 - Promotion.jpeg',
      'vip': '13 - VIP Program (Guide).jpeg',
      'referral': '14 - Referral (Guide).jpeg',
      'not-found': '16 - 404 Page.jpeg',
      'provider-pg': '29 - Slots - PG Provider.jpeg'
    }
  },
  mobile: {
    dir: path.join(ROOT, 'Screenshot Mobile View'),
    files: {
      'home': '01 - Home.jpeg',
      'hot-games': '02 - Hot Games.jpeg',
      'slots': '03 - Slots.jpeg',
      'crash': '04 - Crash.jpeg',
      'casino': '05 - Casino.jpeg',
      'sport': '06 - Sport.jpeg',
      'arcade': '07 - Arcade.jpeg',
      'table': '08 - Table.jpeg',
      'lottery': '09 - Lottery.jpeg',
      'fishing': '10 - Fishing.jpeg',
      'promotion': '11 - Promotion.jpeg',
      'referral': '13 - Referral (Guide).jpeg',
      'vip': '14 - VIP Program (Guide).jpeg',
      'not-found': '15 - 404 Page.jpeg',
      'provider-pg': '26 - Slots - PG Provider.jpeg'
    }
  },
  ipad: {
    dir: path.join(ROOT, 'Screenshot iPad View'),
    files: {
      'home': '02 - Home (Full).jpeg',
      'slots': '05 - Slots Page (Full).jpeg',
      'provider-pg': '07 - Slots - PG Provider (Full).jpeg'
    }
  }
};

/** Build pixel rects for one screen (percent -> px of the compared area). */
function buildRects(slug, vp, w, h) {
  const rects = [];
  for (const m of MASKS.screens?.[`${slug}__${vp}`] || []) {
    rects.push({
      x0: Math.max(0, Math.floor((m.x / 100) * w)),
      x1: Math.min(w, Math.ceil(((m.x + m.w) / 100) * w)),
      y0: Math.max(0, Math.floor((m.y / 100) * h)),
      y1: Math.min(h, Math.ceil(((m.y + m.h) / 100) * h)),
      reason: m.reason || 'mask'
    });
  }
  const vh = MASKS.viewportPixelHeights?.[vp] || h;
  for (const m of MASKS.globalMasks || []) {
    const fixed = m.relativeTo === 'viewport';
    rects.push({
      x0: Math.max(0, Math.floor((m.x / 100) * w)),
      x1: Math.min(w, Math.ceil(((m.x + m.w) / 100) * w)),
      y0: Math.max(0, Math.floor((m.y / 100) * (fixed ? vh : h))),
      y1: Math.min(h, Math.ceil(((m.y + m.h) / 100) * (fixed ? vh : h))),
      reason: m.selectorHint || 'global'
    });
  }
  return rects;
}

/** Row-slice intervals: [[x0,x1], ...] clipped to this row. */
function intervalsAt(rects, y, w) {
  const out = [];
  for (const r of rects) {
    if (y >= r.y0 && y < r.y1) out.push([r.x0, r.x1]);
  }
  if (out.length > 1) out.sort((a, b) => a[0] - b[0]);
  return out;
}

function maeMasked(a, b, w, h, rects) {
  let sum = 0;
  let n = 0;
  let masked = 0;
  for (let y = 0; y < h; y++) {
    const iv = intervalsAt(rects, y, w);
    let x = 0;
    let k = 0;
    while (x < w) {
      if (k < iv.length && x >= iv[k][0]) {
        masked += Math.min(iv[k][1], w) - x;
        x = iv[k][1];
        k++;
        continue;
      }
      const nextStop = k < iv.length ? Math.min(iv[k][0], w) : w;
      const end = Math.max(x + 1, nextStop);
      for (; x < end; x++) {
        const pa = Jimp.intToRGBA(a.getPixelColor(x, y));
        const pb = Jimp.intToRGBA(b.getPixelColor(x, y));
        sum += Math.abs(pa.r - pb.r) + Math.abs(pa.g - pb.g) + Math.abs(pa.b - pb.b);
        n += 3;
      }
    }
  }
  return { score: n ? (sum / n) / 255 : 0, maskedPixelPercent: (masked / (w * h)) * 100 };
}

(async () => {
  const rows = [['screen', 'viewport', 'mae_percent', 'masked_percent', 'compared_w', 'compared_h', 'status']];
  const only = process.env.ONLY || '';   // e.g. ONLY=home or ONLY=desktop/home

  for (const [vp, cfg] of Object.entries(MAP)) {
    for (const [slug, refName] of Object.entries(cfg.files)) {
      if (only && !(`${vp}/${slug}`.includes(only) || slug === only || vp === only)) continue;
      const clonePath = path.join(OUT, `${slug}__${vp}.png`);
      const refPath = path.join(cfg.dir, refName);
      if (!fs.existsSync(clonePath) || !fs.existsSync(refPath)) {
        rows.push([slug, vp, '', '', '', '', 'MISSING']);
        continue;
      }

      const clone = await Jimp.read(clonePath);
      const ref = await Jimp.read(refPath);
      const w = Math.min(clone.bitmap.width, ref.bitmap.width);
      const h = Math.min(clone.bitmap.height, ref.bitmap.height);

      const rects = buildRects(slug, vp, w, h);
      const { score, maskedPixelPercent } = maeMasked(clone, ref, w, h, rects);

      // diff image: red where different; masked pixels keep the reference color
      const diff = ref.clone().crop(0, 0, w, h);
      for (let y = 0; y < h; y++) {
        const iv = intervalsAt(rects, y, w);
        let x = 0;
        let k = 0;
        while (x < w) {
          if (k < iv.length && x >= iv[k][0]) {
            x = iv[k][1];
            k++;
            continue;
          }
          const nextStop = k < iv.length ? Math.min(iv[k][0], w) : w;
          const end = Math.max(x + 1, nextStop);
          for (; x < end; x++) {
            const pa = Jimp.intToRGBA(clone.getPixelColor(x, y));
            const pb = Jimp.intToRGBA(ref.getPixelColor(x, y));
            const d = (Math.abs(pa.r - pb.r) + Math.abs(pa.g - pb.g) + Math.abs(pa.b - pb.b)) / 3;
            if (d > 24) diff.setPixelColor(Jimp.rgbaToInt(255, 0, 0, 255), x, y);
          }
        }
      }
      const diffPath = path.join(DIFF, `${slug}__${vp}.diff.png`);
      await diff.writeAsync(diffPath);

      const pct = score * 100;
      rows.push([slug, vp, pct.toFixed(2), maskedPixelPercent.toFixed(1), String(w), String(h), pct < 2 ? 'PASS' : 'FAIL']);
      console.log(`${vp}/${slug}: ${pct.toFixed(2)}% (masked ${maskedPixelPercent.toFixed(1)}%) ${pct < 2 ? 'PASS' : 'FAIL'}`);
    }
  }

  const csv = rows.map((r) => r.join(',')).join('\n');
  fs.writeFileSync(path.join(OUT, 'report.csv'), csv);
  console.log('\nreport:', path.join(OUT, 'report.csv'));
})();
