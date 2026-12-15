# 15 — AI Studio-তে ঠিক কীভাবে দিতে হবে (ধাপে ধাপে)

> **সংক্ষেপে:** **এক মেসেজ:** `desktop.pdf` + `A0_ALL_IN_ONE.txt` (ওয়ান-শট, ~১৩১ KB)।
> মেসেজ ট্রাঙ্কেট হলে ফলব্যাক: **৩টি PDF + ৭টি টেক্সট ব্লক**।
> বাকি ফাইলগুলো (ছবি, ফন্ট, JSON) আপনার **প্রজেক্ট ফোল্ডারে** যাবে, জেমিনাইকে দেওয়ার জন্য নয়।
> **আর্কিটেকচার লক:** Angular 21 + SSR + CDN + CSS-variable টোকেন + PWA; ব্যাকএন্ড Laravel (`/api/v1`)।

---

## ১. এক নজরে

| কী | কোথায় | AI Studio-তে কীভাবে |
|---|---|---|
| **পুরো ফ্রন্টএন্ড স্পেক** | `16_PASTE_BLOCKS/A0_ALL_IN_ONE.txt` | **এক মেসেজে পেস্ট (সুপারিশ)** |
| ডেস্কটপের ৪৬টি স্ক্রিনশট | `Assets/pdf/desktop.pdf` | 📎 আপলোড (A0-এর সাথে) |
| মোবাইলের ৩৫টি স্ক্রিনশট | `Assets/pdf/mobile.pdf` | 📎 আপলোড (প্রয়োজনে Phase 2-এ) |
| iPad-এর ১৫টি স্ক্রিনশট | `Assets/pdf/ipad.pdf` | 📎 আপলোড (প্রয়োজনে Phase 2-এ) |
| সিস্টেম + হার্ড রুল | `16_PASTE_BLOCKS/B1_SYSTEM.txt` | মেসেজ ১-এ পেস্ট |
| টোকেন + জ্যামিতি | `16_PASTE_BLOCKS/B2_DESIGN.txt` | মেসেজ ২ |
| ডেটা (গেম/প্রোভাইডার) | `16_PASTE_BLOCKS/B3_DATA.txt` | মেসেজ ৩ |
| বাংলা কপি + ফুটার | `16_PASTE_BLOCKS/B4_COPY.txt` | মেসেজ ৪ |
| ফেজ + গ্রহণযোগ্যতা | `16_PASTE_BLOCKS/B5_PHASES.txt` | মেসেজ ৫ |
| ১০৩টি ছবি + ব্র্যান্ড SVG + ফন্ট | `Assets/extracted/`, `Assets/brand/`, `Assets/fonts/` | **প্রজেক্টে কপি** (AI Studio-তে নয়) |

মোট আপলোড: **৩টি ফাইল**। বাকি ৫টি সাধারণ টেক্সট পেস্ট — ফাইল লিমিটের সমস্যা নেই।

---

## ২. "এত কিছু কি লাগবে?" — সৎ উত্তর

AI Studio-র জেমিনাই **লাইভ সাইট নিজে ঘুরে দেখতে পারে না** (ব্রাউজিং সীমিত/নেই; সাইটটি Cloudflare + লগইনের পেছনে)। তাই:

- স্ক্রিনশট = **চোখ** (ডিজাইন দেখার জন্য)
- `03_TOKENS.css` + `05_COMPONENT_GEOMETRY.json` = **মাপ** (হুবহু px/রঙ)
- `06_COPY_DECK.bn.json` = **বাংলা লেখা** (হুবহু)
- `07_DATA/*.json` = **নাম/আইডি** (গেম, প্রোভাইডার, ফুটার)

এগুলো না দিলে মডেল অনুমান করবে — অনুমান = হুবহু নয়। কিন্তু **আপনাকে একবারে ১৪টি ফাইল দিতে হবে না** — নিচের ৫টি ব্লকে সব একসাথে আছে।

---

## ৩. ধাপে ধাপে (প্রথমবার)

