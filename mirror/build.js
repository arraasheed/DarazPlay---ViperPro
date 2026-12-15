/**
 * build.js — turn a captured live hydrated DOM (site/rendered/<slug>.html) into a
 * self-contained offline page (site/pages/<slug>.html).
 *
 *   node build.js                # build every rendered page
 *   node build.js bd_bn          # build one
 *
 * What it does:
 *   - drops every <script> (app bundle, analytics, hotjar, fbq, tiktok, gtm)
 *   - drops the tiktok <noscript> pixel and the third-party chat widget css
 *   - drops the SSR loading-mask <style> block
 *   - keeps the 17 inlined critical-CSS <style> blocks verbatim (that is the layout)
 *   - rewrites img.d4040p.com / darazplay.life absolute URLs to local /cdn/ paths
 *   - points Google Fonts at the mirrored copies
 *   - injects a 20-line bootstrap that reproduces the live root font sizing
 *     (1rem = innerWidth/150) and --dvh, plus the local nav delegate
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SITE = path.join(__dirname, 'site');
const RENDERED = path.join(SITE, 'rendered');
const PAGES = path.join(SITE, 'pages');

const only = process.argv[2];

const FONT_LOCAL = {
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700&display=swap':
    '/cdn/fonts.googleapis.com/css2_family_Barlow_Condensed_wght_500_700_display_swap.css',
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap':
    '/cdn/fonts.googleapis.com/css2_family_Bebas_Neue_display_swap.css',
};

/* the only script the demo pages load — see site/demo.js */
const BOOTSTRAP = '\n<script src="/demo.js" defer></script>\n';

function stripBlocks(html, tag) {
  const re = new RegExp('<' + tag + '\\b[^>]*>[\\s\\S]*?<\\/' + tag + '>', 'gi');
  const selfClosing = new RegExp('<' + tag + '\\b[^>]*\\/>', 'gi');
  return html.replace(re, '').replace(selfClosing, '');
}

function stripNoScript(html) {
  /* remove every <noscript> block: they are all pixel/analytics fallbacks */
  return html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
}

function build(slug) {
  const src = path.join(RENDERED, slug + '.html');
  if (!fs.existsSync(src)) {
    console.log('SKIP (no capture)', slug);
    return false;
  }
  let h = fs.readFileSync(src, 'utf8');
  const before = h.length;

  h = stripBlocks(h, 'script');
  h = stripNoScript(h);

  /* the SSR loading mask (dropped because there is no JS to hide it) */
  h = h.replace(/<style>\s*\.loading-mask[\s\S]*?<\/style>/i, '');
  h = h.replace(/\s*<mcd-loader-box\b[^>]*>\s*<\/mcd-loader-box>/gi, '');
  h = h.replace(/\s*<mcd-loader-box\b[^>]*\/>/gi, '');

  /* third-party chat widget stylesheet + font preconnects (now local) */
  h = h.replace(/\s*<link[^>]+widget\.css[^>]*>/gi, '');
  h = h.replace(/\s*<link rel="preconnect"[^>]*>/gi, '');

  /* styles-desktop.css is served from the mirror root */
  h = h.replace(/(<link\b[^>]*?)href="(?:https?:\/\/)?(?:darazplay\.life\/)?styles-(desktop|mobile)\.css[^"]*"([^>]*>)/gi,
    (m, a, which, b) => a + 'href="/styles-' + which.toLowerCase() + '.css"' + b);
  h = h.replace(/\s*ssr="false"/g, '');
  h = h.replace(/\s*from="switch-theme"/g, '');

  /* Google Fonts -> mirrored css */
  for (const [remote, local] of Object.entries(FONT_LOCAL)) {
    h = h.split(remote).join(local);
    h = h.split(remote.replace(/&/g, '&amp;')).join(local);
  }
  h = h.replace(/\s*onload="[\s\S]*?"/g, '');

  /* absolute asset hosts -> local mirror */
  h = h.split('https://img.d4040p.com/').join('/cdn/img.d4040p.com/');
  h = h.split('https://darazplay.life/').join('/');
  h = h.split('http://darazplay.life/').join('/');
  h = h.split('//img.d4040p.com/').join('/cdn/img.d4040p.com/');
  h = h.split('https://jwrcdn.monopolygaming.com/').join('/cdn/jwrcdn.monopolygaming.com/');
  h = h.split('https://rewardcdn.monopolygaming.top/').join('/cdn/rewardcdn.monopolygaming.top/');
  h = h.split('https://storage-cs002.icxglobal.ai/').join('/cdn/storage-cs002.icxglobal.ai/');

  /* inject bootstrap right before </body> */
  if (/<\/body>/i.test(h)) h = h.replace(/<\/body>/i, BOOTSTRAP + '</body>');
  else h += BOOTSTRAP;

  fs.mkdirSync(PAGES, { recursive: true });
  fs.writeFileSync(path.join(PAGES, slug + '.html'), h, 'utf8');
  console.log(
    'built', slug.padEnd(34),
    (before / 1024).toFixed(0) + 'K ->', (h.length / 1024).toFixed(0) + 'K',
    '| scripts left:', (h.match(/<script/gi) || []).length,
    '| remote img refs:', (h.match(/https:\/\/img\.d4040p\.com/gi) || []).length
  );
  return true;
}

const slugs = only
  ? [only]
  : fs.readdirSync(RENDERED).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, ''));
for (const s of slugs) build(s);
