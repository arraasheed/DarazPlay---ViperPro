# 02 — Phase Prompts (একটা একটা করে পেস্ট করুন)

> প্রতিটি ফেজের আগে আগের ফেজের আউটপুট সেভ করা আছে কিনা নিশ্চিত করুন।
> প্রতিটি ফেজের শেষে Gemini থামবে — আপনি ছবি মিলিয়ে "OK" দিলে পরের ফেজ।

---

## PHASE 1 — Foundation (tokens, loader, primitives)

**সংযুক্তি:** `03_TOKENS.css`, `04_THEMES.json`, `06_COPY_DECK.bn.json`, `Assets/loader.webm`, `Assets/loader-sprite-24.png`, ছবি: `32 - Loading Animation - Frame 1 (Initial).jpeg`

**প্রম্পট:**
```text
PHASE 1 — FOUNDATION.

Attached: tokens.css, themes.json, copy.bn.json, loader.webm, loader sprite,
and the loading-screen screenshot.

Create ONLY these files, complete:
1) src/styles/tokens.css        — paste the attached CSS verbatim.
2) src/app/core/themes.ts       — export ThemeId + THEMES from themes.json.
3) src/app/core/theme.service.ts — signal + sets data-theme on <html>, persists, SSR-safe.
4) src/app/shared/logo/logo.component.ts — standalone, image logo, width input, alt="DarazPlay".
5) src/app/shared/loader/loader.component.ts — exact DOM below + CSS.
6) src/app/shared/modal/modal.component.ts — CDK-free portal, backdrop rgba(0,0,0,.55), focus trap, Esc.
7) src/app/shared/ui/{button,input,select,radio,checkbox}/*.component.ts — standalone.
8) src/styles.css, src/styles/animations.css.

LOADER REQUIREMENTS (must match screenshot):
- fixed inset 0, background #DFDBDA, z-index 9999, grid place-items center.
- video 70x73 CSS px, object-fit contain, autoplay muted loop playsinline,
  poster = loader sprite frame 1. Source: /assets/animation/loader.webm.
- Fallback if video fails: CSS pill bar 64x9 radius 999, track #2B2B2B,
  fill gradient #0B5D33 -> #22C55E -> #7CF7A8, animation 0.96s infinite.
- Fade out 300ms after `done` prop becomes true.
- prefers-reduced-motion: video paused, no shimmer.

BUTTON VARIANTS: primary (bg var(--cta), color var(--cta-text)), secondary
(outline 1px var(--brand-primary)), ghost, gold (bg var(--brand-accent), black text).
Sizes: sm 32px, md 40px, lg 48px; radius var(--radius).

Do not build any page yet. Output file tree, all files, self-audit, then stop.
```

**গ্রহণযোগ্যতা:** `/` খুললে পুরো স্ক্রিন `#DFDBDA` + কেন্দ্রে ৭০×৭৩ ভিডিও; ৩টি বাটন ভ্যারিয়েন্ট; থিম অ্যাট্রিবিউট বদলালে রঙ বদলায়।

---

## PHASE 2 — Shells + 404

**সংযুক্তি:** `05_COMPONENT_GEOMETRY.json`, ছবি: `01 - Home.jpeg`, `17 - Home (Sidebar Open).jpeg`, `18 - Home (Sidebar Open + Submenu).jpeg`, `01 - Home.jpeg` (mobile), `00 - Menu Drawer.jpeg`, `01 - Home (Top).jpeg` (iPad), `16 - 404 Page.jpeg`

**প্রম্পট:**
```text
PHASE 2 — SHELLS.

Attached: geometry.json, desktop home (sidebar collapsed), desktop sidebar expanded,
desktop submenu, mobile home, mobile drawer, iPad home, 404.

Build:
1) DesktopShell — sidebar 63<->250, header 61, body margin-left 63/padding-top 61,
   scroll container .layout-desktop__body, inner width 1200 centered.
2) Header — logo left (189x25), right cluster: wallet ৳0 / বোনাস ৳0, bell, avatar,
   "ডিপোজিট" pill, live dot. Exact px from geometry.json.
3) Sidebar — 14 rows, icons 24px, labels hidden when collapsed, chevron for groups,
   active row: 3px lime bar + rgba(255,255,255,.08). Submenu for স্পোর্ট.
4) MobileShell — used by BOTH <=1023px and iPad; header 56px (72px >=768),
   hamburger -> drawer 84% max 320px, horizontal category chips, fixed bottom bar.
5) BottomBar — logged out: "BDT | সাইন আপ | লগ ইন"; logged in: Home/প্রমোশন/ডিপোজিট/মাই একাউন্ট.
6) NotFound page — 404, "পেইজটি পাওয়া যাচ্ছেনা", "হোম পেইজ" button.

RULE: at 820px width the app MUST use MobileShell, no sidebar. Verify by reading
window.innerWidth < 1024 in the shell switch.

Output files, self-audit (header h, sidebar w, container w, breakpoints), stop.
```