### Step 0 — প্রস্তুতি
1. AI Studio-তে নতুন **Chat / Build** খুলুন।
2. মডেল: **Gemini 2.5 Pro** (বা যেটি সর্বোচ্চ reasoning দেয়)।
3. Temperature: **0.2–0.3** (সৃজনশীলতা নয়, নকল দরকার)।
4. `Assets/pdf/desktop.pdf` আপলোড করুন।

### Step 1 — ওয়ান-শট (সুপারিশ)
`A0_ALL_IN_ONE.txt` পুরোটা পেস্ট করুন। মডেল Phase 1→9 একটানা বানাবে; `BATCH n DONE - say CONTINUE` এলে **CONTINUE** লিখুন। শেষে ৫টি অডিট ফাইল নিন (`24_ONE_PROMPT_BUILD.md` §২)।

> ট্রাঙ্কেট হলে নিচের ব্লক-পথে যান: `B1` → `B2` → `B3` → `B4` → `B5` → `B7`।

### Step 1.৫ — ফলব্যাক মেসেজ ১
`B1_SYSTEM.txt` পুরোটা কপি করে পেস্ট করুন (শেষে কিছু লিখবেন না)।

প্রত্যাশিত উত্তর: `BLOCK 1 OK`

### Step 2 — মেসেজ ২
`B2_DESIGN.txt` পেস্ট → `BLOCK 2 OK`

### Step 3 — মেসেজ ৩
`B3_DATA.txt` পেস্ট → `BLOCK 3 OK`

### Step 4 — মেসেজ ৪
`B4_COPY.txt` পেস্ট → `BLOCK 4 OK`

### Step 5 — মেসেজ ৫
`B5_PHASES.txt` পেস্ট → `BLOCK 5 OK`

> এরপর আর কোনো "সব বানিয়ে দাও" বলবেন না। **এক ফেজ করে** এগোবেন।

### Step 6 — ফেজ চালান
লিখুন:

```text
Phase 1 শুরু করো। শুধু Phase 1-এর ফাইলগুলো দাও।
প্রতিটি ফাইল সম্পূর্ণ হবে; "..." বা "বাকিটা আগের মতো" লিখবে না।
শেষে self-audit টেবিল দাও।
```

তারপর Phase 2, 3 … 9। প্রতিটির আগে আগের ফেজের আউটপুট দেখে নিন।

### Step 7 — মোবাইল/iPad
Phase 2-এ (responsive shell) `mobile.pdf` ও `ipad.pdf` আপলোড করুন এবং লিখুন:

```text
এই দুটো PDF মোবাইল (390×844 @2x) ও iPad (820×1180 @2x)-এর।
Phase 2-এ শুধু responsive shell + breakpoints; রঙ/টোকেন অপরিবর্তিত।
```

---

## ৪. আউটপুট কীভাবে চাইবেন (গুরুত্বপূর্ণ)

প্রতিটি ফেজে এই ফরম্যাটে চান:

```text
আউটপুট নিয়ম:
1. প্রতিটি ফাইলের পুরো path + পুরো কোড, আলাদা code block-এ।
2. কোনো ব্যাখ্যা, ভূমিকা, সারাংশ নয় — শুধু ফাইল।
3. এক ফাইলের পরে পরের ফাইল; ক্রম: tokens → types → data → components → pages।
4. ফাইল শেষ হলে "END OF FILE" লিখো।
5. বাংলা স্ট্রিং হুবহু; অনুবাদ নয়।
```

---

## ৫. ভুল হলে — সংশোধনের প্রম্পট (কপি-পেস্ট)

### ৫.১ জ্যামিতি ভুল
```text
তোমার শেষ Phase-এ <component> ভুল মাপে আছে।
স্ক্রিনশট D01 / M01 / T02 দেখো। 05_COMPONENT_GEOMETRY.json অনুযায়ী
<property> হবে <value>px, padding <value>px, gap <value>px।
শুধু সংশ্লিষ্ট সম্পূর্ণ ফাইল আবার দাও। ব্যাখ্যা নয়।
```

### ৫.২ রঙ ভুল / literal hex
```text
কোনো কম্পোনেন্টে literal hex থাকবে না।
সব রঙ 03_TOKENS.css-এর var(--...) দিয়ে। Hex গুনে দেখাও, তারপর ফাইল আবার দাও।
```

