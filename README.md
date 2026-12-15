# DarazPlay — Screenshots & Documentation

This folder contains the architecture documentation and the full A-to-Z screenshot set of the **DarazPlay** gaming platform, captured separately in a **real desktop viewport**, a **real Android mobile device emulation** and an **iPad viewport** (46 + 35 + 15 = 96 images).

## 📁 Folder Structure

```
Daraz_Play_Discribe/
├── Screenshot Desktop View/       # Desktop captures — 1920 × 1080 viewport (46 images)
├── Screenshot Mobile View/        # Mobile captures — Pixel 7 emulation (390 × 844, touch, Android UA) (35 images)
├── Screenshot iPad View/          # iPad captures — 820 × 1180, DPR 2 (15 images)
├── Assets/                        # loader.webm, sprite, HD frames + demo splash/gameplay screenshots
│   ├── extracted/                 # ⭐ ১০৩টি আসল অ্যাসেট (হিরো, লোগো, ৭২ গেম কার্ড, ৯ আইকন, ৫ পেমেন্ট, ১০ প্রমো, HEYVIP)
│   ├── brand/                     # ⭐ ৫ ব্র্যান্ডের লোগো/লোডার SVG (৪টি প্লেসহোল্ডার)
│   ├── fonts/noto-sans-bengali/   # ⭐ সেলফ-হোস্টেড বাংলা ফন্ট (OFL) + fonts.css
│   └── pdf/                       # ⭐ ৩টি PDF: desktop (৪৬ পৃষ্ঠা), mobile (৪৯), ipad (১৮) + INDEX.md
├── Gemini_Build_Packet/           # ⭐⭐ AI Studio-র জন্য মেশিন-রিডেবল বিল্ড প্যাকেট (এখান থেকে শুরু করুন)
├── DarazPlay_Clone_Spec.md              # ⭐ MASTER clone specification (Gemini/AI Studio ready)
├── DarazPlay_Architecture_Plan.md       # Full architecture, tech stack, DB schema, system flow
├── DarazPlay_Final_Report.md            # Final architecture & codebase report
├── DarazPlay_Completion_Report.md       # Completion / verification report
├── DarazPlay_Summary.md                 # Project summary
└── DarazPlay_Screenshot_Compilation.txt # Screenshot index & descriptions
```

> **শুরু করুন এখান থেকে:** `AI_STUDIO_START_HERE.md` (ফ্রন্টএন্ড) এবং `BACKEND_START_HERE.md` (Laravel ব্যাকএন্ড)। বিস্তারিত: `Gemini_Build_Packet/15_AI_STUDIO_GUIDE.md`, `18_BACKEND_INTEGRATION_CONTRACT.md`।

---

## 🎯 ১০০% Accurate ক্লোনের জন্য `Gemini_Build_Packet/`

শুধু বর্ণনা নয় — AI Studio যেন **ভুল করার সুযোগ না পায়**, সেভাবে সব আলাদা ফাইলে ভাগ করা:

