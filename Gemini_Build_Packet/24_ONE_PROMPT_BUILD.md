# 24 — এক প্রম্পটে ৯০% বিল্ড (Angular 21 SSR) + ব্যাকএন্ড বাড়ানোর নিয়ম

> **লক্ষ্য:** AI Studio-তে **একটাই লম্বা প্রম্পট** (`16_PASTE_BLOCKS/A0_ALL_IN_ONE.txt`) + PDF দিলে Gemini প্রথম পাসেই ক্লোনের **~৯০%** বানিয়ে ফেলবে। বাকি ১০% = আসল অ্যাসেট/লাইভ API/স্ক্রিনশটে না-দেখা স্টেট — সেগুলো correction loop-এ।
> **আর্কিটেকচার (লক):** Angular 21 + SSR + CDN-রেডি অ্যাসেট + CSS-variable টোকেন + PWA + Laravel API। কোনো React/Vue/Blade নয়।

---

## ১. এক প্রম্পটে যা যা যায়

`A0_ALL_IN_ONE.txt`-এ একসাথে আছে:

| অংশ | ফাইল | কাজ |
|---|---|---|
| রোল + ১৪ হার্ড রুল | `01_MASTER_PROMPT.txt` | কী বদলাবে না, SSR/PWA/CDN নিয়ম |
| টোকেন + ৫ থিম + জ্যামিতি | `03_TOKENS.css`, `04_THEMES.json`, `05_COMPONENT_GEOMETRY.json` | রঙ/মাপ/ব্রেকপয়েন্ট |
| সব ডেটা | `07_DATA/*.json` | ক্যাটাগরি, গেম, প্রোভাইডার, হোম, প্রমো, বিজয়ী, VIP, রেফারেল |
| বাংলা কপি | `06_COPY_DECK.bn.json`, `funds.json`, `footer.json` | হুবহু স্ট্রিং |
| ৯ ফেজ + স্ক্রিন ম্যাপ + গ্রহণযোগ্যতা + গ্যাপ | `02`, `08`, `09`, `11` | কী ক্রমে বানাবে, কীভাবে যাচাই |
| ব্র্যান্ড সিস্টেম | `23_BRAND_KIT.md` | লোগো + রঙ → টোকেন |

**যায় না:** `18`–`21` (ব্যাকএন্ড) — সেটা আলাদা চ্যাটে `B6_BACKEND.txt`।

### ব্যবহার

1. নতুন AI Studio চ্যাট (Gemini 2.5 Pro, temp 0.2–0.3)।
2. `desktop.pdf` আপলোড করুন (mobile/ipad থাকলে একই মেসেজে)।
3. `A0_ALL_IN_ONE.txt` পেস্ট করুন → একবারে পাঠান।
4. মডেল ফাইল-ব্যাচে আউটপুট দেবে। প্রতিটি ব্যাচ সেভ করুন।
5. শেষে `SELF_AUDIT.md` + `API_GAPS.md` চাইবে — সেটাই ৯০% প্রমাণ।

> মেসেজ ট্রাঙ্কেট হলে: `A0` না দিয়ে `B1`→`B2`→`B3`→`B4`→`B5`→`B7` ক্রমে দিন (একই কনটেন্ট, টুকরো করা)।

---

## ২. "৯০%" বলতে কী বোঝায় (মাপা যায়)

| # | চেক | পাস শর্ত |
|---|---|---|
| ১ | সব রুট | Home, Category, Slots, Provider, Promotion, Winners, Login, Register, Funds, Deposit, Withdraw, KYC, Game Launch, 404 |
| ২ | ৩ শেল | 1920 desktop, 820 iPad = mobile shell, 390 mobile |
| ৩ | গ্রিড | desktop ৮, 1024–1199 ৬, ≤1023 ৪; provider ৬/৪/২ |
| ৪ | জ্যামিতি | header 61, rail 63↔250, container 1200, card 193×156 — `05`-এর px |
| ৫ | টোকেন | কম্পোনেন্টে একটাও লিটারেল হেক্স নেই; `var(--*)` only |
| ৬ | কপি | `06`-এর বিপরীতে mismatch = ০ |
| ৭ | স্টেট | hover/focus/active/selected/disabled/loading/error/empty/modal/drawer |
| ৮ | SSR | `build` + `serve:ssr`; প্রতিটি রুটে HTML, `window is not defined` নেই, hydration mismatch নেই |
| ৯ | PWA | manifest + service worker + offline shell + 192/512 আইকন |
| ১০ | API | সব call `/api/v1`, envelope `{ok,data,meta}`; missing endpoint `API_GAPS.md`-এ |

**বাকি ১০% (স্বাভাবিক):** আসল গেম থাম্বনেইল, লাইভ ব্যালেন্স/OTP, provider launch URL, paid-withdrawal রসিদ, pixel-diff-এ ধরা পড়া ১–৩px ফারাক। এগুলো `09`/`10_VERIFY` লুপে ঠিক হবে।