**গ্রহণযোগ্যতা:** ১৯২০-এ সাইডবার ৬৩↔২৫০; ৮২০-এ সাইডবার নেই; ৩৯০-এ হ্যামবার্গার; ৪০৪ পেজ সেন্টারড।

---

## PHASE 3 — Home page

**সংযুক্তি:** `07_DATA/home_sections.json`, `07_DATA/games.json`, ছবি: `01 - Home.jpeg`, `02 - Hot Games.jpeg` (mobile), `01 - Home (Full).jpeg` (iPad)

**প্রম্পট:**
```text
PHASE 3 — HOME.

Attached: home_sections.json, games.json, desktop home, mobile home, iPad home full.

Build Home in this exact order:
1) HeroCarousel 1200x342 (desktop) / full-width 16:9-ish (mobile), autoplay 5s,
   arrows, dots, swipe. Use banner images from /assets/banners; if missing, use
   the screenshot-cropped banner as a placeholder and mark it data-placeholder.
2) PromoMarquee height 36, speaker icon, scrolling Bengali text from copy deck.
3) CategoryBar height 76, bg var(--bg-header), 9 items with icons, active caret.
4) SectionTitle — 4px lime bar + 18px bold.
5) "হট গেম": GameGrid 8/6/4/4 cols, 32 items, cards 193x156, thumb 193x115,
   title 13px, radius 4.
6) "প্রিয়": 4 MatchCard (team flags, tournament, date/time).
7) "জনপ্রিয় গেমসমূহ": 6 large cards.
8) Footer: Official partner, Community (FB/Telegram/WhatsApp/X), payment logos,
   link rows, SEO paragraph, copyright — all Bengali from copy deck.
9) Floating: PWA download banner + chat bubble (visual only this phase).

Do not invent games. Use games.json order. Missing thumbnail -> solid #197E46 tile
with 2-letter provider code, same aspect ratio.

Output files, self-audit (cols per breakpoint, card w/h, section order), stop.
```

**গ্রহণযোগ্যতা:** সেকশন ক্রম হুবহু; ডেস্কটপ ৮ কলাম / মোবাইল ৪; ফুটার ৪ ব্লক।

---

## PHASE 4 — Category, Slots, Provider

**সংযুক্তি:** ছবি: `02 - Hot Games.jpeg` … `11 - Promotion.jpeg`, `03 - Slots.jpeg` (mobile), `29 - Slots - PG Provider.jpeg`, `26 - Slots - PG Provider.jpeg` (mobile), `04/05/06/07` (iPad)

**প্রম্পট:**
```text
PHASE 4 — CATEGORY / SLOTS / PROVIDER.

Attached: desktop category pages, mobile slots, desktop PG provider, mobile PG provider,
iPad slots + provider.

Build:
1) CategoryPage — takes slug from route, renders title + GameGrid (same card),
   no hero (per screenshots).
2) SlotsPage — JackpotBanner 1200x250 ("darazplay × JILI Jackpot", MINI/GRAND/MAJOR
   counters), ProviderTabs scroll-x with "সব" + list from providers.json (active pill),
   sort dropdown "সুপারিশ করা", then grid.
3) ProviderPage — route /slot?vendor=:id, 6-col desktop / 4-col iPad / 2-col mobile,
   card shows provider watermark + heart, click opens launch flow, jackpot banner on top.
4) Sport page — match cards + provider sub-nav (SBO, SABA, CMD, BTI, HORSE, PINNACLE).
5) Promotion page — filter chips + promo cards + "এখনই অংশ নিন".

Grid/card sizes from geometry.json. Provider ids from providers.json only.
Output files, self-audit, stop.
```

---

## PHASE 5 — Game launch shell (URL পর later)