| ফাইল | কী দেয় |
|---|---|
| `00_READ_ME_FIRST.md` | ব্যবহারের ক্রম + ছবি পাঠানোর নিয়ম + correction prompt |
| `01_MASTER_PROMPT.txt` | মূল কপি-পেস্ট প্রম্পট (hard rules + output contract + self-audit) |
| `02_PROMPT_PHASES.md` | ৯ ফেজের আলাদা প্রম্পট + গ্রহণযোগ্যতা |
| `03_TOKENS.css` | পুরো ডিজাইন টোকেন + ৫ থিম ওভাররাইড |
| `04_THEMES.json` | ৫ ব্র্যান্ডের থিম রেজিস্ট্রি |
| `05_COMPONENT_GEOMETRY.json` | প্রতিটি কম্পোনেন্টের px মাপ ও স্টেট |
| `06_COPY_DECK.bn.json` | সব বাংলা স্ট্রিং হুবহু |
| `07_DATA/*.json` | ক্যাটাগরি, প্রোভাইডার, গেম, হোম ব্লক, ডিপোজিট/উইথড্র, ফুটার, প্রমোশন, বিজয়ী বোর্ড, VIP, রেফারেল, **`asset_manifest.json`** |
| `08_SCREEN_MAP.md` | ছবি ↔ রুট ↔ যাচাই (A–Z) |
| `09_ACCEPTANCE.md` | pixel-diff থ্রেশহোল্ড ও QA |
| `10_VERIFY/` | `verify.js`, `compare.js` + `masks.json`, `compare.html`, `flows.js`, `inspect_laravel.js`, **`crop_assets.js` / `build_manifest.js`** |
| `11_KNOWN_GAPS.md` | কী ১০০% সম্ভব নয় + বিকল্প |
| `12_REFERENCE_IMPLEMENTATION.md` | সবচেয়ে কঠিন ৯টি ফাইলের রেফারেন্স কোড |
| `13_GAME_LAUNCH_URLS.md` | আসল গেম লঞ্চ URL (read-only + $1000 demo), `launch.ts`, iframe overlay |
| `14_FONTS.md` | Noto Sans Bengali বান্ডল + টাইপ স্কেল (মেট্রিক-সঠিক বাংলা) |
| `15_AI_STUDIO_GUIDE.md` | **AI Studio-তে কীভাবে দিবেন** — ৩ PDF + ৫ ব্লক, correction prompt, চ্যাট রিসেট |
| `16_PASTE_BLOCKS/` | **৫টি রেডি মেসেজ** (`B1`–`B5`) — একবারে ১৪ ফাইল দেওয়ার দরকার নেই |
| `18_BACKEND_INTEGRATION_CONTRACT.md` | ব্যাকএন্ড চুক্তি — Laravel API, DB, ledger, deposit/withdraw state machine |
| `19_BACKEND_COMPARISON_TEMPLATE.md` | ৩–৪টি Laravel স্ক্রিপ্টের তুলনা + ১০০-পয়েন্ট স্কোরকার্ড |
| `20_BACKEND_GEMINI_PROMPT.md` | ব্যাকএন্ড স্ক্রিপ্ট তুলনা/নির্বাচনের রেডি প্রম্পট |

---

## 🖥️ `Screenshot Desktop View/` (46 images)

Captured at **1920 × 1080**, full page height, desktop layout with the left vertical navigation rail (rail collapsed by default; images 17–18 show it expanded).

