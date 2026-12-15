# 🧱 Backend — এখান থেকে শুরু করুন (Laravel)

> **অবস্থা (২০২৬-১২-১৩):** ৬টি কোডবেস ইনভেন্টরি + স্কোর সম্পন্ন। **প্রযুক্তিগত base = `viperpro` (লোকাল মডিফাইড)**। আসল UI = **Angular 21 SSR** (তিন ব্র্যান্ডে যাচাই: DarazPlay / Khelaghor88 / BetVisa — `backend_analysis/UI_MATCH.md`)।
> **একমাত্র খোলা শর্ত:** license যাচাই। প্রমাণ না থাকলে কোনো কোডই base করা যাবে না।

## ১. সিদ্ধান্ত এক নজরে

| | কোডবেস | স্কোর /১০০ | রায় |
|---|---|---:|---|
| **A** | `viperpro` (লোকাল) | **৭৫.৮** | ✅ **BASE** |
| B | `ViperPro_Casino` (স্টক) | ৭৩.৬ | diff reference |
| C | `goldsvet 11.5` | ৭৪.০ | ❌ hard gate FAIL |
| D | `hoe` | ৫৮.৪ | sportsbook/KYC রেফারেন্স |
| E | `goldenx` | ৫২.৬ | mini-game রেফারেন্স |
| F | `ALMAZ` | ২.০ | backend নেই |

**পোর্ট:** D → TBS2 sportsbook + KYC doc + promo · E → mini-games + balance snapshot · C → tournament schema ধারণা।

## ২. প্রমাণ ফাইল

```
Daraz_Play_Discribe/backend_analysis/
├── 01_viperpro_recommended.md   ← base-এর পূর্ণ আর্কিটেকচার (§৪ auth, §৫ wallet, §৬ deposit, §৭ providers)
├── 02_goldsvet_11_5.md
├── 03_hoe.md                    ← §৫ TBS2 sportsbook (হুবহু API)
├── 04_goldenx.md                ← §২ mini-games
├── 05_viperpro_source.md        ← §৩ diff
├── 06_almaz_frontend.md
├── COMPARISON.md                ← hard gate + স্কোর + সুপারিশ
├── GAP_PLAN.md                  ← ২৯ endpoint: ৪ REUSE / ১২ ADAPT / ১৩ NEW
├── ADAPTER_PLAN.md              ← Angular ↔ Laravel: field, DTO, sequence, test
├── UI_MATCH.md                  ← আসল স্ট্যাক (Angular 21) + ৬ frontend-এর মিল (~৫৫% সর্বোচ্চ)
├── pack-viperpro-local.md       ← Gemini-র Evidence Pack (import-ছাড়া বিশ্লেষণ)
├── pack-goldsvet.md
└── *.json                       ← মেশিন-রিডেবল ইনভেন্টরি + pack manifest
```

প্যাকেটের ভেতরে সারসংক্ষেপ: `Gemini_Build_Packet/21_BACKEND_ANALYSIS.md`।
Import-ছাড়া বিশ্লেষণের নিয়ম: `Gemini_Build_Packet/22_REPO_ANALYSIS_WITHOUT_IMPORT.md`।

## ৩. Gemini-কে দিন (আলাদা চ্যাট)

**একবারে এক ব্লক:** `Gemini_Build_Packet/16_PASTE_BLOCKS/B6_BACKEND.txt` (~৬২ KB) পেস্ট করুন → `BLOCK 6 OK` → তারপর first slice।

ভেতরে আছে: `18` contract + `21` analysis + `19` ভরা তুলনা + `20` প্রম্পট।

> ট্রাঙ্কেট হলে: প্রথমে `18` + `21`, পরে `19` + `20`।

## ৪. যে ক্রমে এগোবেন

1. **License যাচাই** — ক্রয়-রশিদ / সাপোর্ট অ্যাকাউন্ট / কী
2. **Base freeze** — `composer.lock`, `sql/viperpro.1.6.1.sql`, `.env.example`, `git tag base-2026-12-12`
3. **Contract slice** — `/api/auth/me`, `/api/wallet`, `/api/deposit/methods`, `POST /api/deposit`, `POST /api/withdraw`
4. **Ledger v2** — `wallet_ledger` + `lockForUpdate` + Idempotency-Key
5. **KYC + payment + sportsbook** — `GAP_PLAN.md`-এর phase ৩–৭
6. **Tests + security** — replay, negative balance, rate limit, `APP_DEBUG=false`

## ৫. নতুন অটো-ইনভেন্টরি (ভবিষ্যতের স্ক্রিপ্টের জন্য)

```bash
node "C:\Users\arraa\Desktop\Daraz_Play_Discribe\backend_analysis\analyze_backend.js" "<project-path>" "<slug>"
```

### ৫.১ Gemini-র জন্য Evidence Pack (import ছাড়া)

```bash
node "C:\Users\arraa\Desktop\Daraz_Play_Discribe\Gemini_Build_Packet\10_VERIFY\pack_repo.js" "<repo>" "<slug>" --max-kb=120
```

→ `backend_analysis/pack-<slug>.md` একটাই ফাইল আপলোড করে Gemini রিপো বিশ্লেষণ করবে। GitHub import লাগবে না।
নিয়ম + রেডি প্রম্পট: `Gemini_Build_Packet/22_REPO_ANALYSIS_WITHOUT_IMPORT.md`।

## ৬. যা দেবেন না

- আসল `.env` / API key / পেমেন্ট secret
- গ্রাহকের PII
- nulled/pirated স্ক্রিপ্ট (base করা যাবে না)
- aggregator/gateway domain কোডে hardcode

## ৭. এখনও hold

| বিষয় | কেন |
|---|---|
| License | ছয়টিরই প্রমাণ নেই |
| DB merge | production schema/backup ছাড়া নয় |
| payment/game credential | sandbox key দরকার |
| admin panel merge | UI দেখে নয় |
| আসল game URL | deferred; `getLaunchUrl() = null` + demo splash |

> **ফ্রন্টএন্ড এখনই AI Studio-তে শুরু করতে পারেন** (`B1`–`B5`); ব্যাকএন্ড আলাদা চ্যাটে `B6` দিয়ে।
