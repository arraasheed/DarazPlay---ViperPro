# DarazPlay → Master Clone Specification (Pixel-Perfect Rebuild Guide)

> **ডকুমেন্টের উদ্দেশ্য:** এই ডকুমেন্ট + `Screenshot Desktop View`, `Screenshot Mobile View`, `Screenshot iPad View` ফোল্ডারের ছবিগুলো একসাথে দিলে **Google AI Studio (Gemini)** বা যেকোনো সিনিয়র ফ্রন্টএন্ড ইঞ্জিনিয়ার একই সাইট **হুবহু (pixel-for-pixel)** রিবিল্ড করতে পারবে — শুধু ব্র্যান্ড নাম, লোগো আর কালার বদলে।
>
> **কীভাবে ব্যবহার করবেন:** নিচের `০. মাস্টার প্রম্পট` অংশটা কপি করে Gemini-কে দিন, সাথে তিনটি স্ক্রিনশট ফোল্ডার আপলোড করুন। তারপর ধাপে ধাপে `১৮. রিবিল্ড রোডম্যাপ` ফলো করুন। প্রতিটি সেকশনের নামের পাশে সংশ্লিষ্ট স্ক্রিনশট ফাইলের নাম দেওয়া আছে — যাতে Gemini ছবি ↔ কোড মিলাতে পারে।
>
> **⚡ আরও নির্ভুলভাবে করতে:** `Gemini_Build_Packet/` ফোল্ডার ব্যবহার করুন — সেখানে মেশিন-রিডেবল JSON/CSS, ৯ ফেজের রেডি প্রম্পট, ছবি↔সেকশন ম্যাপ আর অটো pixel-diff ভেরিফায়ার আছে। শুরু: `Gemini_Build_Packet/00_READ_ME_FIRST.md`।

---

## ০. মাস্টার প্রম্পট (সরাসরি Gemini AI Studio-তে পেস্ট করুন)

```text
You are a senior frontend engineer + UI archaeologist.
I am giving you (a) a complete screenshot set of a live iGaming/casino web app in three viewports
   - "Screenshot Desktop View"  (1920x1080, full page)
   - "Screenshot Mobile View"   (Pixel-7 Android emulation, 390x844 CSS px, DPR2)
   - "Screenshot iPad View"     (iPad 820x1180 CSS px, DPR2)
and (b) a master specification file (this document).

TASK
Rebuild the ENTIRE application as production-ready code that is visually indistinguishable from the
screenshots at every breakpoint. Only the brand name, logo and color tokens may change.
The final product must be a single multi-brand "theme-able" template: switching one JSON theme file
must reproduce any of the reference brands (DarazPlay, TKBaazi, JoyWin88, BetVisa, Khelaghor) without
touching component code.

HARD RULES
1. Match layout geometry exactly: header 61px (desktop) / 56-84px (tablet) / 56px (mobile),
   sidebar 63px collapsed ↔ 250px expanded, content container 1200px, card 193x156 (desktop home),
   grid columns 8 / 6 / 4 / 4 (desktop-home / desktop-provider / tablet / mobile).
2. Reproduce the loading animation: full-viewport #DFDBDA mask, centered 70x73px looping video
   (150x150 source, 0.96s, 25fps, 24 frames), grey→green pill progress bar filling left→right.
3. Reproduce every Bengali string verbatim (copy deck in section 15). Do NOT translate or paraphrase.
4. Reproduce all interaction states: sidebar collapsed/expanded/submenu, modal open/close, tab active,
   chip active, form focus/error, disabled buttons, countdown timer, winner-board popup, chat widget.
5. Game launch must open a full-screen branded overlay (brand header + close X + iframe) on
   tablet/mobile, and a new tab on desktop — pointing at the aggregator launch URL pattern in section 10.
6. Deposit = method → channel → preset amount → submit → AutoPay cash-out page (20:00 countdown,
   agent number, "ক্যাশ আউট ফ্রম" select, TrxID input, submit). Withdraw = wallet + KYC gate + method
   + amount + submit, disabled until KYC approved.
7. Build with a design-token layer (CSS variables). No hard-coded colors inside components.
8. Output: file tree, then every file's full code. Use Angular 21 standalone + TypeScript + SSR
   + Tailwind with CSS variables + @angular/pwa (1:1 with the original). Include a typed mock API
   layer + JSON data for all games/providers.

Deliver in phases and stop after each phase for my confirmation:
Phase 1 tokens+shell, Phase 2 home, Phase 3 category/provider pages, Phase 4 game launch,
Phase 5 auth+wallet, Phase 6 deposit+withdraw+KYC, Phase 7 loading animation+polish.
```

---

## ১. প্রজেক্ট পরিচিতি

| আইটেম | মান |
|---|---|
| লাইভ সাইট | `https://darazplay.life/bd/bn` |
| ল্যান্ডিং/গাইড সাইট | `https://darazplayguide.com/bd-bn/...` |
| টাইপ | Online cricket betting + casino/slot aggregator (Bangladesh market) |
| ভাষা | বাংলা (bn-BD), সংখ্যা ইংরেজি/বাংলা মিশ্র (৳ প্রতীক) |
| কারেন্সি | BDT (৳) |
| মূল ফ্রেমওয়ার্ক (অরিজিনাল) | Angular 21.2.9 + SSR/SSG (`ng-server-context="ssg"`, `<mcd-root>`, `ng-trigger` animations) |
| ব্যাকএন্ড (অনুমিত) | NestJS/Node + PostgreSQL + Redis, JWT |
| গেম ইন্টিগ্রেশন | third-party aggregator iframe (Pocket Games Soft, JILI, etc.) |
| থিম | ৫টি রেফারেন্স ব্র্যান্ড — একই IA, ভিন্ন token |

**স্কোপ:** `Contact` পেজ লাইভ সাইটে 404, তাই বাদ (404 পেজ নিজে রেফারেন্স হিসেবে রাখা হয়েছে)। VIP/Referral গাইড ডোমেইনে হোস্টেড।

---

## ২. ব্র্যান্ড / থিম ম্যাট্রিক্স (মাস্টার-টেমপ্লেটের মূল চাবি)

পাঁচটি স্ক্রিনশট একই অ্যাপ, শুধু token বদল। তাই কোডে **একটাই কম্পোনেন্ট সেট**, আর `themes/*.json`।

| Token | DarazPlay | TKBaazi | JoyWin88 | BetVisa | Khelaghor |
|---|---|---|---|---|---|
| `--bg-page` | `#DFDBDA` | `#FFFFFF` | `#0D0D0D` | `#0A0A0A` | `#0B0B0B` |
| `--bg-surface` | `#FFFFFF` | `#F7F7F5` | `#161616` | `#141414` | `#150C0C` |
| `--bg-header` | `#147B44` | `#1E7B3C` | `#000000` | `#000000` | `#1A0606` |
| `--bg-sidebar` | `#147B44` | `#FFFFFF` | `#141414` | `#0F0F0F` | `#0A0A0A` |
| `--nav-text` | `#FFFFFF` | `#111111` | `#D8D8D8` | `#EDEDED` | `#F2F2F2` |
| `--brand-primary` | `#147B44` | `#1E7B3C` | `#F2C200` | `#FFD400` | `#E53935` |
| `--brand-primary-deep` | `#0E6436` | `#155E2D` | `#B89400` | `#C9A800` | `#B71C1C` |
| `--brand-accent` | `#FFD400` | `#F0B429` | `#F5C542` | `#FFD400` | `#FF5252` |
| `--brand-accent-2` | `#C9F45C` | `#FFE082` | `#FFE680` | `#FFF200` | `#FF8A80` |
| `--card-bg` | `#197E46` | `#FFFFFF` | `#1C1C1C` | `#181818` | `#1A1010` |
| `--card-border` | `transparent` | `#E6E6E6` | `#2A2A2A` | `#2A2A2A` | `#3A1414` |
| `--text-primary` | `#FFFFFF` | `#111111` | `#EDEDED` | `#F5F5F5` | `#F5F5F5` |
| `--text-muted` | `#CFE9DA` | `#5A5A5A` | `#9A9A9A` | `#A0A0A0` | `#B0A0A0` |
| `--alert-strip` | `#147B44` | `#D32F2F` | `#F2C200` | `#FFD400` | `#E53935` |
| `--btn-cta` | `#147B44` | `#1E7B3C` | `#F2C200` | `#FFD400` | `#E53935` |
| `--btn-cta-text` | `#FFFFFF` | `#FFFFFF` | `#000000` | `#000000` | `#FFFFFF` |
| Radius | 4px | 6px | 8px | 8px | 6px |
| Header style | flat green | flat green | black + gold pill nav | black + neon yellow | dark maroon gradient |
| Nav active | green fill | green text | gold text/underline | yellow pill (black text) | red pill |
| Sidebar default | collapsed (63px) | expanded (250px) | expanded | expanded | expanded |
| Signature | light grey canvas | light + red ticker | dark + gold | dark + neon yellow | dark + red streaks |

**থিম JSON উদাহরণ (`themes/darazplay.json`)**

```json
{
  "id": "darazplay",
  "name": "DarazPlay",
  "logo": { "light": "/assets/brand/darazplay-logo.svg", "dark": "/assets/brand/darazplay-logo.svg" },
  "colors": {
    "bgPage": "#DFDBDA",
    "bgSurface": "#FFFFFF",
    "bgHeader": "#147B44",
    "bgSidebar": "#147B44",
    "navText": "#FFFFFF",
    "primary": "#147B44",
    "primaryDeep": "#0E6436",
    "accent": "#FFD400",
    "accent2": "#C9F45C",
    "cardBg": "#197E46",
    "cardBorder": "transparent",
    "text": "#FFFFFF",
    "textMuted": "#CFE9DA",
    "cta": "#147B44",
    "ctaText": "#FFFFFF",
    "alert": "#147B44"
  },
  "layout": { "radius": 4, "sidebarDefault": "collapsed", "navStyle": "flat" }
}
```