| # | File | Description |
|---|------|-------------|
| 01 | `01 - Home.jpeg` | Home page — hero banner slider, category bar, Hot Games grid, promotions, footer |
| 02 | `02 - Hot Games.jpeg` | Hot Games category listing |
| 03 | `03 - Slots.jpeg` | Slots — game provider list (JILI, PG, FC, PP, JDB, CQ9, …) |
| 04 | `04 - Crash.jpeg` | Crash games category |
| 05 | `05 - Casino.jpeg` | Casino games category |
| 06 | `06 - Sport.jpeg` | Sports betting category |
| 07 | `07 - Arcade.jpeg` | Arcade games category |
| 08 | `08 - Table.jpeg` | Table games category |
| 09 | `09 - Lottery.jpeg` | Lottery games category |
| 10 | `10 - Fishing.jpeg` | Fishing games category |
| 11 | `11 - Promotion.jpeg` | Promotion page — full bonus/promo card grid with category filters |
| 12 | `12 - Winner Board (Popup).jpeg` | Winner board / leaderboard pop-up (top-3 podium, countdown, prize list) |
| 13 | `13 - VIP Program (Guide).jpeg` | VIP Program page (served on the DarazPlay Guide site) |
| 14 | `14 - Referral (Guide).jpeg` | Referral program page (served on the DarazPlay Guide site) |
| 15 | `15 - Chat Widget (Popup).jpeg` | Live chat / support widget open (welcome banner + announcements) |
| 16 | `16 - 404 Page.jpeg` | Not-found page |
| 17 | `17 - Home (Sidebar Open).jpeg` | **Left sidebar expanded** — full menu with section labels and expand chevrons (toggle via the arrow at top-left) |
| 18 | `18 - Home (Sidebar Open + Submenu).jpeg` | Sidebar expanded **with the "স্পোর্ট" sub-menu opened** — shows the collapsible provider list (SBO, SABA, CMD, BTI, HORSE, PINNACLE) |
| 19 | `19 - Login (Popup).jpeg` | Login pop-up — username, password, "পাসওয়ার্ড ভুলে গেছেন?", login button, register link |
| 20 | `20 - Signup - Step 1 (Top).jpeg` | Sign-up modal (top) — currency (BDT), username, password + live password rules |
| 21 | `21 - Signup - Step 1 (Bottom).jpeg` | Sign-up modal (scrolled) — phone number (+880), Submit, terms disclaimer |
| 22 | `22 - Deposit - Method & Channel.jpeg` | Deposit modal — promotion selector, payment method (নগদ / বিকাশ / রকেট / UPay / Tunepay) and deposit channel (AP / SP cash-out, Send Money, P2P) |
| 23 | `23 - Deposit - Amount Selected.jpeg` | Deposit modal — preset amounts (৳2,000–৳30,000 + ৳1,000 / ৳100), ৳1,000 chosen, submit |
| 24 | `24 - Deposit - Payment Page (Countdown).jpeg` | AutoPay payment page — 20-minute countdown, agent number, cash-out-from dropdown, TrxID field |
| 25 | `25 - Deposit - Countdown Running.jpeg` | Same page ~1 minute later — countdown has visibly decreased (19:17 → 18:32) |
| 26 | `26 - Deposit - Transaction ID Entered.jpeg` | Payment page filled — sender number selected + transaction ID typed, ready to submit |
| 27 | `27 - Withdraw - Verification Required.jpeg` | Withdraw tab — wallet balance, KYC notice, payment methods locked, submit disabled |
| 28 | `28 - Withdraw - KYC Verification.jpeg` | Personal-info (KYC) modal opened from Withdraw — full name, date of birth, verified phone, e-mail |
| 29 | `29 - Slots - PG Provider.jpeg` | Slots → PG provider grid — jackpot banner, provider tabs, 6-column game grid, footer |
| 30 | `30 - Game Launch (Wild Bounty Showdown Splash).jpeg` | Game splash (Pocket Games Soft) — artwork, `GET STARTED`, loading bar |
| 31 | `31 - Gameplay (Wild Bounty Showdown).jpeg` | In-game screen — reels, balance `Tk0.00`, bet `Tk2.00`, spin controls |
| 32 | `32 - Loading Animation - Frame 1 (Initial).jpeg` | Loading screen — grey canvas, centered logo, empty progress bar |
| 33 | `33 - Loading Animation - Frame 2 (Bar Filling).jpeg` | Loading screen — green progress bar mid-fill |
| 34 | `34 - Loading Animation - Frame 3 (Bar Full).jpeg` | Loading screen — progress bar near-complete |
| 35–39 | `35…39 - Loading Animation Logo - Frame 01/06/11/16/21.png` | HD loader-logo frames (loop start → full → draining) |
| 40 | `40 - Loading Animation 24-Frame Sprite Sheet.png` | 24-frame sprite sheet of the 0.96s logo animation |
| 41 | `41 - Withdraw - Verified (Methods & Amount).jpeg` | Verified withdraw tab — ফান্ডস header, তabs, ৫ methods, ৳৩০০–২৫,০০০ presets |
| 42 | `42 - Withdraw - Verified (Phone & Submit).jpeg` | Verified withdraw — scrolled: phone selector, Add Phone Number, submit |
| 43 | `43 - Withdraw - Amount Selected.jpeg` | বিকাশ + ৳১,০০০ selected, phone ✓, submit ready |
| 44 | `44 - Withdraw - Phone Selected.jpeg` | Bottom view — selected phone tile, add-phone button, submit |
| 45 | `45 - Withdraw - Insufficient Balance Dialog.jpeg` | `নোটিফিকেশন` dialog — "প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়" |
| 46 | `46 - Withdraw - Full Modal (Isolated).jpeg` | Withdraw modal cropped 375×700 — clean reference for the component |

---

## 📱 `Screenshot Mobile View/` (35 images)

Captured with **real Android device emulation** (Pixel 7: 390 × 844 CSS px, DPR 2, `isMobile`, `hasTouch`, Android Chrome user-agent) — so the site served its **native mobile layout**: hamburger header, horizontal category chips, 4-column game grid, no desktop sidebar.