**সংযুক্তি:** ছবি: `30 - Game Launch (Wild Bounty Showdown Splash).jpeg`, `31 - Gameplay (Wild Bounty Showdown).jpeg`, `27/28` (mobile), `08/09` (iPad)

**প্রম্পট:**
```text
PHASE 5 — GAME LAUNCH SHELL (URLs DEFERRED).

Attached: desktop splash, desktop gameplay, mobile splash/gameplay, iPad splash/gameplay.
Do NOT invent or hardcode any aggregator domain. Real launch URLs will be added later.

Build GameLaunch overlay:
- src/app/core/game-launch.service.ts exports:
    getLaunchUrl(gameId: string): Promise<string | null>
  For now return null for every id (or read environment.gameLaunchBase if set).
  Never inline a provider domain in a component.
- desktop: if url -> window.open(url,"_blank","noopener,noreferrer");
  if null -> open the demo splash overlay below.
- mobile/iPad: fixed inset 0, header 44px bg var(--bg-header) with logo 24px + X,
  iframe flex-1, NO sandbox, allow="fullscreen; autoplay" (only when url exists).
- close unmounts the iframe and clears state; never auto-reload (one-time token).
- Demo splash fallback (current default): Pocket Games Soft art panel, title,
  subtitle "WIN WITH GOLD FRAMED SYMBOLS & MULTIPLIER UP TO X1024!",
  loading text "Loading resources [64%]", red "GET STARTED" button, PG/MGA/BMM logos.
  GET STARTED advances the fake progress to 100% and then shows a "URL পরে যোগ হবে"
  neutral panel — no fake gameplay.
- The overlay must look identical to D30 on desktop and the matching mobile/iPad shots.

Output files, self-audit, stop.
```

---

## PHASE 6 — Auth + wallet

**সংযুক্তি:** ছবি: `19 - Login (Popup).jpeg`, `20/21 - Signup...jpeg`, `17 - Login.jpeg`, `18/19 - Signup...jpeg`, `10/11/12` (iPad)

**প্রম্পট:**
```text
PHASE 6 — AUTH + WALLET.

Attached: desktop login, desktop signup top/bottom, mobile login, mobile signup top/bottom,
iPad login/signup.

Build:
1) Login popup — title "লগ ইন", userId field placeholder "৪-১৫ অক্ষর নাম্বার এলাউ",
   password placeholder "৬–২০টি অক্ষর এবং সংখ্যা", links "পাসওয়ার্ড ভুলে গেছে",
   "লগ ইন" primary, "নিবন্ধন করুন" link, close X.
2) Register — 2 scroll steps: step 1 currency BDT + username + password rules
   (৮+ অক্ষর, বড়/ছোট হাতের, সংখ্যা, বিশেষ চিহ্ন) + confirm; step 2 phone +880,
   OTP, referral optional, terms checkbox, "সাবমিট".
3) Mock AuthService (signals): login(userId,password) -> token in localStorage (browser only); logout.
4) Header wallet pill updates: ৳0 / বোনাস ৳0; logged-in shows avatar menu
   with "মাই একাউন্ট", "উইথড্র", "লগ আউট".
5) Validation messages in Bengali; error state red border + helper text.

Output files, self-audit, stop.
```

---

## PHASE 7 — Funds: Deposit + AutoPay + Withdraw + KYC

**সংযুক্তি:** ছবি: `22/23/24/25/26` (desktop deposit), `20/21/22/23` (mobile), `41–46` (desktop withdraw), `33/34` (mobile), `14/15` (iPad), `27/28`, `24/25` (old blocked state)

