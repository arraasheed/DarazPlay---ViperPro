/**
 * build_runtime.js — build the real-runtime demo shell.
 *
 * Input : .tmp/bd_bn.raw.html   (the live SSR document, scripts intact)
 * Output: site/rt/index.html    (same document, every absolute URL pointed at
 *                                the local mirror; nothing else touched)
 *
 * This is the demo that matters: the real Angular 21 bundle boots in the local
 * server, hydrates, and renders itself against local /api fixtures. No markup
 * was hand-written here — only host names are rewritten.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '.tmp', 'bd_bn.raw.html');
const OUT_DIR = path.join(__dirname, 'site', 'rt');
const OUT = path.join(OUT_DIR, 'index.html');

let h = fs.readFileSync(SRC, 'utf8');

/* --- host rewrites: CDN and site origin -> local mirror ------------------ */
h = h.split('https://img.d4040p.com/').join('/cdn/img.d4040p.com/');
h = h.split('https://darazplay.life/').join('/');
h = h.split('http://darazplay.life/').join('/');
h = h.split('//img.d4040p.com/').join('/cdn/img.d4040p.com/');

/* --- google fonts -> mirrored css ---------------------------------------- */
h = h.split('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700&amp;display=swap')
  .join('/cdn/fonts.googleapis.com/css2_family_Barlow_Condensed_wght_500_700_display_swap.css');
h = h.split('https://fonts.googleapis.com/css2?family=Bebas+Neue&amp;display=swap')
  .join('/cdn/fonts.googleapis.com/css2_family_Bebas_Neue_display_swap.css');
h = h.replace(/\s*<link rel="preconnect"[^>]*>/gi, '');

/* --- runtime assets that live at the mirror root -------------------------- */
h = h.replace(/(<link\b[^>]*?)href="styles-(desktop|mobile)\.css[^"]*"/gi,
  (m, a, which) => a + 'href="/styles-' + which.toLowerCase() + '.css"');

/* the app requests styles-desktop.css itself at runtime; make sure the file
   name it asks for resolves to the mirror copy (serve.js handles the query) */

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT, h, 'utf8');

const scripts = [...h.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
console.log('wrote', OUT, (h.length / 1024).toFixed(0) + 'K');
console.log('scripts:', scripts.join('\n         '));