| # | File | Description |
|---|------|-------------|
| 00 | `00 - Menu Drawer.jpeg` | Mobile slide-out navigation drawer (all sections listed) |
| 01 | `01 - Home.jpeg` | Mobile home page |
| 02 | `02 - Hot Games.jpeg` | Mobile — Hot Games |
| 03 | `03 - Slots.jpeg` | Mobile — Slots provider grid |
| 04 | `04 - Crash.jpeg` | Mobile — Crash |
| 05 | `05 - Casino.jpeg` | Mobile — Casino |
| 06 | `06 - Sport.jpeg` | Mobile — Sport |
| 07 | `07 - Arcade.jpeg` | Mobile — Arcade |
| 08 | `08 - Table.jpeg` | Mobile — Table |
| 09 | `09 - Lottery.jpeg` | Mobile — Lottery |
| 10 | `10 - Fishing.jpeg` | Mobile — Fishing |
| 11 | `11 - Promotion.jpeg` | Mobile — full promotion list |
| 12 | `12 - Winner Board (Popup).jpeg` | Mobile winner board / leaderboard pop-up |
| 13 | `13 - Referral (Guide).jpeg` | Mobile referral page (Guide site) |
| 14 | `14 - VIP Program (Guide).jpeg` | Mobile VIP page (Guide site) |
| 15 | `15 - 404 Page.jpeg` | Mobile not-found page |
| 16 | `16 - Chat Widget (Popup).jpeg` | Mobile live chat widget open |
| 17 | `17 - Login.jpeg` | Mobile login screen (full page) |
| 18 | `18 - Signup (Top).jpeg` | Mobile sign-up screen — currency, banner slider, username, password rules |
| 19 | `19 - Signup (Bottom).jpeg` | Mobile sign-up (scrolled) — phone number field and Submit |
| 20 | `20 - Deposit - Payment Methods.jpeg` | Mobile deposit — promotion banner, payment methods (নগদ / বিকাশ / রকেট / UPay / Tunepay) |
| 21 | `21 - Deposit - Amount Selected.jpeg` | Mobile deposit — channels and preset amount list, ৳1,000 chosen, submit |
| 22 | `22 - Deposit - Payment Page (Countdown).jpeg` | Mobile AutoPay page — 20-minute countdown, agent number, TrxID field |
| 23 | `23 - Deposit - Transaction ID Entered.jpeg` | Mobile payment page filled — sender number + transaction ID |
| 24 | `24 - Withdraw - Verification Required.jpeg` | Mobile withdraw tab — KYC notice, locked methods, disabled submit |
| 25 | `25 - Withdraw - KYC Verification.jpeg` | Mobile KYC / personal-info screen opened from Withdraw |
| 26 | `26 - Slots - PG Provider.jpeg` | Mobile Slots → PG provider grid — jackpot banner, provider tabs, 2-column grid |
| 27 | `27 - Game Launch (Wild Bounty Showdown Splash).jpeg` | Mobile game splash — full-screen branded overlay with `GET STARTED` |
| 28 | `28 - Gameplay (Wild Bounty Showdown).jpeg` | Mobile in-game screen — reels, balance/bet bar, spin controls |
| 29 | `29 - Loading Animation 24-Frame Sprite Sheet.png` | Mobile loader sprite sheet (same 0.96s animation) |
| 30–32 | `30/31/32 - Loading Animation Logo - Frame 01/06/11.png` | HD loader-logo frames |
| 33 | `33 - Withdraw - Verified (Methods & Amount).jpeg` | Verified mobile withdraw — ফান্ডস sheet, methods, ৳৩০০–২৫,০০০ presets |
| 34 | `34 - Withdraw - Verified (Phone & Submit).jpeg` | Verified mobile withdraw — phone selector + submit |

---

## 📲 `Screenshot iPad View/` (15 images)

Captured with **iPad emulation at 820 × 1180 CSS px (DPR 2)**. The site serves its **mobile shell** at this width (`<html class="is-mobile">`) — hamburger header, no desktop sidebar, 4-column grid and a bottom action bar, just with larger spacing.

