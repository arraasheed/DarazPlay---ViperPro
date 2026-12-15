# backend_analysis/

৬টি Laravel/Vue কোডবেসের **read-only** ইনভেন্টরি ও তুলনা — সব প্রমাণ ফাইলসহ।

## ১. ফলাফল (২০২৬-১২-১২)

| আইডি | ফাইল | স্কোর /১০০ | রায় |
|---|---|---:|---|
| A | `01_viperpro_recommended.md` | **৭৫.৮** | ✅ **BASE** |
| B | `05_viperpro_source.md` | ৭৩.৬ | diff reference |
| C | `02_goldsvet_11_5.md` | ৭৪.০ | hard gate FAIL |
| D | `03_hoe.md` | ৫৮.৪ | sportsbook/KYC রেফারেন্স |
| E | `04_goldenx.md` | ৫২.৬ | mini-game রেফারেন্স |
| F | `06_almaz_frontend.md` | ২.০ | backend নেই |

চূড়ান্ত তুলনা: `COMPARISON.md` · বাস্তবায়ন পরিকল্পনা: `GAP_PLAN.md` · frontend↔backend চুক্তি: `ADAPTER_PLAN.md` · আসল স্ট্যাক ও UI মিল: `UI_MATCH.md`।
প্যাকেটের সারসংক্ষেপ: `../Gemini_Build_Packet/21_BACKEND_ANALYSIS.md`।

## ২. নতুন স্ক্রিপ্ট ইনভেন্টরি

```bash
node analyze_backend.js "<project-path>" "<slug>"
```

প্রতিটির জন্য `<slug>.json` + `<slug>.md` তৈরি হবে (routes, migrations, models, tables, domains, env keys)।

> পুরোনো `inspect_laravel.js` (`Gemini_Build_Packet/10_VERIFY/`) ও কাজ করে, কিন্তু `analyze_backend.js` বেশি গভীর (migrations, SQL dump, controllers)।

### ২.১ Gemini-র জন্য Evidence Pack (import ছাড়া)

```bash
node ../Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\path\to\repo" "slug" --max-kb=120
```

→ `pack-<slug>.md` (Gemini-কে দেওয়ার একক ফাইল) + `pack-<slug>.json` (hash/manifest)।
পদ্ধতি ও প্রম্পট: `../Gemini_Build_Packet/22_REPO_ANALYSIS_WITHOUT_IMPORT.md`।
ইতিমধ্যে তৈরি: `pack-viperpro-local.md` (৪৪.৭ KB, ৮২৪ ফাইল), `pack-goldsvet.md` (৪৯.৪ KB, ১০,৬১০ ফাইল)।

## ৩. প্রতিটি রিপোর্টে কী আছে

- framework/PHP/package সংস্করণ
- routes/controllers/models/migrations গণনা (ফাইল-পাথ সহ)
- DB টেবিল-কলাম (migration + dump)
- auth, wallet, deposit, withdraw, KYC, game launch, admin, CMS
- contract (`18`) ম্যাপিং + ঝুঁকি + স্কোর

## ৪. সতর্কতা

- স্ক্রিপ্ট শুধু **পড়ে**; কিছু বদলায় না, DB-তে যায় না।
- `.env` দেবেন না — শুধু `.env.example` (redacted)।
- `vendor/`, `node_modules/`, `storage/`, `.git/` স্কিপ করে।
- **License যাচাই ছাড়া** কোনো স্ক্রিপ্ট base করা যাবে না — ছয়টিরই প্রমাণ নেই।