**প্রম্পট:**
```text
PHASE 7 — FUNDS.

Attached: desktop deposit 1-3, AutoPay page, mobile deposit, desktop verified withdraw,
mobile verified withdraw, iPad verified withdraw, old KYC-blocked withdraw.

Build Funds popup:
- Title "ফান্ডস", X. Tabs: "ডিপোজিট" | "উইথড্র" (withdraw active = yellow #F2C200).
- DEPOSIT: promotion select, method cards (নগদ/বিকাশ/রকেট/UPay/Tunepay),
  channel grid (AP-ক্যাশ আউট, SP-ক্যাশ আউট, SP-ক্যাশ আউট অটো, EP-সেন্ড মানি,
  SP-সেন্ড মানি, P2P-সেন্ড মানি), amount presets (২,০০০/৫,০০০/১০,০০০/১৫,০০০/
  ২০,০০০/৩০,০০০/১,০০০/১০০), submit -> navigate to /pay/:orderId.
- AUTOPAY: order summary, countdown from 20:00 mm:ss, agent number with copy,
  "ক্যাশ আউট ফ্রম" select, TrxID input, "সাবমিট করুন".
- WITHDRAW (verified): wallet panel (মেইন ওয়ালেট + balance), methods 3+2 grid,
  amount range "৳ ৩০০.০০ - ৳ ২৫,০০০.০০", 4x2 presets (৩০০ ... ২৫,০০০),
  read-only amount box, phone selector (+880 1994339725, green gradient tile,
  check icon), helper "－Support up to 5 phone number－",
  purple "+ Add Phone Number", full-width "সাবমিট".
- VALIDATION: balance < amount -> dialog title "নোটিফিকেশন",
  body "প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়".
- BLOCKED STATE: if kyc != approved -> "ভেরিফিকেশন প্রয়োজন" + "ভেরিফাই করুন",
  methods disabled opacity .45, submit disabled.
- KYC form: "ব্যক্তিগত তথ্য", name, DOB DD/MM/YYYY, verified phone, email,
  NID, front/back/selfie upload, "জমা দিন".
- Desktop modal 375x700 centered; mobile/iPad full-screen sheet with bottom nav visible.

Output files, self-audit (min/max, preset count, method count, dialog text), stop.
```

---

## PHASE 8 — Extras

**সংযুক্তি:** ছবি: `12`, `13`, `14`, `15`, `16`, `11`

**প্রম্পট:**
```text
PHASE 8 — EXTRAS.

Attached: winner board, VIP guide, referral guide, chat widget, 404, promotion.

Build:
1) WinnerBoard modal 720x640 desktop / full sheet mobile: podium top-3,
   countdown, table (rank, user, prize, time), tabs দৈনিক/সাপ্তাহিক/মাসিক.
2) ChatWidget: floating bubble bottom-right, panel with bot welcome, quick replies,
   input, minimize. No real backend.
3) PwaBanner: "Web App ★★★★★ Download" floating, dismissible.
4) VIP + Referral pages: tier cards / referral link + copy + commission table.
5) Toast system. 6) Skeleton loaders for grids.

Output files, self-audit, stop.
```

---

## PHASE 9 — Pixel QA

**সংযুক্তি:** `09_ACCEPTANCE.md`, `10_VERIFY/verify.js`, `10_VERIFY/compare.js`, `10_VERIFY/masks.json`, সব আসল ছবি (গ্রুপে)

**প্রম্পট:**
```text
PHASE 9 — PIXEL QA.

Run this audit and fix only what fails:
1) Breakpoints 1920/1440/1280/1024/820/768/430/390/360 — report grid cols,
   header h, sidebar w, container w for each.
2) Verify every Bengali string against copy.bn.json (count mismatches = 0).
3) Verify all states exist: hover, focus-visible, active, selected, disabled,
   loading, error, empty, modal, drawer.
4) Verify tab order and focus trap in modals; Esc + backdrop close.
5) Verify prefers-reduced-motion.
6) Verify no literal hex in components; all via var(--).
7) Verify theme switch (5 themes) keeps layout unchanged.
8) SSR: `npm run build` + `npm run serve:ssr` — every route returns HTML (no blank app-root),
   no `window is not defined`, no hydration mismatch in console.
9) PWA: manifest + service worker register only in browser; offline shell loads; icons 192/512.
10) CDN: change environment.assetBase to a dummy host and confirm assets resolve from it.
Output a table: Check | Expected | Actual | Pass. Fix failures, output changed files.
```

---

## 🔁 Correction Prompt Library

**লেআউট:** `Header must be 56px tall (currently X). Sidebar must be 63px collapsed (currently X).`
**গ্রিড:** `Home grid must be 8 columns at 1920 with 12px gap (currently X). Mobile must be 4 columns, provider page 2.`
**রঙ:** `The active tab background must be #F2C200 with #1A1A1A text. Replace the current value.`
**কপি:** `Text must be exactly "প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়". Do not paraphrase.`
**মডাল:** `Withdraw modal must be 375x700 on desktop, not full width. Mobile is full-screen sheet.`
**থিম:** `All colors must come from CSS variables. Remove every literal hex from components.`