`ThemeProvider` শুধু `data-theme` অ্যাট্রিবিউট সেট করবে; সব রঙ CSS variable দিয়ে আসবে।

---

## ৩. টেক স্ট্যাক ও কোডবেস আর্কিটেকচার

অরিজিনাল **Angular 21 SSR** (তিন ব্র্যান্ডে যাচাই — `backend_analysis/UI_MATCH.md` §১.৫)। তাই ক্লোনও **Angular 21 + TypeScript + SSR + Tailwind (CSS variable) + signals/RxJS + @angular/pwa**। ভিন্ন ফ্রেমওয়ার্কে গেলে pixel/hydration মেলানো কঠিন — React সুপারিশ **বাতিল**।

### ৩.১ প্রস্তাবিত ফাইল ট্রি

```
darazplay-clone/
├─ public/
│  ├─ assets/
│  │  ├─ brands/<id>/           # brand.json, theme.css, logo.svg, mark.svg, favicon.png
│  │  ├─ animation/loader.webm  # 150x150, 0.96s, 25fps
│  │  ├─ icons/                 # category icons
│  │  ├─ banners/               # hero slides, promo, match cards
│  │  └─ payments/              # bkash, nagad, rocket, upay, tunepay, bank, crypto
├─ src/
│  ├─ main.ts  ├─ main.server.ts  ├─ server.ts  ├─ styles.css
│  └─ app/
│     ├─ app.component.ts  app.config.ts  app.config.server.ts  app.routes.ts
│     ├─ core/ { api.service.ts, auth.service.ts, theme.service.ts, brand.service.ts,
│     │          money.pipe.ts, idempotency.ts, interceptors/*, mock/* }
│     ├─ layout/ { desktop-shell, mobile-shell, header, sidebar, bottom-bar, footer }
│     ├─ shared/ { logo, loader, modal, popup, tabs, chip, dropdown, countdown, toast, skeleton }
│     ├─ shared/ui/ { button, input, select, radio, checkbox, badge, avatar }
│     ├─ features/game/ { game-card, game-grid, provider-tabs, provider-grid, jackpot-banner }
│     ├─ features/ { home, category, slots, provider, promotion, winners, not-found }
│     ├─ features/auth/ { login, register }
│     ├─ features/wallet/ { deposit, withdraw, kyc, history }
│     └─ features/game-launch/
└─ src/environments/ { environment.ts, environment.prod.ts }
```

### ৩.২ রেন্ডারিং নীতি
- প্রথম পেইন্টে **SSR/SSG** (SEO টাইটেল বাংলায়), তারপর CSR হাইড্রেশন।
- রুট চেঞ্জে `routeFullPageAni` (fade/slide 180ms)।
- সব লিস্ট **lazy image** + skeleton; গেম থাম্বনেইল `loading="lazy"`।
- মোবাইলে `100dvh` + sticky bottom bar; iOS safe-area inset।

---

## ৪. ডিজাইন টোকেন (সঠিক মান)

### ৪.১ কালার (DarazPlay)
| নাম | Hex | ব্যবহার |
|---|---|---|
| Brand Green | `#147B44` | header, sidebar, active chip, primary button |
| Deep Green | `#0E6436` | hover/pressed, gradient end |
| Card Green | `#197E46` | game card background (desktop home) |
| Canvas | `#DFDBDA` | page background + loading mask |
| Surface | `#FFFFFF` | modal, input, footer panels |
| Accent Yellow | `#FFD400` | logo "play", gold CTA, jackpot |
| Accent Lime | `#C9F45C` | logo highlight, badge |
| Text on dark | `#FFFFFF` | nav, card title |
| Muted | `#CFE9DA` | secondary labels |
| Danger | `#E23A3A` | error, live dot |
| Overlay | `rgba(0,0,0,.55)` | modal backdrop |

### ৪.২ টাইপোগ্রাফি
```css
--font-sans: "Helvetica Neue", "Noto Sans Bengali", "Hind Siliguri", Arial, sans-serif;
--font-display: "Helvetica Neue", "Noto Sans Bengali", sans-serif; /* logo uses image */
--fs-11: 11px; --fs-12: 12px; --fs-13: 13px; --fs-14: 14px; --fs-16: 16px;
--fs-18: 18px; --fs-20: 20px; --fs-24: 24px; --fs-28: 28px; --fs-32: 32px;
--lh-tight: 1.2; --lh-normal: 1.45;
--fw-regular: 400; --fw-medium: 500; --fw-bold: 700;
```
- বডি ১৪px (মোবাইল ১৩px), সেকশন টাইটেল ১৮px bold, হিরো টাইটেল ৩২–৪৮px bold, বাটন ১৪–১৬px semibold।
- বাংলা ফন্ট: `Noto Sans Bengali` (Google Fonts) — লোডিং ফ্ল্যাশ এড়াতে `font-display: swap` + preload।

### ৪.৩ স্পেসিং ও রেডিয়াস
`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40` px স্কেল। Card radius 4px, button 4–6px, modal 8px, pill 999px, avatar 50%।

### ৪.৪ শ্যাডো ও z-index
```css
--shadow-card: 0 1px 2px rgba(0,0,0,.08);
--shadow-modal: 0 12px 40px rgba(0,0,0,.35);
--z-header: 100; --z-sidebar: 90; --z-bottom: 95;
--z-modal: 1000; --z-popup: 1100; --z-chat: 1200; --z-loader: 9999;
```

### ৪.৫ ব্রেকপয়েন্ট
| নাম | রেঞ্জ | শেল |
|---|---|---|
| `desktop-xl` | ≥1440 | Desktop shell, container 1200, 8 col |
| `desktop` | 1200–1439 | Desktop shell, container 1200, 8 col |
| `laptop` | 1024–1199 | Desktop shell, fluid, 6 col |
| `tablet` | 768–1023 | **Mobile shell** (hamburger), 4 col বড়, bottom bar |
| `mobile` | ≤767 | Mobile shell, 4 col ছোট |

> গুরুত্বপূর্ণ: iPad (820px) সাইটটি **mobile shell** ই দেখায় (`<html class="is-mobile">`), desktop sidebar নেই। শুধু কার্ড বড় ও gutter বেশি।

---

## ৫. লেআউট শেল (তিনটি)

### ৫.১ Desktop Shell (`components/layout/DesktopShell.tsx`)
```
┌──────────┬─────────────────────────────────────────────┐
│ Sidebar  │ Header (61px)                               │
│ 63/250px ├─────────────────────────────────────────────┤
│          │ .layout-desktop__body  (scroll container)    │
│          │   container 1200px, centered                 │
│          │   Hero → CategoryBar → Sections → Footer     │
└──────────┴─────────────────────────────────────────────┘
```
- Sidebar `position: fixed; left:0; top:0; height:100vh; width:63px` → expanded `250px` (transition 220ms ease-out)। টগল বাটন sidebar-এর top-left (~30,30)।
- Header `position: fixed; left:63px; right:0; height:61px; background:var(--bg-header)`; ভেতরে logo (189×25), ডানপাশে wallet pill, notification, avatar, ডিপোজিট বাটন।
- Body `margin-left:63px; padding-top:61px; height:100vh; overflow-y:auto`। **স্ক্রল কনটেইনার হলো `.layout-desktop__body`** — `<body>` নয়। full-page ক্যাপচারের জন্য একে `height:auto; overflow:visible` করতে হয় (এটাই ক্যাপচার ট্রিক)।
- Container `width:1200px; margin:0 auto`।
- Sidebar item: 63px collapsed-এ শুধু 24px আইকন, expanded-এ আইকন+লেবেল+chevron। Active item-এ বাম 3px লাইম বার + হালকা ব্যাকগ্রাউন্ড। Submenu (`স্পোর্ট` → SBO, SABA, CMD, BTI, HORSE, PINNACLE) accordion।

### ৫.২ Mobile Shell (`MobileShell.tsx`)
```
┌───────────────────────────────┐
│ Header 56px: ☰  logo  ⬇ 🎧    │
├───────────────────────────────┤
│ Horizontal category chips     │  ← scroll-x, active = green fill + caret
│ Hero carousel (edge-peek)     │
│ Promo marquee (🔊)            │
│ Section: হট গেম (4-col)        │
│ Section: প্রিয় (h-scroll)      │
│ Section: জনপ্রিয় গেমসমূহ       │
│ Footer + SEO text             │
├───────────────────────────────┤
│ Bottom bar: BDT | সাইন আপ | লগ ইন │  ← fixed (logged-out)
└───────────────────────────────┘
```
- Hamburger → slide-in drawer (width ~84%, max 320px) with all nav + close.
- Chat bubble bottom-right fixed (cxgenie widget) — ক্লোনে নিজের chat widget।
- PWA download banner (`1.1.1.1 WARP`) footer-এর উপরে।

### ৫.৩ Tablet Shell
একই mobile shell, কিন্তু:
- Header height ~84px (বড় logo, বড় আইকন)।
- Category chips বড় (icon 64px বৃত্ত, label 16px)।
- Game grid 4 column, card ~190×135 CSS px, gap 16px।
- Bottom bar 76px, বড় টেক্সট।

---

## ৬. কম্পোনেন্ট লাইব্রেরি (স্পেক)