### ৫.৩ বাংলা লেখা বদলে গেছে
```text
06_COPY_DECK.bn.json-এর <key> স্ট্রিং হুবহু বসাও।
তোমার লেখা "<ভুল>" বদলে "<সঠিক>" হবে। এক অক্ষরও বদলাবে না।
```

### ৫.৪ ফাইল অসম্পূর্ণ
```text
<file>-এ "..." / "rest unchanged" / ট্রাংকেশন আছে।
পুরো ফাইল শুরু থেকে শেষ পর্যন্ত আবার দাও। কোনো অংশ বাদ যাবে না।
```

### ৫.৫ ডিজাইন মিলছে না
```text
desktop.pdf-এর D<nn> পৃষ্ঠাটি খোলো। বর্তমান আউটপুট ওই পৃষ্ঠার সাথে
মেলাও। পার্থক্যগুলো তালিকা করো (max 10), তারপর শুধু ঠিক করা ফাইল দাও।
```

---

## ৬. ছবি ও ফন্ট বসানো (AI Studio-র বাইরে)

AI Studio কোড বানায়, **বাইনারি ছবি বানায় না**। তাই:

1. প্রজেক্ট ডাউনলোড/এক্সপোর্ট করুন।
2. `Assets/extracted/`-এর **ভেতরের সব ফোল্ডার** কপি করুন:
   ```
   public/assets/desktop/
   public/assets/mobile/
   public/assets/ipad/
   public/assets/payments/
   public/assets/partners/
   public/assets/promotions/
   public/assets/brand/
   ```
3. ফন্ট:
   ```
   public/assets/fonts/noto-sans-bengali/
   ```
4. `src/index.html`-এ (অথবা `src/styles.css`-এর `@import` হিসেবে):
   ```html
   <link rel="stylesheet" href="/assets/fonts/noto-sans-bengali/fonts.css" />
   ```
5. চেক করুন: `/assets/desktop/hero-01.png` ব্রাউজারে খুলছে।

> প্রিভিউতে ছবি না আসলে: কোড ঠিক আছে, শুধু ফাইল কপি হয়নি। `asset_manifest.json`-এর path-এর সাথে মিলিয়ে দেখুন।

---

## ৭. চ্যাট রিসেট হলে (কনটেক্সট শেষ)

নতুন চ্যাটে:
1. `desktop.pdf` আপলোড।
2. `B1_SYSTEM.txt` পেস্ট।
3. `B2` + `B3` + `B4` একে একে পেস্ট (৩ মেসেজ)।
4. তারপর লিখুন:
   ```text
   আমরা Phase <N> পর্যন্ত এসেছি। নিচে বর্তমান ফাইলগুলো।
   Phase <N+1> থেকে চালাও; আগের ফাইল অকারণে নতুন করে লিখো না।
   ```
5. দরকারি ফাইলগুলোর কোড পেস্ট করুন (শুধু শেষ ২–৩টি)।

---

## ৮. শেষ যাচাই (Phase 9)

- `10_VERIFY/verify.js` দিয়ে স্ক্রিনশট নিন।
- `10_VERIFY/compare.js` দিয়ে MAE বের করুন (থ্রেশহোল্ড `09_ACCEPTANCE.md`)।
- `compare.html` দিয়ে overlay দেখুন।
- ফন্ট চেক: `document.fonts.check('16px "Noto Sans Bengali"')` → `true`।

---

## ৯. যা এখনো ১০০% হবে না (আগেই জেনে রাখুন)

| জিনিস | কেন | কী করবেন |
|---|---|---|
| গেমের ভেতরের স্ক্রিন | third-party iframe | Phase 5-এ প্যাটার্ন; আসল URL পরে |
| ৭৬টির মধ্যে ৩২টি গেমের আর্ট | শুধু হোম গ্রিডের ছবি আছে | বাকিগুলো `thumbnailRule` placeholder |
| ক্যারোসেলের ২য়+ স্লাইড | ক্যাপচারে ১টি স্লাইড | একই ব্যানার দিয়ে ডেমো |
| সফল উইথড্র (paid) | লাইভ ব্যালেন্স ৳০ | mock success state |
| Contact পেজ | লাইভে 404 | `/not-found` |