---

## ৩. ব্যাকএন্ডে নতুন কিছু লাগলে — একই নিয়মে যোগ হবে

নীতি: **ফ্রন্টএন্ড চায় → চুক্তি আগে → তারপর কোড।** কোনো স্ক্রিন বানাতে গিয়ে নতুন ডেটা দরকার হলে Gemini অনুমান করবে না; `API_GAPS.md`-এ লিখবে। তারপর ব্যাকএন্ড চ্যাটে এই প্রম্পট:

```text
Add ONE backend capability, following the existing contract exactly.

Feature: <যেমন: withdraw phone book / daily winner board / game favourites>
Why: <কোন স্ক্রিন, কোন ইউজার অ্যাকশন>

Do this in order and stop after each numbered step:
1) Contract: add request/response JSON to 18_BACKEND_INTEGRATION_CONTRACT.md
   (envelope {ok,data,meta}, camelCase, money = decimal string).
2) Route: /api/v1/<path> in routes/api_v1.php, FormRequest validation,
   thin controller -> service -> Resource.
3) DB: new migration only (never edit an old one). snake_case. Indexes for
   lookups. No destructive change.
4) Money: if balance changes, use DB::transaction + lockForUpdate +
   wallet_ledger row + Idempotency-Key. Never update balance directly.
5) Provider: if external, put it behind a Service class + config; no domain
   hardcoded in controllers/components.
6) Admin: Filament resource/action if a human must approve or edit it.
7) Tests: happy path, validation 422, auth 401, permission 403, replay 409.
8) Docs: update GAP_PLAN.md row + OpenAPI + API_GAPS.md status.
Output: files changed, migration name, example request/response, test names.
```

### কোন স্তরে কী যোগ হবে

| দরকার | কোথায় |
|---|---|
| নতুন স্ক্রিন/ফিল্ড | `18` contract → `/api/v1` resource |
| নতুন টেবিল/কলাম | নতুন migration + Model + Resource |
| ব্যালেন্স/বোনাস/রোলওভার | `WalletService` + `wallet_ledger` (idempotent) |
| ডিপোজিট/উইথড্র মেথড | `DepositService`/`WithdrawService` + settings + Filament |
| KYC ফিল্ড | `KycService` + private disk + Filament review |
| গেম/প্রোভাইডার | `GameLaunchService` + provider trait + `games`/`providers` |
| CMS (প্রমো/বিজয়ী/VIP) | `CmsService` + cache 60s + Filament |
| Sportsbook | `Tbs2Client` (from `hoe`) + callback ledger |
| অ্যানালিটিক্স/অডিট | event/listener + `audit_logs` |

**নিয়ম:** পুরোনো `/api/*` alias থাকবে; নতুন সব `/api/v1/*`। UI কখনো DB-র `snake_case` ধরবে না — Resource-এর camelCase DTO।

---

## ৪. নতুন স্ক্রিন (ভবিষ্যতে) যোগ করার নিয়ম

1. স্ক্রিনশট নিন ৩ ভিউপোর্টে → `Dnn`/`Mnn`/`Tnn` লেবেল।
2. টোকেন/জ্যামিতি মাপুন → `03`/`05`-এ যোগ করুন (নতুন হেক্স নয়)।
3. ডেটা → `07_DATA/*.json`-এ যোগ করুন (কোডে hardcode নয়)।
4. কপি → `06_COPY_DECK.bn.json`-এ হুবহু।
5. `08_SCREEN_MAP.md`-এ রুট + কম্পোনেন্ট।
6. `09_ACCEPTANCE.md`-এ ২–৩টি মাপা শর্ত।
7. তারপর Gemini-কে: *"Add screen <name> from Dnn/Mnn/Tnn, reuse existing tokens/components, do not redesign."*

---

## ৫. কোন ডকুমেন্ট আগে পড়বেন

| প্রশ্ন | ফাইল |
|---|---|
| এক প্রম্পটে কীভাবে | এই ফাইল + `A0_ALL_IN_ONE.txt` |
| আর্কিটেকচার প্রমাণ | `../backend_analysis/UI_MATCH.md` §১–১.৫ |
| ব্র্যান্ড বদল | `23_BRAND_KIT.md` |
| ব্যাকএন্ড চুক্তি | `18_BACKEND_INTEGRATION_CONTRACT.md` |
| ব্যাকএন্ড গ্যাপ | `../backend_analysis/GAP_PLAN.md`, `ADAPTER_PLAN.md` |
| রিপো বিশ্লেষণ (import ছাড়া) | `22_REPO_ANALYSIS_WITHOUT_IMPORT.md` |

> **মনে রাখুন:** ফ্রন্টএন্ড Angular 21 SSR, ব্যাকএন্ড Laravel — দুটো আলাদা প্রসেস, একটাই চুক্তি। ওদের ব্যাকএন্ড Node না Laravel, আমাদের কিছু যায় আসে না।