| কম্পোনেন্ট | জ্যামিতি | বিস্তারিত |
|---|---|---|
| `Header` | 61px | bg brand, logo বামে (desktop-এ centered-ish 189×25), ডানে: wallet `৳ 0 / বোনাস ৳ 0`, bell, user, `ডিপোজিট` pill, live dot |
| `Sidebar` | 63↔250 | fixed, 14 nav row, hover bg `rgba(255,255,255,.08)`, active left-bar |
| `CategoryChip` | 72×72 (mob) | বৃত্ত আইকন + লেবেল, active `#147B44` fill + white text + bottom caret |
| `HeroCarousel` | 1200×342 (desk) | 3–5 slide, arrows, dots, autoplay 5s, drag/swipe |
| `PromoMarquee` | h 36 | 🔊 + scrolling text, brand bg |
| `SectionTitle` | h 28 | বাম 4px লাইম বার + 18px bold |
| `GameCard` | 193×156 (desk 8-col) | thumb 100%×115, bottom title 13px white, radius 4, hover lift, provider watermark |
| `GameCardLarge` | ~382×270 | 2-col (mobile popular) |
| `ProviderTabs` | h 44 | `অল`, `🔥JILI`, `🔥PG`, … scroll-x, active pill |
| `JackpotBanner` | 1200×250 | `darazplay × JILI Jackpot`, MINI/GRAND/MAJOR值, gold frame |
| `SortDropdown` | 150×34 | `সুপারিশ করা` |
| `Modal` | 480–560 wide | backdrop blur, radius 8, header + X, scrollable body |
| `PopupPage` | full/sheet | `.popup-page--active` → `.popup-page-main__container` scroll |
| `WinnerBoard` | 720×640 | podium top-3, countdown, prize list, tabs daily/weekly |
| `Countdown` | mm:ss | monospace-ish, red when <2min |
| `Toast` | top-center | success/error, 3s |
| `Skeleton` | shimmer | card/row |

---

## ৭. লোডিং স্ক্রিন + লোগো অ্যানিমেশন (সঠিক স্পেক)

**স্ক্রিনশট:** `32/33/34 - Loading Animation - Frame 1/2/3`, `35–39 - Loading Animation Logo - Frame 01…21`, `40 - Loading Animation 24-Frame Sprite Sheet`।

### ৭.১ আসল বাস্তবতা (live DOM)
```html
<mcd-loader-box>
  <div class="loading-mask"></div>            <!-- fullscreen #DFDBDA -->
  <div class="loader-box">
    <div class="movie-box">
      <video autoplay muted loop playsinline>
        <source type="video/webm" src="/assets/images/animation/loader.webm">
        <source type="video/quicktime" src="/assets/images/animation/loader.mov">
      </video>
    </div>
  </div>
</mcd-loader-box>
```
- ভিডিও: **150×150**, **duration 0.96s**, **25fps**, **24 frames**, loop, muted, autoplay।
- রেন্ডার সাইজ: **70×73 CSS px**, viewport-এর ঠিক কেন্দ্রে (1920×1080-এ x≈925, y≈503)।
- ব্যাকগ্রাউন্ড: `#DFDBDA` (loading mask `position:fixed; inset:0`)।
- ভিডিওতে যা আছে: 3D "daraz" (সাদা/ধূসর, উপরে) + "play" (হলুদ `#FFD400`, নিচে), তার নিচে **pill-shaped ডার্ক ট্র্যাক** যার ভেতরে **সবুজ প্রোগ্রেস বার বাম→ডান** ভরে, শেষে আবার খালি হয়ে loop।

### ৭.২ ফ্রেম-বাই-ফ্রেম টাইমলাইন (24fps→25fps সোর্স থেকে)
| ফ্রেম | সময় | লোগো | প্রোগ্রেস বার |
|---|---|---|---|
| 01 | 0.00s | daraz + play পুরো, স্থির | খালি, বামে ছোট সবুজ ডট |
| 02–04 | 0.04–0.16s | হালকা 3D শাইন সুইপ | ~15% সবুজ |
| 05–06 | 0.16–0.24s | শাইন | ~25% |
| 07–09 | 0.24–0.36s | শাইন | ~40% |
| 10–12 | 0.36–0.48s | শাইন | ~55% |
| 13–15 | 0.48–0.60s | শাইন | ~70% |
| 16–18 | 0.60–0.72s | শাইন | ~85% |
| 19–20 | 0.72–0.80s | শাইন | 100% (পুরো সবুজ) |
| 21–24 | 0.80–0.96s | শাইন | ডান থেকে খালি হতে শুরু → আবার ফ্রেম 01 |

> মূল ভিডিও `/assets/images/animation/loader.webm` (৫২ KB) — ক্লোনে হুবহু এই অ্যাসেট ব্যবহার করুন (বা এখান থেকে রি-ক্রিয়েট)।

### ৭.৩ CSS/HTML রি-ক্রিয়েশন (ভিডিও ছাড়া)
```html
<div class="boot-mask">
  <div class="boot-logo">
    <img src="/assets/brand/darazplay-loader.svg" alt="daraz play" />
    <div class="boot-track"><span class="boot-fill"></span></div>
  </div>
</div>
```
```css
.boot-mask{position:fixed;inset:0;background:#DFDBDA;display:grid;place-items:center;z-index:9999}
.boot-logo{width:70px;display:flex;flex-direction:column;align-items:center;gap:6px}
.boot-logo img{width:70px;height:52px;object-fit:contain}
.boot-track{width:64px;height:9px;border-radius:999px;background:#2b2b2b;
  box-shadow:inset 0 1px 3px rgba(0,0,0,.8);overflow:hidden}
.boot-fill{display:block;height:100%;width:0;border-radius:999px;
  background:linear-gradient(90deg,#0B5D33,#22C55E 55%,#7CF7A8);
  animation:bootFill .96s cubic-bezier(.4,0,.2,1) infinite}
@keyframes bootFill{
  0%{width:0} 80%{width:100%} 100%{width:100%;opacity:0}
}
/* লোগো শাইন (ঐচ্ছিক): */
.boot-logo img{animation:bootShine .96s linear infinite}
@keyframes bootShine{0%,100%{filter:brightness(1)}50%{filter:brightness(1.25)}}
```
- লোডিং শেষে 300ms fade-out (`opacity:0`, `.is-done`)।
- `prefers-reduced-motion` হলে স্ট্যাটিক ফ্রেম + shimmer বন্ধ।

### ৭.৪ লোগো অ্যাসেট স্পেক
- "daraz": গোলাকার, হালকা 3D এক্সট্রুশন, সাদা→ধূসর গ্রেডিয়েন্ট, ড্রপ শ্যাডো।
- "play": হলুদ `#FFD400`, একই 3D এক্সট্রুশন, "daraz"-এর নিচে ডানে।
- ফাইল: `loader.svg` (ভেক্টর), `logo.svg` (হেডার, 189×25), `logo-white.svg`, `favicon.ico`।

---

## ৮. রাউট ম্যাপ

| রুট | পেজ | শেল | নোট |
|---|---|---|---|
| `/bd/bn` | Home | both | hero + সব সেকশন |
| `/bd/bn/hot-games`* | Hot Games | both | `*` slug অনুমান; লাইভে `?category=`-ও হতে পারে |
| `/bd/bn/slot` | Slots | both | provider grid |
| `/bd/bn/slot?vendor=awcv2_pg` | Provider (PG) | both | filtered grid |
| `/bd/bn/crash` | Crash | both | |
| `/bd/bn/casino` | Casino | both | live dealer |
| `/bd/bn/sport` | Sport | both | SBO/SABA/CMD/BTI/HORSE/PINNACLE |
| `/bd/bn/arcade` | Arcade | both | |
| `/bd/bn/table` | Table | both | |
| `/bd/bn/lottery` | Lottery | both | |
| `/bd/bn/fishing` | Fishing | both | |
| `/bd/bn/promotion` | Promotion | both | |
| `/bd/bn/winner-board` | Winner Board | popup | drawer → `বিজয়ীদের তালিকা` |
| `/bd/bn/not-found` | 404 | both | contact-ও এখানে রিডাইরেক্ট |
| `/bd/bn/account-login-quick` | Login | both | popup/route |
| `/bd/bn/register` | Register | both | multi-step modal |
| game launch | overlay/new tab | both | section 10 |

`?vendor=` প্যারামিটারই প্রোভাইডার ফিল্টার করে (যেমন `awcv2_pg`)।

---

## ৯. পেজ-বাই-পেজ স্পেসিফিকেশন (A → Z)

### A. Home — `01 - Home` (desktop) / `01 - Home` (mobile) / `01 - Home (Top)` (iPad)
ক্রম (উপর থেকে):
1. **Header** (উপরে ৫.১)।
2. **Hero carousel** 1200×342: বাংলা অফার (যেমন "আনলিমিটেড ডিপোজিট বোনাস ৭%", "মাসের সেরা ব্র্যান্ড DESHI777", "HYEVIP"), CTA `বিস্তারিত`/`এখনই খেলুন`, ডানে নারী মডেল/গেম আর্ট, বাম-ডান তীর, নিচে dots।
3. **Promo marquee** (h 36): 🔊 + "৭% বোনাস…" স্ক্রলিং।
4. **Category bar** (h 76, bg `#147B44`): 9–10 আইটেম — হট গেম, স্লট, ক্র্যাশ, ক্যাসিনো, স্পোর্ট, আর্কেড, টেবিল, লটারি, ফিশিং। Active = হালকা সবুজ ট্যাব + caret।
5. **Section "হট গেম"** — 8 col (desktop) / 4 col (mobile/iPad), 4 rows (32 কার্ড), প্রতিটি card: thumbnail + নাম (provider code prefix)।
6. **Section "প্রিয়"** — 4 বড় ব্যানার (ক্রিকেট ম্যাচ কার্ড: SOUTH AFRICA vs BANGLADESH, NEPAL vs INDIA, Melbourne vs Perth; তারিখ+সময়)।
7. **Section "জনপ্রিয় গেমসমূহ"** — 6 বড় কার্ড (Lucky Jaguar 500, Super Ace Speed, Fortune Gems 500, Super Ace Speed, Gates of Olympus, Fortune Ace)।
8. **Footer**: অফিসিয়াল পার্টনার (HEYVIP), কমিউনিটি ওয়েবসাইট (FB, Telegram, WhatsApp, X), মুল্য পরিশোধ পদ্ধতি (Bank, bKash, Nagad, Rocket, Upay, OKWallet, SureCash, crypto), লিংক সারি (আমাদের সম্পর্কে, যোগাযোগ করুন, গোপনীয়তা নীতি, শর্তাবলী, রিফান্ড ও প্রিভেনশন, দায়িত্বশীল প্রেমিং, এফিলিয়েট), SEO প্যারাগ্রাফ, Best Quality Platform + copyright।
9. **Floating**: PWA download banner (Web App ★★★★★ Download), chat bubble।

