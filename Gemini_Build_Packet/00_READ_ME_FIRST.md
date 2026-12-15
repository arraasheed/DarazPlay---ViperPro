# 📦 Gemini Build Packet — DarazPlay 100% Accurate Clone

> **READ FIRST:** Docs **30–38** contain the architectural truth, runtime map, API contract, DOM/CSS structure, brand switch, build order, master prompt (36), fidelity checklist (37), and the demo auth-session contract (38). **Read these before any other file** — the prompts in later files assume these foundations are understood. This packet is not a hierarchy of hand-written lookalikes; it is the exact artifact set served from `mirror/`.

> **এই ফোল্ডারটা কী:** `DarazPlay_Clone_Spec.md` হলো মানুষের পড়ার জন্য বর্ণনা। আর এই `Gemini_Build_Packet/` হলো **মেশিনের জন্য এক্সিকিউশন প্যাকেট** — Gemini AI Studio-তে ধাপে ধাপে পেস্ট করলে pixel-accurate ক্লোন বের হবে, অনুমান/বানানো ডিজাইনের সুযোগ ছাড়াই।
>
> **নীতি:** `স্ক্রিনশট = সত্য (ground truth)` → `এই প্যাকেটের JSON/CSS = সত্য` → `প্রম্পট = সত্য`। এই তিনটার বাইরে Gemini কিছু বানাবে না।

---

## 🗂️ প্যাকেটের ফাইলগুলো

| ফাইল | কাজ | কখন ব্যবহার |
|---|---|---|
| `00_READ_ME_FIRST.md` | এই ফাইল — ব্যবহারের ক্রম | শুরুতে |
| `01_MASTER_PROMPT.txt` | মূল সিস্টেম-প্রম্পট (কপি-পেস্ট) | প্রথম চ্যাটে |
| `02_PROMPT_PHASES.md` | ৯টি ধাপের আলাদা প্রম্পট | প্রতিটি ফেজে |
| `03_TOKENS.css` | পুরো ডিজাইন-টোকেন (CSS variables) | ফেজ ১-এ ফাইল হিসেবে দিন |
| `04_THEMES.json` | ৫ ব্র্যান্ডের থিম (DarazPlay + ৪টি) | ফেজ ১ |
| `05_COMPONENT_GEOMETRY.json` | প্রতিটি কম্পোনেন্টের px মাপ, স্টেট, টোকেন | ফেজ ২–৭ |
| `06_COPY_DECK.bn.json` | সব বাংলা স্ট্রিং হুবহু | সব ফেজে |
| `07_DATA/` | ক্যাটাগরি, প্রোভাইডার, গেম, হোম সেকশন, ডিপোজিট/উইথড্র, ফুটার, প্রমোশন, বিজয়ী বোর্ড, VIP, রেফারেল, **`asset_manifest.json`** | ফেজ ৩–৬ |
| `08_SCREEN_MAP.md` | ছবি ↔ সেকশন ↔ রুট ↔ যাচাই | সব ফেজে |
| `09_ACCEPTANCE.md` | pixel-diff পদ্ধতি ও থ্রেশহোল্ড | শেষে |
| `10_VERIFY/` | Playwright ভেরিফায়ার, **masked diff (`compare.js` + `masks.json`)**, `flows.js`, `inspect_laravel.js`, **`crop_assets.js`** | শেষে |
| `11_KNOWN_GAPS.md` | কী ১০০% হবে না, কেন, কীভাবে কাছাকাছি | আগে পড়ুন |
| `12_REFERENCE_IMPLEMENTATION.md` | সবচেয়ে কঠিন ৯টি ফাইলের রেফারেন্স কোড |
| `13_GAME_LAUNCH_URLS.md` | **আসল গেম URL** (read-only + $1000 demo), `launch.ts`, iframe overlay, টোকেন নিয়ম | ফেজ ১–২ |
| `14_FONTS.md` | Noto Sans Bengali বান্ডল, টাইপ স্কেল, মেট্রিক টিউনিং | ফেজ ১ |
| `15_AI_STUDIO_GUIDE.md` | **AI Studio-তে দেওয়ার ধাপে ধাপে গাইড + কপি-পেস্ট প্রম্পট** | শুরুতে |
| `16_PASTE_BLOCKS/` | **`A0_ALL_IN_ONE.txt` (ওয়ান-শট)** + ফলব্যাক `B1`–`B5` ফ্রন্টএন্ড, `B6` ব্যাকএন্ড আলাদা চ্যাটে, `B7` মাল্টি-ব্র্যান্ড | শুরুতে |
| `18_BACKEND_INTEGRATION_CONTRACT.md` | **ব্যাকএন্ড চুক্তি** — frontend কী চায়, Laravel API/DB/ledger/state machine | ব্যাকএন্ড ফেজে |
| `19_BACKEND_COMPARISON_TEMPLATE.md` | **ভরা** তুলনা ফর্ম — ৬টি স্ক্রিপ্ট, ১০০-পয়েন্ট স্কোর, সিদ্ধান্ত | ব্যাকএন্ড ফেজে |
| `20_BACKEND_GEMINI_PROMPT.md` | ব্যাকএন্ড স্ক্রিপ্ট তুলনা/নির্বাচনের রেডি প্রম্পট + ফলাফল | ব্যাকএন্ড ফেজে |
| `21_BACKEND_ANALYSIS.md` | **চূড়ান্ত ব্যাকএন্ড বিশ্লেষণ** — base = `viperpro`, গ্যাপ, DB, পোর্ট প্ল্যান | ব্যাকএন্ড ফেজে |
| `22_REPO_ANALYSIS_WITHOUT_IMPORT.md` | **GitHub import ছাড়াই** রিপো বিশ্লেষণ (Evidence Pack + `pack_repo.js` + Gemini CLI) | ব্যাকএন্ড শুরুর আগে |
| `23_BRAND_KIT.md` | **মাল্টি-ব্র্যান্ড কিট** — লোগো + প্রাইমারি রঙ → ১৪টি টোকেন, `brand.json`, ৩০-সেকেন্ডের প্রম্পট | ক্লোন শেষে |
| `24_ONE_PROMPT_BUILD.md` | **এক প্রম্পটে ৯০%** — `A0` ব্যবহার, ১০-পয়েন্ট ডেফিনিশন, ব্যাকএন্ডে নতুন কিছু যোগ করার নিয়ম | শুরুতে |
| `25_ARCHITECTURE_DECISION.md` | **লক করা আর্কিটেকচার** — Angular 21 SSR ↔ Laravel, তিন ব্র্যান্ডের প্রমাণ, ডেটা ফ্লো | শুরুতে |