| # | File | Description |
|---|------|-------------|
| 01 | `01 - Home (Top).jpeg` | iPad home viewport — header, hero, category icons, 4-col grid |
| 02 | `02 - Home (Full).jpeg` | iPad home full page |
| 03 | `03 - Menu Drawer.jpeg` | Hamburger drawer |
| 04 | `04 - Slots Page (Top).jpeg` | Slots page viewport |
| 05 | `05 - Slots Page (Full).jpeg` | Slots page full |
| 06 | `06 - Slots - PG Provider (Top).jpeg` | PG provider page viewport |
| 07 | `07 - Slots - PG Provider (Full).jpeg` | PG provider page full (4-col) |
| 08 | `08 - Game Launch (Splash).jpeg` | Game splash inside branded full-screen overlay |
| 09 | `09 - Gameplay.jpeg` | In-game screen at iPad width |
| 10 | `10 - Login.jpeg` | Login |
| 11 | `11 - Signup (Top).jpeg` | Signup top |
| 12 | `12 - Signup (Full).jpeg` | Signup full |
| 13 | `13 - Home (Logged In).jpeg` | Home while authenticated (wallet ৳0) |
| 14 | `14 - Withdraw - Verified (Methods & Amount).jpeg` | Verified withdraw full-screen sheet — methods + amount |
| 15 | `15 - Withdraw - Verified (Phone & Submit).jpeg` | Verified withdraw — phone selector + submit |

---

## ℹ️ Notes

- **Desktop vs Mobile are genuinely different captures**, not resized copies: the desktop set uses the desktop app shell with the left icon rail; the mobile set uses the real mobile app shell (hamburger menu, chip bar, 4-column grid). The iPad set uses the mobile shell at 820 px.
- **The desktop sidebar is collapsible**: the arrow at its top-left toggles between the compact icon rail (63 px — images 01–16) and the full expanded menu (250 px — images 17–18). Category rows have their own chevrons that reveal a provider sub-menu.
- **Loading animation**: the real screen is a full-viewport `#DFDBDA` mask with a 150×150 looping video (`loader.webm`, 0.96s, 25fps, 24 frames) shown at 70×73 px in the centre — white/grey "daraz", yellow "play", and a green pill progress bar filling left→right. Images 32–40 (desktop) and 29–32 (mobile) document it frame by frame.
- **Provider drill-down**: Slots → PG (`?vendor=awcv2_pg`) → game grid → click a game → Pocket Games Soft splash (`GET STARTED`) → in-game screen. Captured for desktop (29–31), mobile (26–28) and iPad (06–09).
- **Game launch URLs (real, verified)**: a card click opens the aggregator directly. Two modes — read-only (`m.p6iytzsxo.com/...`, no credit) and **demo** (`m.rhzzzvqpd.com/...&f=https://freedemo.games/en`, ~**US$1,000** demo balance). The demo was played and captured (`Assets/demo-splash-wild-bounty.png`, `Assets/demo-gameplay-usd-1000.png`). Full mapping + code in `Gemini_Build_Packet/13_GAME_LAUNCH_URLS.md`.
- The **Contact page** returns HTTP 404 on the live platform and is excluded from the captured scope, as requested (the 404 page itself is included for reference).
- The **VIP** and **Referral** sections are hosted on the separate DarazPlay Guide domain, so those captures show that site.
- **Deposit flow** was captured on a live logged-in account: method → ৳1,000 → submit → AutoPay "ক্যাশ আউট" page (20-minute countdown, agent number, sender-number dropdown, transaction-ID field) → field filled. The sample TrxID (`DZ8K2M9Q1P`) was **not** submitted, so no real money moved and no pending deposit was created.
- **Account verification:** the test account is verified and the **verified withdraw flow was captured live** — `ফান্ডস` popup with `ডিপোজিট / উইথড্র` tabs, মেইন ওয়ালেট, ৫ payment methods (নগদ / বিকাশ / রকেট / UPay / Tunepay), ৮ amount presets within ৳৩০০–৳২৫,০০০, phone-number selector (+880 1994339725) and `Add Phone Number`. Wallet is ৳0, so submitting shows the `নোটিফিকেশন` dialog "প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়" (image 45). Images 27/28 & 24/25 keep the earlier **KYC-blocked** state for reference.
- **Client-side hiding:** the third-party chat widget (cxgenie) and the PWA download banner were hidden in some captures to keep the UI clean; screenshots 15/16 keep the chat open intentionally.
- Platform under review: `https://darazplay.life/bd/bn`
- Technology stack: **Angular (SSR)** front-end, **NestJS / Node.js** back-end, **PostgreSQL + Redis**, JWT auth.

---
*Prepared for review in Gemini AI Studio / GitHub.*