### B. Hot Games — `02 - Hot Games`
হিরো ছাড়া; সেকশন টাইটেল + 8/4 col grid; infinite scroll / "আরও দেখান"।

### C. Slots — `03 - Slots` / `03 - Slots (mobile)` / `04 - Slots Page` (iPad)
- **Jackpot banner** (1200×250): `darazplay × JILI Jackpot`, MINI / GRAND / MAJOR (লাইভ কাউন্টার, যেমন 2,796.23 / 1,017,498.04 / 77,046.46), gold frame, genie art।
- **Provider tabs**: `অল`, `🔥JILI`, `🔥PG`, `🔥MONOPOLY`, `🔥FC`, `🔥PP`, `🔥JDB`, `🔥COMBO`, `🔥LETSGO`, `🔥MG`, `YELLOWBAT`, `FASTSPIN`, `SG`, `NEXTSPIN`, `LUCKY365`, `FIVEG`, `RICH88`, `ACEWIN`, `BTG`, `CG`, `CQ9`, `DRAGOONSOFT`, `GTF`, `HABANERO`, `HACKSAW`, `IDN`, `KM`, `MICROSLOT`, `MIMINETENT`, `NLC`, `OCTOPLAY`, `P8`, `PLAYSTAR`, `PLAYTECH`, `RELAX`, `RT`, `YGGDRASIL`, `YL`, `INJOY`, `Joker`, `KA`, `WorldMatch`, `MAHA`।
- **Section "স্লট"** + ডানে `সুপারিশ করা` sort dropdown।
- **Provider grid (all)**: 8 col home-style card (desktop), 2 col (mobile), 4 col (iPad)।
- **Provider page (PG)**: 6 col বড় কার্ড (desktop 193×156→~190×175), প্রতি কার্ডে provider watermark `PG` + heart (favorite), title `PG Wild Bounty Sh…`। Mobile 2 col, iPad 4 col।

### D. Crash — `04 - Crash`
Aviator, AviaX, FlyX, Crazy Time — 8/4 col, pilot/rocket art।

### E. Casino — `05 - Casino`
Live dealer: Sexy Baccarat, Crazy Time, Monopoly Live, Dream Catcher — বড় টাইল।

### F. Sport — `06 - Sport`
ক্রিকেট ম্যাচ কার্ড (team flag, tournament, date/time), left sub-nav providers SBO/SABA/CMD/BTI/HORSE/PINNACLE।

### G. Arcade — `07 - Arcade`
Mines, Plinko, Dice, Keno, Limbo — 8/4 col।

### H. Table — `08 - Table`
Roulette, Blackjack, Baccarat, Poker — 8/4 col।

### I. Lottery — `09 - Lottery`
Lottery/color prediction টাইল।

### J. Fishing — `10 - Fishing`
Fishing War, Jackpot Fishing, Dragon Fortune — 8/4 col।

### K. Promotion — `11 - Promotion`
- ফিল্টার chips (সব/ডিপোজিট/ক্যাশব্যাক/রেফারেল)।
- বড় promo card: ইমেজ + শিরোনাম + শর্ত + `এখনই অংশ নিন`।
- খালি অবস্থায় illustration।

### L. Winner Board — `12 - Winner Board (Popup)`
- Modal 720×640 (desktop), full-sheet (mobile)।
- Top-3 podium (Gold/Silver/Bronze avatar + নাম + prize `৳`), countdown (`02:14:55`), নিচে টেবিল (rank, user, prize, time), tab: দৈনিক/সাপ্তাহিক/মাসিক।
- মোবাইলে drawer → `বিজয়ীদের তালিকা` থেকেই খোলে (সরাসরি URL কাজ করে না)।

### M. VIP Program — `13 - VIP Program (Guide)`
গাইড ডোমেইনে: VIP tier কার্ড (Bronze→Diamond), beneficios, `আবেদন করুন`।

### N. Referral — `14 - Referral (Guide)`
রেফারেল লিংক, কপি বাটন, কমিশন টেবিল, স্ট্যাটাস।

### O. Chat Widget — `15 - Chat Widget (Popup)`
বট welcome bubble, quick replies, input, minimize। (মূল সাইটে cxgenie widget; ক্লোনে নিজস্ব।)

### P. 404 — `16 - 404 Page`
`404`, `পেইজটি পাওয়া যাচ্ছেনা`, `হোম পেইজ` বাটন, `কাস্টমার সার্ভিসের সাথে যোগাযোগ করুন`। Contact-ও এখানে রিডাইরেক্ট।

### Q. Login — `19 - Login (Popup)` / `17 - Login` (mobile)
- Username/phone, password, `পাসওয়ার্ড ভুলে গেছেন?`, `লগ ইন` CTA, `রেজিস্টার করুন` লিংক, demo creds hint (মূল সাইটে)।
- মোবাইলে full-page, ওপরে লোগো + ব্যানার slider।

### R. Signup — `20/21 - Signup` / `18/19` (mobile)
Multi-step:
1. Currency select (BDT), username, password + live rules (৮+ অক্ষর, বড়/ছোট হাতের, সংখ্যা, বিশেষ চিহ্ন), confirm password।
2. Phone `+880` prefix, OTP, referral code (optional), terms checkbox, `সাবমিট`।
- মোবাইলে একটি scroll-able ফর্মে দুটি ধাপ।

### S. Deposit — `22–26` (desktop) / `20–23` (mobile)
Modal/সheet ধাপ:
1. **প্রমোশন** select (কোনোটি/৭% বোনাস…)।
2. **পেমেন্ট মেথড**: নগদ, বিকাশ, রকেট, UPay, Tunepay (লোগো + নাম)।
3. **চ্যানেল** (method অনুযায়ী): `AP-ক্যাশ আউট`, `SP-ক্যাশ আউট`, `SP-ক্যাশ আউট অটো`, `EP-সেন্ড মানি`, `SP-সেন্ড মানি`, `P2P-সেন্ড মানি`।
4. **অ্যামাউন্ট প্রিসেট**: ২,০০০ / ৫,০০০ / ১০,০০০ / ১৫,০০০ / ২০,০০০ / ৩০,০০০ / ১,০০০ / ১০০ (radio)।
5. `সাবমিট` → নতুন ট্যাব/উইন্ডো: **AutoPay** `ক্যাশ আউট` পেজ।
6. AutoPay: ২০:০০ কাউন্টডাউন, masked agent নম্বর, `ক্যাশ আউট ফ্রম` select (শুধু নিজের নম্বর), TrxID ইনপুট, `সাবমিট করুন`।
- সফল হলে deposit pending → admin/auto match → wallet credit + bonus।

### T. Withdraw — `41/42/43/44/45` (desktop) / `33/34` (mobile) / `14/15` (iPad) ; পুরনো ব্লকড স্টেট `27/24`
**ভেরিফায়েড (বর্তমান লাইভ) UI — স্ক্রিনশট 41–45 / 33–34 / 14–15:**
- পপআপ শিরোনাম **`ফান্ডস`** (উপরে ডানে ✕)। ডেস্কটপে মডাল **375 × 700 px**, স্ক্রলেবল বডি; মোবাইল/iPad-এ **ফুল-স্ক্রিন শিট** (নিচে মোবাইল বটম-নেভ দৃশ্যমান)।
- **ট্যাব:** `ডিপোজিট` (গাঢ় সবুজ, inactive) · `উইথড্র` (হলুদ `#F2C200` বাটন, গাঢ় টেক্সট, active)।
- **ওয়ালেট প্যানেল:** গাঢ় সবুজ ব্লক, `মেইন ওয়ালেট` + রিফ্রেশ আইকন, নিচে বড় ব্যালেন্স (`৳ 0`)।
- **`পেমেন্ট পদ্ধতি`** কার্ড: ৩+২ গ্রিড — `নগদ` (নির্বাচিত: সবুজ বর্ডার + কোণায় ✓), `বিকাশ`, `রকেট`, `UPay`, `Tunepay`। প্রতিটি সাদা কার্ডে উপরে লোগো, নিচে নাম।
- **`এমাউন্ট`** কার্ড: ডানে রেঞ্জ `৳ ৩০০.০০ - ৳ ২৫,০০০.০০`; ৪×২ চিপ (বাংলা সংখ্যায়): `৩০০ · ১,০০০ · ২,০০০ · ৫,০০০ / ১০,০০০ · ১৫,০০০ · ২০,০০০ · ২৫,০০০`; নিচে read-only অ্যামাউন্ট ডিসপ্লে (`0.00`)।
- **`ফোন নম্বর নির্বাচন করুন`** কার্ড: নির্বাচিত নম্বর সবুজ গ্রেডিয়েন্ট টাইলে ✓ সহ `+880 1994339725`; নিচে `－Support up to 5 phone number－`; বেগুনি **`+ Add Phone Number`** বাটন (সর্বোচ্চ ৫টি নম্বর)।
- **`সাবমিট`** — ফুল-উইডথ সবুজ বাটন। ব্যালেন্স ০ হলে ক্লিকে **`নোটিফিকেশন`** ডায়ালগ: *"প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়"* (স্ক্রিনশট 45)।
- **নিয়ম:** min ৳৩০০ · max ৳২৫,০০০/অনুরোধ; balance ≥ amount; KYC approved; wagering সম্পন্ন; একসাথে একাধিক pending নয়।
- **পুরনো KYC-ব্লকড স্টেট (27/24):** `ভেরিফিকেশন প্রয়োজন` নোটিশ + `ভেরিফাই করুন`, methods locked (opacity .45), submit disabled — এই স্টেট ক্লোনেও রাখতে হবে (নতুন/অ-ভেরিফায়েড ইউজারের জন্য)।