---

## 🚀 ব্যবহারের সঠিক ক্রম (হুবহু Follow করুন)

> **সহজ পথ:** `15_AI_STUDIO_GUIDE.md` পড়ুন। নিচে সংক্ষেপ।

### ধাপ ১ — ওয়ান-শট (সুপারিশ) অথবা ৫টি ব্লক
AI Studio-তে নতুন চ্যাট খুলুন (Gemini 2.5 Pro, temp ~0.25)। **সহজ পথ:** `desktop.pdf` + `A0_ALL_IN_ONE.txt` → একটানা Phase 1→9।

ফলব্যাক (মেসেজ ট্রাঙ্কেট হলে):
1. `Assets/pdf/desktop.pdf` আপলোড + `B1_SYSTEM.txt` → `BLOCK 1 OK`
2. `B2_DESIGN.txt` → `BLOCK 2 OK`
3. `B3_DATA.txt` → `BLOCK 3 OK`
4. `B4_COPY.txt` → `BLOCK 4 OK`
5. `B5_PHASES.txt` → `BLOCK 5 OK`

`mobile.pdf` / `ipad.pdf` Phase 2-এ।

### ধাপ ১.৫ — ব্র্যান্ড (ঐচ্ছিক, ক্লোন চলার পরে)
একই চ্যাটে `B7_BRAND.txt` → `BLOCK 7 OK` → তারপর শুধু:
```text
Create a new brand per 23_BRAND_KIT.md. Do not change layout, spacing, copy or components.
Brand name: <নাম>
Logo: <সংযুক্ত>
Primary colour: #RRGGBB
Mode: dark
```
নতুন ব্র্যান্ড = নতুন টোকেন + লোগো। **লেআউট, বাংলা কপি, গ্রিড, রুট বদলাবে না।**

### ধাপ ২ — ধাপে ধাপে বানান
`02_PROMPT_PHASES.md`-এর **Phase 1 → Phase 9** ক্রমে দিন। প্রতিটি ফেজে:
- "Phase N শুরু করো" লিখুন
- Gemini কোড দিলে **ফাইল হিসেবে সেভ করুন**, তারপর পরের ফেজ
- প্রতিটি ফেজের শেষে self-audit টেবিল চান

### ধাপ ৩ — যাচাই (এটাই ১০০%-এর চাবি)
1. ক্লোন অ্যাপ রান করুন (অ্যাসেট `public/assets/`-এ কপি করে)।
2. `10_VERIFY/verify.js` চালান → ৩ ভিউপোর্টে ক্লোনের স্ক্রিনশট।
3. `10_VERIFY/compare.js` চালান → `verify-out/report.csv` + লাল diff ছবি (mask স্বয়ংক্রিয়)।
4. `10_VERIFY/compare.html` খুলে সন্দেহজনক স্ক্রিন overlay করুন।
5. যেখানে ফারাক, সেখানে **Correction Prompt** দিন (নিচে টেমপ্লেট)।

### ধাপ ৪ — সংশোধন লুপ (৩ বার)
```
This screen does not match the reference.
Screenshot: <filename>. Compare it to my uploaded reference.
Fix ONLY the differences listed below, do not redesign:
1) <যেমন: header height must be 56px, currently 61px>
2) <যেমন: grid must be 4 columns with 8px gap, currently 3>
3) <যেমন: button color must be #147B44, currently #1E9E58>
Return the FULL updated file(s). Do not change anything else.
```

---

## ⚠️ PDF ও ছবি পাঠানোর নিয়ম (খুব গুরুত্বপূর্ণ)