পূর্ণ তালিকা: `11_KNOWN_GAPS.md`।

---

## ১০. চিট-শিট

```
[ ] নতুন চ্যাট + Gemini 2.5 Pro + temp 0.25
[ ] desktop.pdf আপলোড
[ ] A0_ALL_IN_ONE.txt → একটানা Phase 1→9 (fallback: B1→B5→B7)
[ ] "BATCH n DONE" এলে "CONTINUE"
[ ] শেষে FILE_TREE / ROUTES / SELF_AUDIT / API_GAPS / TODO_ASSETS
[ ] Phase 2-এ mobile.pdf + ipad.pdf (দিলে A0-তেই দিন)
[ ] Assets কপি → public/assets/
[ ] fonts.css লিংক
[ ] verify.js + compare.js
[ ] B7_BRAND → "BLOCK 7 OK" → brand prompt (নাম + লোগো + হেক্স)
[ ] (আলাদা চ্যাট) B6_BACKEND → "BLOCK 6 OK" → first slice
```

---

## ১১. ব্যাকএন্ড (আলাদা চ্যাট)

ফ্রন্টএন্ড শেষ হলে বা সমান্তরালে:

1. নতুন AI Studio চ্যাট খুলুন (PDF লাগবে না)।
2. `16_PASTE_BLOCKS/B6_BACKEND.txt` পেস্ট করুন (~৬২ KB)।
3. উত্তর: `BLOCK 6 OK`।
4. তারপর লিখুন: **"Implement the first slice from §১১ of 21_BACKEND_ANALYSIS.md"**।

ভেতরে আছে: `18` contract + `21` analysis + `19` ভরা তুলনা + `20` প্রম্পট।
সিদ্ধান্ত আগেই নেওয়া: **base = `viperpro` (লোকাল)**; sportsbook = `hoe` (TBS2); mini-games = `goldenx`।
পূর্ণ প্রমাণ: `backend_analysis/` ফোল্ডার।

> **License যাচাই ছাড়া** প্রোডাকশনে যাবেন না — ছয়টি স্ক্রিপ্টেরই লাইসেন্স প্রমাণ নেই।

---

## ১২. রিপো কোড বিশ্লেষণ — GitHub import **ছাড়া**

AI Studio রিপো import করলে ফাইল-লিমিট, সিক্রেট ও কনটেক্সট ব্লোট হয়। তার বদলে **Evidence Pack** বানান:

```bash
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro" "viperpro-local" --max-kb=120
```

1. `backend_analysis/pack-viperpro-local.md` আপলোড করুন (৪৫ KB ≈ ১২k টোকেন)।
2. প্রথম মেসেজ: "Read the pack; reply with the pack sha256 and file counts. Stop."
3. hash মিললে তারপর এক এক টাস্ক (inventory → contract gap → wallet audit)।

`.env` কখনো পড়া হয় না; শুধু `.env.example`-এর key নাম। বিস্তারিত: `22_REPO_ANALYSIS_WITHOUT_IMPORT.md`।

---

## ১৩. নতুন ব্র্যান্ড (লোগো + প্রাইমারি রঙ)

ক্লোন চালু হওয়ার পরে একই চ্যাটে `B7_BRAND.txt` → `BLOCK 7 OK` → তারপর:

```text
Create a new brand per 23_BRAND_KIT.md. Do not change layout, spacing, copy or components.
Brand name: <নাম>
Logo: <সংযুক্ত>
Primary colour: #RRGGBB
Mode: dark
```

আউটপুট: `brand.json` + `theme.css` (১৪টি `--brand-*` টোকেন derived) + `04_THEMES.json` এন্ট্রি + SVG placeholder + ১০-পয়েন্ট QA।
**গ্রিড, স্পেসিং, বাংলা কপি, রুট — অপরিবর্তিত।** ব্যস, নতুন ব্র্যান্ড রেডি (~৫–১০ মিনিট)।

প্রমাণ যে এটা কাজ করে: DarazPlay (সবুজ) / Khelaghor (কালো-লাল) / BetVisa (কালো-হলুদ) — একই DOM, আলাদা টোকেন (`23_BRAND_KIT.md` §১)।