### U. KYC — `28 - Withdraw - KYC Verification` / `25` (mobile)
`ব্যক্তিগত তথ্য` ফর্ম: পুরো নাম, জন্ম তারিখ (DD/MM/YYYY), ভেরিফাইড ফোন `+880 1994339725`, ইমেইল, NID/ডকুমেন্ট আপলোড (সামনে/পিছনে), সেলফি, `জমা দিন`।
- স্ট্যাটাস: `অপেক্ষমাণ` / `অনুমোদিত` / `বাতিল`।

### V. Provider Page — `29 - Slots - PG Provider` / `26` (mobile) / `06/07` (iPad)
- Jackpot banner + provider tabs (active PG) + section title `স্লট` + sort + grid + footer।
- URL `?vendor=awcv2_pg`; provider code ↔ vendor id ম্যাপিং section 11-এ।

### W. Game Launch — `30 - Game Launch (Splash)` / `31 - Gameplay` / `27/28` (mobile) / `08/09` (iPad)
- Desktop: নতুন ট্যাব, aggregator splash (Pocket Games Soft, `GET STARTED`), তারপর গেম।
- Tablet/Mobile: **full-screen overlay** — উপরে brand header (logo + X), নিচে iframe (100%×calc(100dvh-44px))।
- Splash: গেম আর্ট, টাইটেল, `WIN WITH GOLD FRAMED SYMBOLS & MULTIPLIER UP TO X1024!`, loading `Loading resources [64%]`, `GET STARTED` লাল বাটন, PG/MGA/BMM লোগো।
- গেমপ্লে: রিল, balance `Tk0.00`, bet `Tk2.00`, spin, +/-, autoplay, feature buy।

---

## ১০. গেম লঞ্চ ইন্টিগ্রেশন (গুরুত্বপূর্ণ)

### ১০.১ ফ্লো
```
GameCard click
  → POST /api/games/launch { gameId, vendor, platform:"web"|"h5", locale:"bn" }
  → { launchUrl, token }
  → desktop: window.open(launchUrl, "_blank")
  → tablet/mobile: <GameLaunchOverlay src={launchUrl} />
```

### ১০.২ লঞ্চ URL প্যাটার্ন (লাইভে দেখা)
```
https://m.<aggregator-domain>/135/index.html
  ?ot=<one-time-token>
  &btt=1
  &ops=pdp<ts>-pdpdppm<id>-<hash>
  &l=en
  &ao=<opaque>
  &or=<opaque>
  &__hv=<signature>
  &__sv=<signature>
```
- `<aggregator-domain>` ঘুরে ফিরে আসে (উদাহরণ: `u2uyu876x.com`, `zmcyu9ypy.com`, `cp1.cc1ps.com`) — রেডাইরেক্টর পুল।
- `cc1ps.com/page/login/launchGame.jsp?url=...` — লঞ্চ গেটওয়ে।
- টোকেন one-time; রিলোড করলে `Network is busy` দেখায়। তাই ওভারলে ওপেন করার পর **রিলোড করবেন না**।

### ১০.৩ ওভারলে স্পেক
```tsx
<div className="fixed inset-0 z-[1100] bg-black flex flex-col">
  <header className="h-11 bg-[var(--bg-header)] flex items-center justify-between px-3">
    <Logo className="h-6" />
    <button aria-label="বন্ধ করুন" onClick={close}>✕</button>
  </header>
  <iframe src={launchUrl} className="flex-1 w-full border-0" allow="fullscreen; autoplay" />
</div>
```
- `close` → iframe unmount + state clear (নতুন করে খেলতে নতুন টোকেন)।
- Orientation lock (mobile), fullscreen API।

### ১০.৪ থার্ড-পার্টি নির্ভরতা
গেম রেন্ডারিং আমাদের নিয়ন্ত্রণে নয়; ক্লোনে **ডেমো/মক লঞ্চ পেজ** রাখুন (PG splash-এর ক্লোন) যাতে ডেমোতে সম্পূর্ণ ফ্লো দেখা যায়, আর প্রোডাকশনে আসল aggregator URL।

---

## ১১. ডেটা মডেল: ক্যাটাগরি, প্রোভাইডার, গেম

### ১১.১ ক্যাটাগরি
```ts
type Category = { id:number; slug:string; nameBn:string; icon:string; order:number };
// hot-games, slot, crash, casino, sport, arcade, table, lottery, fishing
```

### ১১.২ প্রোভাইডার (কোড ↔ vendor)
| নাম | কোড | vendor |
|---|---|---|
| JILI | JILI | `awcv2_jili` |
| Pocket Games Soft | PG | `awcv2_pg` |
| Monopoly | MONOPOLY | `awcv2_monopoly` |
| FaChai | FC | `awcv2_fc` |
| Pragmatic Play | PP | `awcv2_pp` |
| JDB | JDB | `awcv2_jdb` |
| Combo | COMBO | `awcv2_combo` |
| LetsGo | LETSGO | `awcv2_letsgo` |
| MicroGaming | MG | `awcv2_mg` |
| YellowBat | YELLOWBAT | `awcv2_yellowbat` |
| FastSpin | FASTSPIN | `awcv2_fastspin` |
| ... | ... | `awcv2_<lowercase>` |

### ১১.৩ গেম
```ts
type Game = {
  id: string;            // "pdpdppm200023125290"
  name: string;          // "Wild Bounty Showdown"
  provider: string;      // "PG"
  vendor: string;        // "awcv2_pg"
  category: string;      // "slot"
  thumb: string;         // https://img.d4040p.com/upload/gam...
  watermark?: string;    // provider logo overlay
  isHot?: boolean; isNew?: boolean; isFavorite?: boolean;
  jackpot?: { mini:number; grand:number; major:number };
  launchId?: string;
};
```
**হোমের হট গেম (ক্রম অনুযায়ী):** HEYVIP Super Ace, Fortune Garuda 500 JACKPOT, Super Elements 2, DJ Boom Boom, Chinese New Year Moreways, Super VIP, Pharaoh Fortune, Cricket Hero Ⅱ, Super Ace, Super Ace Deluxe, Fortune Garuda 1000, Boxing King, Super Ace II, Circus Joker 4096, Fortune Garuda 500, Fortune Gems 500, Match Odds, Aviator, AviaX, FlyX, Crazy Time, Sexy Baccarat, Wild Bounty Showdown, Magic Ace Wild Lock, Treasures of Aztec, HEYVIP Super Elements, Dragon Gems Wilds, Anubis Wrath, Fortune Gems 3, Money Coming, HEYVIP Gates of Super, Sweet Bonanza POP.

**PG গ্রিড (২৪টি):** Wild Bounty Showdown, Treasures of Aztec, Anubis Wrath, Lucky Neko, Asgardian Rising, Cocktail Nights, Pinata Wins, Wild Bandito, Bakery Bonanza, Double Fortune, Fortune Rabbit, Mahjong Ways, Wild Ape #3258, Dream of Macau, Ganesha Fortune, Gemstones Gold, Legend of Perseus, Mahjong Ways 2, Midas Fortune, Mystic Potion, Poker Kingdom, Alchemy Gold, Alibaba's Cave, Battleground Royale … (আরও: Bikini Paradise, Buffalo Win, Butterfly Blossom, Cash Mania, Captains Bounty, Choco Delight, Circus Delight, Cruise Royale, Crypto Gold, Deadly 7s, Dreams of Fortune, Dragon Delight, Dragon Hatch, Dragon Treasure, Egypt's Book of Mystery, Fortune Ox, Fortune Tiger, Fruity Candy, Ganesha Gold, Ganesha Fortune…)।

---

## ১২. অথেন্টিকেশন, ওয়ালেট, সেশন

- **Auth:** username/phone + password; JWT access (15m) + refresh (7d) httpOnly cookie; device fingerprint; captcha on 3 failed attempts।
- **Wallet:** `main` + `bonus`, atomic ledger (double-entry), `balance = SUM(credits) - SUM(debits)`।
- **Session:** server session list (device, IP, lastSeen), "logout all"।
- **Verification:** phone OTP (SMS), email optional; KYC manual/auto।

---

## ১৩. ডিপোজিট স্টেট মেশিন

```
idle → methodSelected → channelSelected → amountSelected → submitting
     → pending(trxId) → [auto-match | manual-review] → credited | rejected
```
- Min ১০০, max ৩০,০০০/transaction (configurable), presets section 9-S।
- AutoPay পেজ আলাদা অরিজিন; কাউন্টডাউন 20:00; 만료 হলে `মেয়াদ শেষ` + retry।
- TrxID ফরম্যাট: alphanumeric 8–20; duplicate চেক।
- বোনাস: ৭% (max ১,০০০), wagering 3×।

## ১৪. উইথড্র + KYC স্টেট মেশিন

```
withdrawable = kyc=="approved" && main>=amount && wageringDone && !selfExcluded
idle → method → amount → confirm → pending → approved(paid) | rejected(refund)
```
- Methods: বিকাশ, নগদ, রকেট, ব্যাংক ট্রান্সফার (KYC নামের সাথে মিলতে হবে)।
- Fee: 0–2% (config), min ৫০০, max ৫০,০০০/দিন।
- KYC না থাকলে UI: methods `disabled` + `opacity:.45`, `ভেরিফিকেশন প্রয়োজন` ব্যানার, submit disabled (স্ক্রিনশট 27/24)।
- KYC ফর্ম (28/25): নাম, DOB, ফোন (prefilled verified), ইমেইল, NID front/back, selfie, address।