- **একবারে সব ছবি নয়** — `Assets/pdf/desktop.pdf` (৪৬ পৃষ্ঠা) একবারে আপলোড করুন। মোবাইল/iPad Phase 2-এ।
- PDF-এর প্রতিটি পৃষ্ঠার উপরে `D01`, `M01`, `T01` লেবেল আছে — প্রম্পটে ওই কোডই লিখুন ("D22 দেখো")।
- **ডেস্কটপ আর মোবাইলের ছবি একসাথে দিলে** লেবেল করুন: `DESKTOP — mobile shell নয়`, `MOBILE (390×844 @2x)`।
- **iPad = মোবাইল শেল** — এটা আলাদা করে বলুন, নাহলে Gemini iPad-এ সাইডবার বসাতে চাইবে।
- লোডিং ফ্রেম (`Assets/`-এর `loader.webm`, sprite) Phase 1-এ আলাদা করে দিন।

---

## 🧱 ব্যাকএন্ড আলাদা ট্র্যাক (গুরুত্বপূর্ণ)

এই ৫টি ব্লক **শুধু ফ্রন্টএন্ড**। ব্যাকএন্ড (Laravel) জন্য **আলাদা চ্যাট** + একটি ব্লক:

- `16_PASTE_BLOCKS/B6_BACKEND.txt` — `18` + `21` + `19` (ভরা) + `20` একসাথে (~৬২ KB)
- ভেতরে আছে: চূড়ান্ত সিদ্ধান্ত (**base = `viperpro` লোকাল**), ৬ স্ক্রিপ্টের স্কোর, endpoint/DB গ্যাপ, TBS2 sportsbook পোর্ট প্ল্যান, first-slice প্রম্পট।

**এটা ফ্রন্টএন্ড চ্যাটে দেবেন না।** নতুন চ্যাটে শুধু `B6_BACKEND.txt` পেস্ট করুন → `BLOCK 6 OK` → তারপর "first slice" বলুন।

> **রিপো সোর্স কোড AI Studio-তে দিতে চাইলে GitHub import করবেন না।** `22_REPO_ANALYSIS_WITHOUT_IMPORT.md` অনুযায়ী Evidence Pack বানান:
> ```bash
> node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\path\to\repo" "viperpro-local" --max-kb=120
> ```
> → `backend_analysis/pack-viperpro-local.md` আপলোড করুন। রিপো কোথাও import/কপি হয় না, `.env` কখনো পড়া হয় না।

পূর্ণ বিশ্লেষণ ফাইল (প্যাকেটের বাইরে):
```
Daraz_Play_Discribe/backend_analysis/
├── 01_viperpro_recommended.md   ← base (প্রমাণসহ)
├── 02_goldsvet_11_5.md
├── 03_hoe.md                    ← sportsbook রেফারেন্স
├── 04_goldenx.md                ← mini-game রেফারেন্স
├── 05_viperpro_source.md        ← diff
├── 06_almaz_frontend.md
├── COMPARISON.md                ← স্কোর + সুপারিশ
├── GAP_PLAN.md                  ← কী REUSE/ADAPT/NEW
├── ADAPTER_PLAN.md              ← Angular ↔ Laravel field/endpoint ম্যাপ
├── UI_MATCH.md                  ← আসল স্ট্যাক (Angular 21) + ৬ প্রজেক্টের UI মিল
└── pack-*.md                    ← Gemini-র জন্য রেডি Evidence Pack
```

দ্রুত ইনভেন্টরির জন্য:
```bash
node Gemini_Build_Packet/10_VERIFY/inspect_laravel.js "C:\path\to\script-a"
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "C:\path\to\repo" "slug" --max-kb=120
node Gemini_Build_Packet/10_VERIFY/build_paste_blocks.js   # B1–B7 রিজেনারেট
```

> ⚠️ **License:** ছয়টি কোডবেসেরই লাইসেন্স প্রমাণ নেই। প্রযুক্তিগত সুপারিশ `viperpro`; **ক্রয়-রশিদ/লাইসেন্স কী যাচাই না করে প্রোডাকশনে ব্যবহার করবেন না।**

---

## ✅ "১০০% Accurate" বলতে এখানে কী বোঝায়

| স্তর | লক্ষ্য | কীভাবে মাপবেন |
|---|---|---|
| Layout | প্রতিটি ব্লকের x/y/w/h স্ক্রিনশটের সাথে মিলবে | overlay-এ 50% opacity |
| রঙ | হুবহু hex | eyedropper / token |
| টেক্সট | হুবহু বাংলা, কোনো অনুবাদ নয় | copy deck মিলিয়ে |
| Behavior | সব স্টেট (hover/active/disabled/modal/error) | checklist |
| Responsive | ৩ শেল: desktop / tablet(=mobile shell) / mobile | ৩টি স্ক্রিনশট সেট |

**সৎ কথা:** গেমের ভেতরের iframe (Pocket Games Soft), রিয়েল পেমেন্ট ও লাইভ API — এগুলো ১০০% অটো-ক্লোন হবে না; ওগুলো `11_KNOWN_GAPS.md`-এ বিস্তারিত। বাকি সব UI ১০০% লক্ষ্য।