---

## ১৫. বাংলা কপি ডেক (হুবহু)

```
হোম · হট গেম · স্লট · ক্র্যাশ · ক্যাসিনো · স্পোর্ট · আর্কেড · টেবিল · লটারি · ফিশিং · প্রমোশন
বিজয়ীদের তালিকা · VIP · ডাউনলোড · যোগাযোগ করুন
ডিপোজিট · উইথড্র · মেইন ওয়ালেট · বোনাস ওয়ালেট · ব্যালেন্স
সাইন আপ · লগ ইন · লগ আউট · রেজিস্টার করুন · পাসওয়ার্ড ভুলে গেছেন?
সাবমিট · সাবমিট করুন · বাতিল · নিশ্চিত করুন · বন্ধ করুন · আরও দেখান · বিস্তারিত · এখনই খেলুন
সুপারিশ করা · সব · অফিসিয়াল পার্টনার · কমিউনিটি ওয়েবসাইট · মুল্য পরিশোধ পদ্ধতি
আমাদের সম্পর্কে · যোগাযোগ করুন · গোপনীয়তা নীতি · শর্তাবলী · দায়িত্বশীল প্রেমিং · এফিলিয়েট
পেইজটি পাওয়া যাচ্ছেনা · হোম পেইজ · কাস্টমার সার্ভিসের সাথে যোগাযোগ করুন
ভেরিফিকেশন প্রয়োজন · ভেরিফাই করুন · ব্যক্তিগত তথ্য · জমা দিন · অপেক্ষমাণ · অনুমোদিত · বাতিল
ক্যাশ আউট · ক্যাশ আউট ফ্রম · ট্রানজেকশন আইডি · সময় বাকি · মেয়াদ শেষ
প্রমোশন · চ্যানেল · পরিমাণ · ন্যূনতম · সর্বোচ্চ · ফি · কমিশন
Best Quality Platform · © 2026 DarazPlay কর্তৃপক্ষ। সমস্ত অধিকার সংরক্ষিত।
```
> ব্র্যান্ড বদলালে শুধু `DarazPlay` → নতুন নাম (SEO প্যারাগ্রাফ, copyright, title, alt)।

---

## ১৬. অ্যাসেট ইনভেন্টরি

| অ্যাসেট | সোর্স | নোট |
|---|---|---|
| Logo (header, white/yellow) | `#147B44` ব্যাকগ্রাউন্ডে | 189×25 |
| Loader video | `/assets/images/animation/loader.webm` | 150×150, 0.96s |
| Category icons | `img.d4040p.com/dp/h5/assets/images/icon-set/theme-icon/icon-*.png` | slot, crash, casino, sport, arcade, table, lottery, fishing, hot-games |
| Game thumbnails | `img.d4040p.com/upload/gam...` | lazy |
| Hero banners | `/assets/banners/*` | বাংলা টেক্সট baked-in |
| Payment logos | `/assets/payments/*` | bKash, Nagad, Rocket, Upay, OKWallet, SureCash, Bank, Crypto |
| Partner logos | HEYVIP, MGA, BMM, 18+ | footer |
| Fonts | Noto Sans Bengali | self-host |

---

## ১৭. রেসপন্সিভ ম্যাট্রিক্স (সঠিক সংখ্যা)

| Breakpoint | Shell | Header | Sidebar | Container | Home grid | Provider grid | Card | Gap |
|---|---|---|---|---|---|---|---|---|
| 1920 | desktop | 61 | 63/250 | 1200 | 8 | 6 | 193×156 | 12 |
| 1440 | desktop | 61 | 63/250 | 1200 | 8 | 6 | 193×156 | 12 |
| 1280 | desktop | 61 | 63/250 | 1200 | 8 | 6 | ~180×148 | 10 |
| 1024 | desktop | 61 | 63/250 | fluid | 6 | 5 | ~150×130 | 10 |
| 820 (iPad) | mobile | ~84 | — | fluid, 16px pad | 4 | 4 | ~190×135 | 16 |
| 768 | mobile | 72 | — | fluid | 4 | 4 | ~175×130 | 12 |
| 430 | mobile | 56 | — | fluid | 4 | 2 | ~96×120 | 8 |
| 390 | mobile | 56 | — | fluid | 4 | 2 | ~88×112 | 8 |
| 360 | mobile | 56 | — | fluid | 4 | 2 | ~80×104 | 6 |

> মোবাইল হোম ৪ কলাম, প্রোভাইডার পেজ ২ কলাম — এটি স্ক্রিনশটে স্পষ্ট।

---

## ১৮. রিবিল্ড রোডম্যাপ (Gemini-র জন্য ধাপে ধাপে)

**ধাপ ১ — Foundation**
1. Angular 21 standalone + SSR + TS + Tailwind + Router + PWA।
2. `tokens.css` + ৫টি theme JSON + `ThemeService`।
3. `Loader` (section 7), `Logo`, `Button`, `Input`।

**ধাপ ২ — Shells**
4. `DesktopShell` (sidebar 63↔250, header 61, container 1200)।
5. `MobileShell` (hamburger, chips, bottom bar) + `TabletShell` override।
6. Router + 404।

**ধাপ ৩ — Home**
7. Header + Hero carousel + marquee + category bar।
8. SectionTitle + GameCard + GameGrid (8/4/2)।
9. Match cards (প্রিয়) + popular large cards + Footer + PWA banner + chat।

**ধাপ ৪ — Category & Provider**
10. `CategoryPage` + `SlotPage` + JackpotBanner + ProviderTabs + sort।
11. `ProviderPage` (`?vendor=`), 6-col desk / 4 iPad / 2 mobile।

**ধাপ ৫ — Game Launch**
12. `GameLaunchOverlay` + demo splash + `GET STARTED` + mock reel।

**ধাপ ৬ — Auth & Wallet**
13. Login/Signup modals + validation + mock JWT।
14. Wallet store + header pill + history।

**ধাপ ৭ — Deposit / Withdraw / KYC**
15. Deposit modal (steps) + AutoPay page (20:00 countdown, copy, TrxID)।
16. Withdraw + KYC + locked/unlocked states + success/failure।

**ধাপ ৮ — Polish**
17. Winner Board, VIP, Referral, Chat, Promotion।
18. Pixel QA (section 19), Lighthouse ≥90, a11y, reduced-motion।

---

## ১৯. পিক্সেল-পারফেক্ট QA চেকলিস্ট (স্ক্রিনশট কী)

### Desktop
- [ ] `01` header 61px, logo 189×25, sidebar 63px, hero 1200×342, cat bar 76px, 8-col grid, card 193×156, footer 4 কলাম।
- [ ] `02–11` প্রতিটি ক্যাটাগরিতে সেকশন টাইটেল + সঠিক গ্রিড; হিরো বাদ।
- [ ] `12` winner modal 720×640, podium, countdown।
- [ ] `13/14` guide-পেজ লেআউট (আলাদা ডোমেইন)।
- [ ] `15` chat widget bottom-right, welcome bubble।
- [ ] `16` 404 center, `হোম পেইজ` বাটন।
- [ ] `17` sidebar 250px, লেবেল+chevron; `18` স্পোর্ট submenu (SBO…PINNACLE)।
- [ ] `19` login modal; `20/21` signup দুই স্ক্রল।
- [ ] `22–26` deposit ধাপ + AutoPay + countdown (19:17→18:32) + TrxID।
- [ ] `27` withdraw locked (KYC notice, disabled); `28` KYC ফর্ম।
- [ ] `41/42` verified withdraw (methods/amount + phone/submit), `43/44` বিকাশ + ৳১,০০০ + ফোন সিলেক্টেড, `45` insufficient-balance notification।
- [ ] `29` provider PG 6-col + jackpot; `30` splash; `31` gameplay।
- [ ] `32–34` loading full-screen; `35–40` লোগো ফ্রেম/স্প্রাইট।

### Mobile (390×844, DPR2)
- [ ] `00` drawer; `01` header 56 + chips + 4-col + bottom bar।
- [ ] `02–11` সেকশন সুইচ (chip tap)।
- [ ] `12` winner sheet; `13/14` guide; `15` 404; `16` chat।
- [ ] `17` login; `18/19` signup।
- [ ] `20–23` deposit + AutoPay।
- [ ] `24` withdraw locked; `25` KYC।
- [ ] `33/34` verified withdraw (top + bottom/submit)।
- [ ] `26` provider 2-col; `27` splash; `28` gameplay; `29–32` loader।

### iPad (820×1180, DPR2)
- [ ] `01/02` mobile shell, 4-col, বড় header, bottom bar।
- [ ] `03` drawer; `04/05` slot; `06/07` provider 4-col।
- [ ] `08` splash overlay (brand header + X); `09` gameplay।
- [ ] `10` login; `11/12` signup; `13` logged-in home।
- [ ] `14/15` verified withdraw (full-screen sheet, 2 scroll states)।

### Cross-cutting
- [ ] সব বাংলা স্ট্রিং হুবহু; ৳ প্রতীক; সংখ্যা ফরম্যাট `1,017,382.84`।
- [ ] hover/focus/active/disabled সব স্টেট।
- [ ] reduced-motion, keyboard focus ring, alt টেক্সট।
- [ ] চার ব্র্যান্ড থিম বদলে layout অপরিবর্তিত।

---

## ২০. সীমাবদ্ধতা ও খোলা প্রশ্ন (সৎ স্বীকৃতি)

1. **Contact** লাইভে 404 → স্কোপের বাইরে (404 পেজ সংরক্ষিত)।
2. **VIP/Referral** মূল ডোমেইনে নেই; গাইড ডোমেইনের স্ক্রিনশট।
3. **Withdraw verified state**: অ্যাকাউন্ট লগইন করে ভেরিফায়েড উইথড্র পপআপ **আসল DOM থেকে ক্যাপচার করা হয়েছে** (স্ক্রিনশট 41–45 ডেস্কটপ, 33–34 মোবাইল, 14–15 iPad) — মিন ৳৩০০, ম্যাক্স ৳২৫,০০০, ৮টি প্রিসেট, ৫টি মেথড, ফোন-নম্বর নির্বাচন ও `নোটিফিকেশন` এরর ডায়ালগ সহ। ব্যালেন্স ৳০ থাকায় সফল সাবমিট (pending/credited) স্টেট মক-API দিয়ে বানাতে হবে।
4. **Game aggregator** third-party; আসল URL/টোকেন one-time ও ডোমেইন-রোটেটিং। ক্লোনে ডেমো + configurable endpoint।
5. নিখুঁত 픽ক্সেল মেলানোর জন্য ফন্ট (Noto Sans Bengali) ও মূল ইমেজ অ্যাসেট দরকার; টেক্সট-বেকড ব্যানারগুলো ইমেজ হিসেবে রাখাই ভালো।
6. সংখ্যাগত কিছু মান (যেমন provider-page কার্ড height) স্ক্রিনশট মাপ থেকে নেওয়া; ছোট ভ্যারিয়েশন সম্ভব।

---

## ২১. অ্যাক্সেপ্টেন্স ক্রাইটেরিয়া

- 1920/1440/1280/1024/820/768/430/390/360 — প্রতিটিতে স্ক্রিনশটের সাথে গড় পিক্সেল ডিফারেন্স < 2%।
- সব ৫টি থিম JSON সুইচ করলে layout ভাঙে না।
- লোডিং অ্যানিমেশন ০.৯৬s লুপ, ব্যাকগ্রাউন্ড `#DFDBDA`, লোগো সেন্টার।
- ডিপোজিট→AutoPay→TrxID এবং Withdraw→KYC→submit সম্পূর্ণ ইন্টারঅ্যাকটিভ (মক)।
- গেম ওভারলে/নিউ-ট্যাব দুটোই কাজ করে, close করলে state পরিষ্কার।
- Lighthouse Performance ≥ 85 (mobile), Accessibility ≥ 95, SEO ≥ 95।

---

### রেফারেন্স ফাইল
- `Screenshot Desktop View/` — 46টি ছবি (01–46)
- `Screenshot Mobile View/` — 35টি ছবি (00–34)
- `Screenshot iPad View/` — 15টি ছবি (01–15)
- `DarazPlay_Architecture_Plan.md`, `DarazPlay_Final_Report.md` — টেক ডিটেইল
- `DarazPlay_Screenshot_Compilation.txt` — ইনডেক্স

*এই ডকুমেন্টটাই মাস্টার টেমপ্লেট — ভবিষ্যতের যেকোনো ব্র্যান্ড (TKBaazi/JoyWin88/BetVisa/Khelaghor) শুধু theme JSON বদলে তৈরি হবে।*

---

## পরিশিষ্ট A — চারটি রেফারেন্স ব্র্যান্ডের বিশ্লেষণ (থিম-প্রুফ)

চারটি স্ক্রিনশটই **একই তথ্য-আর্কিটেকচার** ব্যবহার করে। শুধু নিচের জিনিসগুলো বদলায় — কম্পোনেন্ট/গ্রিড/সেকশন অপরিবর্তিত।

### A.1 অপরিবর্তিত কাঠামো (সব ব্র্যান্ডে)
- Header: বামে লোগো, ডানে `Sign up` (outline) + `Log in` (solid accent) + ছোট লাইভ ডট।
- Hero carousel → (ঐচ্ছিক) সরু promo strip → category bar (আইকন+লেবেল) → **Hot Games 8-col** → **Favourite** (ক্রিকেট ম্যাচ কার্ড) → **Popular games** (৬ বড় কার্ড) → (কিছু ব্র্যান্ডে) **Featured games** + **Game provider** লোগো সারি → SEO টেক্সট → footer (Gaming license, Official Brand Partner, Responsible Gambling, Community website, Payment method, লিংক সারি, copyright)।
- Sidebar: একই ১৪টি আইটেম — Home, Hot Games, Sports, Casino, Slots, Crash, Table, Fishing, Arcade, Lottery, Promotion, List of winners, VIP, Download, Contact us (chevron)।
- Game card অনুপাত ~1.24:1, radius ব্র্যান্ড-নির্ভর, thumbnail + নিচে নাম।

### A.2 TKBaazi — লাইট / গ্রিন-গোল্ড
- ক্যানভাস সাদা (`#FFFFFF`), হেডার গাঢ় সবুজ, সাইডবার **সাদা** (ডিফল্ট expanded) কালো টেক্সট + সোনালি কয়েন আইকন।
- হেডার: লোগো মাঝ-বামে; `Sign up` সবুজ outline, `Log in` সোনালি।
- লাল টিকার স্ট্রিপ: `Get 1,000 Taka on your first deposit at TKBaazi! 🎁 Deposit today and join the excitement!`।
- ক্যাটাগরি বার গাঢ় সবুজ, বৃত্তাকার সোনালি-রিম আইকন; active আইটেম সাদা বৃত্ত।
- Hot Games কার্ড সাদা, হালকা বর্ডার, কালো টেক্সট — ৮ কলাম।
- Favourite: ৩টি ম্যাচ কার্ড (Warriors vs MI Emirates, Nepal vs Jersey, Melbourne vs Perth)।
- Floating `TKBaazi Web App ★★★★★ Download` ব্যানার।

### A.3 JoyWin88 — ডার্ক / গোল্ড
- ক্যানভাস কালো (`#0D0D0D`), হেডার কালো; লোগো বামে (হ্যামবার্গার + `JoyWin88`)।
- দ্বিতীয় নেভ রো: পিল-স্টাইল লিংক (Hot Games, Sports, Casino, Slots, Crash, Table, Phishing, Arcade, Lottery, Promotion, VIP) — হোভারে সোনালি।
- Hero: গোলাকার কোণ + সোনালি বর্ডার, নিচে dots।
- সোনালি promo স্ট্রিপ; Favourite = ২টি ম্যাচ কার্ড + ডান পাশে QR `JOYWIN88 এসেছে!` কার্ড।
- Popular games ৬টি; **Featured games** ট্যাব (FC, JILI, JDB, PP, WorldMatch, FastSpin) + বামে বড় `FASTSPIN FEATURED GAMES` টাইল + ১০টি গেম।
- Game provider লোগো রো (HOLYPLAYT, …, RELAX, HACKSAW, AM, NETENT, SPRIBE, JDB)।
- Footer ডার্ক, সোনালি হেডিং; floating web-app ব্যানার।

### A.4 BetVisa — ডার্ক / নিয়ন ইয়েলো
- ক্যানভাস কালো (`#0A0A0A`), সাইডবার ডার্ক (expanded) — **active আইটেম পুরো হলুদ পিল, কালো টেক্সট**।
- হেডার: `CBETVISA` লোগো; `Sign up` outline, `Log in` হলুদ।
- Hero বড়, হলুদ বর্ডার; ক্যাটাগরি বার **সম্পূর্ণ হলুদ**, active আইটেম কালো পিল।
- Hot Games ৮ কলাম ডার্ক কার্ড; Favourite ৩টি; Popular ৬টিতে হলুদ কোণার মার্ক।
- ডান পাশে ভাসমান গ্লোব ও ক্যালেন্ডার আইকন; সব CTA হলুদ।
- Floating `BetVisa Web App ★★★★★ Download`।

### A.5 Khelaghor — ডার্ক / রেড
- ক্যানভাস প্রায় কালো, তির্যক লাল স্ট্রিক টেক্সচার; হেডার গাঢ় maroon; সাইডবার কালো, active লাল।
- হেডার: `KHELAGHOR`; `Sign up` outline, `Log in` লাল।
- হিরো: লাল/কালো `৳৮,০০০ পর্যন্ত ১২৬% স্লট` + `প্রথম ডিপোজিট বোনাস`।
- ক্যাটাগরি বার গাঢ় লাল, active লাল; Hot Games ৮ কলাম গাঢ় লাল কার্ড; Favourite ৩টি; Popular ৬টি।
- Footer ডার্ক, লাল অ্যাকসেন্ট।

### A.6 থিম-switch অ্যাক্সেপটেন্স
একই কম্পোনেন্ট কোডে `data-theme="tkbaazi|joywin88|betvisa|khelaghor|darazplay"` বসালে:
1. গ্রিড কলাম, স্পেসিং, কার্ড অনুপাত **অপরিবর্তিত** থাকবে;
2. শুধু `--bg-*`, `--brand-*`, `--nav-*`, radius, header-height বদলাবে;
3. সাইডবার ডিফল্ট অবস্থা (`layout.sidebarDefault`) ও `navStyle` (`flat|pill|underline`) থিম JSON থেকে আসবে;
4. logo শুধু `themes/<brand>.json → logo.light` থেকে লোড হবে।

> এই কারণেই মূল সাইটের একটাই কম্পোনেন্ট লাইব্রেরি + ৫টি থিম ফাইল — নতুন ব্র্যান্ড যোগ করতে শুধু একটি JSON + লোগো দরকার।

---

## পরিশিষ্ট B — ডিপোজিট/উইথড্র/KYC স্ক্রিন অ্যানাটমি (পুঙ্খানুপুঙ্খ)

### B.1 ডিপোজিট মডাল (স্ক্রিনশট 22–23 / 20–21)
```
Popup (480px desk / full-sheet mobile)
├─ Header: "ডিপোজিট" + ✕
└─ Body (scroll)
   ├─ প্রমোশন [ select ▾ ]                 // "প্রমোশন নেই" ডিফল্ট
   ├─ পেমেন্ট মেথড (grid 5)
   │   [নগদ] [বিকাশ] [রকেট] [UPay] [Tunepay]   // logo + label, active = green border
   ├─ চ্যানেল (grid 2/3)
   │   AP-ক্যাশ আউট · SP-ক্যাশ আউট · SP-ক্যাশ আউট অটো
   │   EP-সেন্ড মানি · SP-সেন্ড মানি · P2P-সেন্ড মানি
   ├─ পরিমাণ (radio chips 4×2)
   │   ২,০০০ · ৫,০০০ · ১০,০০০ · ১৫,০০০
   │   ২০,০০০ · ৩০,০০০ · ১,০০০ · ১০০
   ├─ (optional) কাস্টম অ্যামাউন্ট ইনপুট
   └─ Footer: [ সাবমিট ]  (disabled until method+channel+amount)
```
**ভ্যালিডেশন:** amount ≥ ১০০; channel না choisলে submit disabled; promotion থাকলে bonus preview দেখায়।
**সাবমিট:** `POST /api/deposit/create` → `{ orderId, payUrl, expiresAt }` → নতুন ট্যাব `payUrl`।

### B.2 AutoPay ক্যাশ-আউট পেজ (স্ক্রিনশট 24–26 / 22–23)
- URL প্যাটার্ন: `autopayhere.com/emoney/api/apay_cashin_multi_src_acc_mask.php?...`
- উপরে অর্ডার সারসংক্ষেপ (মেথড, চ্যানেল, অ্যামাউন্ট)।
- **কাউন্টডাউন 20:00** (`mm:ss`, প্রতি সেকেন্ডে কমে; 19:17 → 18:32 স্ক্রিনশটে প্রমাণিত)।
- **এজেন্ট নম্বর** (masked, কপি বাটন) — এই নম্বরে ক্যাশ-আউট করতে হবে।
- **`ক্যাশ আউট ফ্রম`** select — শুধু নিজের ভেরিফাইড নম্বর (যেমন `01994339725`)।
- **TrxID** ইনপুট — ক্যাশ-আউটের পর প্রাপ্ত ট্রানজেকশন আইডি।
- `সাবমিট করুন` → `POST /api/deposit/confirm { orderId, trxId, from }`।
- স্টেট: `waiting → submitted → matching → credited` / `expired` / `mismatch`।
- সিকিউরিটি: একই TrxID দুইবার নয়; ২০ মিনিট পর অর্ডার expire; mismatched amount → manual review।

### B.3 উইথড্র পপআপ — দুটি স্টেট
**State 1 — KYC/ব্যালেন্স ব্লকড (স্ক্রিনশট 27/24):**
```
[ মেইন ওয়ালেট ৳0 ] [ বোনাস ওয়ালেট ৳0 ]
⚠ ভেরিফিকেশন প্রয়োজন  →  [ ভেরিফাই করুন ]
Methods: বিকাশ / নগদ / রকেট / ব্যাংক   (সব disabled, opacity .45, lock icon)
Amount: disabled
[ সাবমিট ]  (disabled)
```
**State 2 — ভেরিফায়েড লাইভ UI (স্ক্রিনশট 41–45 / 33–34 / 14–15):**
```
┌ ফান্ডস ────────────────────────── ✕ ┐
│ [ ডিপোজিট ] [ উইথড্র (হলুদ active) ] │
│ মেইন ওয়ালেট ⟳                       │
│ ৳ 0                                  │
├ পেমেন্ট পদ্ধতি ────────────────────┤
│ [নগদ ✓] [বিকাশ] [রকেট]              │
│ [UPay]  [Tunepay]                    │
├ এমাউন্ট           ৳৩০০.০০ - ৳২৫,০০০.০০┤
│ [৩০০][১,০০০][২,০০০][৫,০০০]          │
│ [১০,০০০][১৫,০০০][২০,০০০][২৫,০০০]   │
│ [            0.00            ]        │
├ ফোন নম্বর নির্বাচন করুন ────────────┤
│ [✓ +880 1994339725]                  │
│ －Support up to 5 phone number－      │
│ [ + Add Phone Number ] (বেগুনি)       │
└ [            সাবমিট            ] ────┘
```
**এরর ডায়ালগ (স্ক্রিনশট 45):** শিরোনাম `নোটিফিকেশন` (সবুজ) + ✕, বডি `প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়`।
**টোকেন:** উইথড্র ট্যাব `#F2C200` (হলুদ) + `#1A1A1A` টেক্সট; সিলেক্টেড মেথড কার্ড `border:1px solid #147B44` + কোণার সবুজ ✓; ফোন টাইল গ্রেডিয়েন্ট `#0E6436 → #1E9E58`; Add Phone বাটন `#6C63D9`।
**উইথড্র নিয়ম:** KYC approved; নাম মিলতে হবে; wagering সম্পন্ন; daily limit; একসাথে একাধিক pending নয়।

### B.4 KYC ফর্ম (স্ক্রিনশট 28/25)
```
Header: "ব্যক্তিগত তথ্য"  ✕
├─ পুরো নাম (বাংলা/ইংরেজি)
├─ জন্ম তারিখ  DD / MM / YYYY
├─ ফোন  +880 1994339725   [✓ ভেরিফাইড]  (read-only)
├─ ইমেইল (optional)
├─ NID নম্বর
├─ ডকুমেন্ট আপলোড: সামনের অংশ / পিছনের অংশ / সেলফি (jpg/png ≤5MB)
└─ [ জমা দিন ]
```
- সাবমিটের পর স্ট্যাটাস ব্যাজ: `অপেক্ষমাণ` (amber) / `অনুমোদিত` (green) / `বাতিল` (red + কারণ)।
- অনুমোদিত হলে withdraw auto-unlock; ইউজারকে toast।

### B.5 ডিপোজিট চ্যানেল ↔ মেথড ম্যাট্রিক্স
| মেথড | AP-ক্যাশ আউট | SP-ক্যাশ আউট | SP-ক্যাশ আউট অটো | EP-সেন্ড মানি | SP-সেন্ড মানি | P2P-সেন্ড মানি |
|---|---|---|---|---|---|---|
| নগদ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| বিকাশ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| রকেট | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| UPay | ✓ | — | ✓ | — | ✓ | — |
| Tunepay | ✓ | — | ✓ | — | ✓ | — |

> লাইভে সব মেথডে সব চ্যানেল নাও থাকতে পারে — API থেকে `methods[].channels[]` আসবে, UI শুধু সাপোর্টেড দেখাবে।

### B.6 সংখ্যা/ফরম্যাট
- `৳` + ইংরেজি ডিজিট + কমা (যেমন `৳ 1,017,382.84`)।
- কাউন্টডাউন `mm:ss`, ২ মিনিটের নিচে লাল।
- তারিখ `DD/MM/YYYY`; সময় `h:mm AM/PM` (ম্যাচ কার্ডে)।
- TrxID uppercase alphanumeric, ৮–২০ অক্ষর।



---

## Z. ব্যাকএন্ড (Laravel) — আলাদা ট্র্যাক

এই স্পেকটি **ফ্রন্টএন্ড** ক্লোনের জন্য। ব্যাকএন্ডের জন্য আলাদা ডকুমেন্ট:

- `Gemini_Build_Packet/18_BACKEND_INTEGRATION_CONTRACT.md` — frontend যা চায় (API/DB/ledger/state machine)
- `Gemini_Build_Packet/19_BACKEND_COMPARISON_TEMPLATE.md` — ৬টি Laravel স্ক্রিপ্টের ভরা ১০০-পয়েন্ট তুলনা
- `Gemini_Build_Packet/20_BACKEND_GEMINI_PROMPT.md` — Gemini-কে দেওয়ার ধাপে ধাপে প্রম্পট + ফলাফল
- `Gemini_Build_Packet/21_BACKEND_ANALYSIS.md` — চূড়ান্ত সিদ্ধান্ত, গ্যাপ, DB, পোর্ট প্ল্যান
- `Gemini_Build_Packet/22_REPO_ANALYSIS_WITHOUT_IMPORT.md` — GitHub import ছাড়া রিপো বিশ্লেষণ (Evidence Pack)
- `backend_analysis/ADAPTER_PLAN.md` — Angular ↔ Laravel field/endpoint/DTO/sequence ম্যাপ
- `backend_analysis/UI_MATCH.md` — আসল DarazPlay = **Angular 21 SPA**; ৬ প্রজেক্টের frontend মিল সর্বোচ্চ ~৫৫% (Vue 3)
- `backend_analysis/*.md` — প্রতিটি কোডবেসের প্রমাণসহ রিপোর্ট

**সিদ্ধান্ত:** প্রযুক্তিগত base = **`viperpro` (লোকাল মডিফাইড)** — Laravel 10 + JWT API + multi-wallet + ১২ provider + Filament 3 + ৬৮ migration।
**Player UI:** নতুন **Angular** ক্লোন (কোনো Vue/Blade টেমপ্লেট base নয়) — কারণ আসল সাইট Angular 21 + CSS-variable টোকেন।
**ব্র্যান্ড:** `Gemini_Build_Packet/23_BRAND_KIT.md` — লোগো + প্রাইমারি রঙ → ১৪টি `--brand-*` টোকেন; লেআউট/কপি অপরিবর্তিত।
**পোর্ট:** `hoe` → TBS2 sportsbook + KYC doc + promo; `goldenx` → mini-games + balance snapshot; `goldsvet` → tournament schema ধারণা।
**নতুন লিখতে হবে:** bKash/Nagad deposit+withdraw, manual trxId, KYC v2 (NID+selfie), winner board, `/api/v1` envelope, idempotency, বাংলা locale।

দ্রুত ইনভেন্টরি:
```bash
node backend_analysis/analyze_backend.js "<project-path>" "<slug>"
```

> ⚠️ **License:** ছয়টি কোডবেসেরই প্রমাণ নেই — ক্রয়-রশিদ/কী যাচাই ছাড়া প্রোডাকশনে ব্যবহার করা যাবে না।
> Payment/game credential ছাড়া gateway sandbox ও DB merge — **hold**।
