# 20 — Backend Gemini Prompt (৩–৪টি Laravel স্ক্রিপ্ট তুলনা + নির্বাচন)

> **কখন ব্যবহার:** যখন আপনার ৩–৪টি Laravel স্ক্রিপ্টের কোড/ডক একসাথে দেবেন।
> **কী হবে:** Gemini প্রতিটি স্ক্রিপ্ট ইনভেন্টরি করবে → `18`-এর কনট্র্যাক্টের সাথে মিলাবে → স্কোর দেবে → **একটি base** বেছে নেবে → বাকিগুলো থেকে কী পোর্ট করবে তার প্ল্যান দেবে।
>
> **গুরুত্বপূর্ণ:** একবারে "সব merge করে দাও" বলবেন না। নিচের ৪টি ধাপে করুন।

---

## ০ক. ফলাফল ইতিমধ্যে পাওয়া গেছে (২০২৬-১২-১২)

৬টি কোডবেস read-only ইনভেন্টরি + DB dump parse করে সিদ্ধান্ত নেওয়া হয়েছে:

| | কোডবেস | স্কোর /১০০ | রায় |
|---|---|---:|---|
| **A** | `viperpro` (লোকাল মডিফাইড) | **৭৫.৮** | ✅ **BASE** (hard gate PASS) |
| B | `ViperPro_Casino` (স্টক) | ৭৩.৬ | diff reference |
| C | `goldsvet 11.5` | ৭৪.০ | ❌ gate FAIL (L8, no migrations, obfuscated) |
| D | `hoe` | ৫৮.৪ | sportsbook/KYC/promo রেফারেন্স |
| E | `goldenx` | ৫২.৬ | mini-game/ledger-snapshot রেফারেন্স |
| F | `ALMAZ` | ২.০ | backend নেই (Vue only) |

**সিদ্ধান্ত:** base = **A `viperpro`**; পোর্ট = D (TBS2 sportsbook + KYC + promo), E (mini-games + balance history), C (tournament schema ধারণা)।
**পূর্ণ বিবরণ:** `21_BACKEND_ANALYSIS.md` + `backend_analysis/{01…06,COMPARISON,GAP_PLAN}.md`।

> **তাই:** নিচের মেসেজ ১–২ (inventory + scoring) এখন **শুধু যাচাইয়ের জন্য** — নতুন করে সিদ্ধান্ত নেওয়ার জন্য নয়। সরাসরি **মেসেজ ৩ (gap/port)** বা **মেসেজ ৪ (first slice)** দিয়ে শুরু করতে পারেন।
> **একমাত্র খোলা শর্ত:** license যাচাই — প্রমাণ না থাকলে কোনো কোডই base করা যাবে না।

---

## ০. আগে যা সংগ্রহ করবেন

প্রতিটি স্ক্রিপ্টের জন্য:

- [ ] পুরো সোর্স ZIP (vendor/ বাদে)
- [ ] `composer.json` + `composer.lock`
- [ ] `.env.example` (আসল secret **মুছে**)
- [ ] `php artisan route:list --json` আউটপুট
- [ ] DB schema (`schema.sql` বা migrations)
- [ ] `README` / ইনস্টল ডক
- [ ] অ্যাডমিন প্যানেলের ৫–১০টি স্ক্রিনশট
- [ ] লাইসেন্স/ক্রয়ের প্রমাণ (থাকলে)
- [ ] কোনটা নিজে বানানো, কোনটা কেনা — এক লাইনে

> একসাথে ৪টি ZIP আপলোড করা কষ্ট হলে: প্রথমে শুধু `composer.json` + `routes.json` + `schema.sql` + README দিন। ওখান থেকেই ৮০% তুলনা হয়ে যাবে।

---

## ১. মেসেজ ১ — ইনভেন্টরি (কোনো সিদ্ধান্ত নয়)

```text
You are a senior Laravel architect. I will give you 3–4 Laravel codebases
for the same product (a Bangladeshi online casino/sportsbook).

STEP 1 — INVENTORY ONLY. Do not choose a winner yet. Do not write code.

For EACH codebase output a table:
- Laravel/PHP version
- auth driver (Sanctum / Passport / JWT / custom)
- wallet model (single / main+bonus / multi) and whether a ledger exists
- deposit: manual proof, auto gateway, webhook, expiry, admin approval
- withdraw: limits, KYC gate, payout API, admin approval, refund-on-reject
- KYC: fields, file rules, status flow
- game aggregator: providers, launch endpoint, token, callback, demo mode
- admin panel stack + modules
- CMS: promotion / winner / VIP / referral modules
- queue + scheduler jobs
- API: /api routes, envelope, pagination, versioning
- tests present?
- red flags: plaintext passwords, raw SQL, hardcoded secrets/domains,
  missing migrations, obfuscated code, nulled/pirated license

Cite evidence as file paths (e.g. app/Services/WalletService.php).
If something is absent, write "ABSENT". If unclear, write "UNKNOWN".
Never guess.

Output one section per codebase, then a short "unknowns to verify" list.
Stop. Do not proceed to scoring.
```

---

## ২. মেসেজ ২ — স্কোর ও base নির্বাচন

```text
STEP 2 — SCORE AND SELECT.

Use the 100-point rubric from 19_BACKEND_COMPARISON_TEMPLATE.md
(weights: auth 8, ledger 12, deposit 10, withdraw 10, KYC 6,
game launch 12, admin 8, CMS 8, API 6, queue 6, tests 4,
maintainability 6, i18n 4).

Rules:
- A codebase with no ledger cannot be the base.
- A nulled/pirated codebase cannot be the base (architecture ideas only).
- If the top two are within 5 points, the one with the better
  wallet ledger + game launch wins.
- Do not average away a critical failure.

Output:
1) score table (A/B/C/D, total /100)
2) one-paragraph justification per codebase
3) BASE = <letter>, with 3 reasons
4) top 5 risks of the base
5) what the base is missing vs 18_BACKEND_INTEGRATION_CONTRACT.md
Stop. Do not write migration code yet.
```

---

## ৩. মেসেজ ৩ — গ্যাপ + পোর্ট প্ল্যান

```text
STEP 3 — GAP ANALYSIS AND PORT PLAN.

Compare the BASE against 18_BACKEND_INTEGRATION_CONTRACT.md.

Produce:
A. Endpoint gap table: contract endpoint | base route (or ABSENT) | action
   (reuse / adapt / build new)
B. DB gap table: contract table | base table | action
C. Module port table: module | from codebase (A/B/C/D) | why | risk
   (only port code that is license-safe)
D. Build-new list with rough effort (S/M/L)
E. Ordered migration plan (max 12 steps), each with a verification command
F. Data migration notes (users, wallets, ledger, pending deposits/withdrawals)

Rules:
- Never rename/drop existing production columns; add new ones.
- Never merge two auth systems; keep the base auth.
- Never copy a payment/game module without its config contract.
- Flag every place where the frontend contract must adapt instead.

Stop after the plan. Do not output code.
```

---

## ৪. মেসেজ ৪ — অ্যাডাপ্টার কোড (প্রথম স্লাইস)

```text
STEP 4 — IMPLEMENT THE FIRST SLICE ONLY.

Implement the adapter for:
- GET  /api/auth/me
- GET  /api/wallet
- GET  /api/deposit/methods
- POST /api/deposit
- POST /api/withdraw

Constraints:
- Laravel 10/11 style, FormRequest validation, Service class, API Resource.
- Response envelope exactly as 18_BACKEND_INTEGRATION_CONTRACT.md.
- Money as decimal strings, never floats.
- DB transaction + lockForUpdate for wallet mutations.
- Idempotency-Key support for POST.
- Feature tests for: success, validation error, insufficient balance,
  duplicate idempotency key.
- Do not touch unrelated modules.

Output complete files with paths. No ellipsis. Then a short test command list.
Stop.
```

---

## ৫. মেসেজ ৫ — যাচাই

```text
STEP 5 — REVIEW.

Run/describe:
- php artisan route:list --path=api
- php artisan test
- a 100-concurrent deposit/withdraw simulation (describe how)
- negative-balance check
- idempotency replay check

Then output a table: contract item | status (PASS/FAIL/PARTIAL) | evidence.
List only real failures and the smallest fix for each.
```

---

## ৬. এক-প্যারাগ্রাফ প্রম্পট (দ্রুত শুরু)

```text
You are a senior Laravel architect. I am giving you 3–4 Laravel codebases for
the same Bangladeshi casino/sportsbook product. First inventory each one
(versions, auth, wallet+ledger, deposit, withdraw, KYC, game aggregator, admin,
CMS, queue, API, tests, red flags) with file-path evidence. Then score them
against the 100-point rubric in 19_BACKEND_COMPARISON_TEMPLATE.md, choose ONE
base (no ledger or nulled code cannot be base), and give a gap + port plan
against 18_BACKEND_INTEGRATION_CONTRACT.md. Do not merge code blindly, do not
invent facts, write ABSENT/UNKNOWN where evidence is missing, and stop after
the plan. We will implement one slice at a time.
```

---

## ৭. Gemini-কে যা দিলে সবচেয়ে ভালো ফল

| দিলে | কেন |
|---|---|
| `18_BACKEND_INTEGRATION_CONTRACT.md` | target shape |
| `19_BACKEND_COMPARISON_TEMPLATE.md` | স্কোরিং ফর্ম |
| `07_DATA/funds.json` | deposit/withdraw limits |
| `07_DATA/footer.json` | CMS/settings চাহিদা |
| `07_DATA/games.json` + `providers.json` | game module চাহিদা |
| `05_COMPONENT_GEOMETRY.json` | কোন স্ক্রিন কোন API ব্যবহার করে |
| `13_GAME_LAUNCH_URLS.md` | launch pattern (deferred) |

> **দেবেন না:** আসল `.env`, API key, পাসওয়ার্ড, গ্রাহকের PII, পেমেন্ট প্রোভাইডারের secret। শুধু `.env.example` (redacted)।

---

## ৮. সিদ্ধান্তের পর কী হবে (এখন অবস্থা)

1. ~~`backend_analysis/script-A.md` …~~ → **সম্পন্ন**: `01_viperpro_recommended.md` … `06_almaz_frontend.md`
2. ~~`backend_analysis/COMPARISON.md`~~ → **সম্পন্ন** (স্কোর + সিদ্ধান্ত)
3. ~~`backend_analysis/GAP_PLAN.md`~~ → **সম্পন্ন** (endpoint/DB/module gap)
4. `backend_analysis/ADAPTER_PLAN.md` — এখন বাকি: `src/api` ↔ Laravel resource ম্যাপ
5. তারপর কোড — এক স্লাইস করে, টেস্টসহ

---

## ৯. Hold তালিকা

- ~~কোন স্ক্রিপ্ট base~~ → **নিষ্পত্তি: A `viperpro`** (প্রযুক্তিগতভাবে)
- **License যাচাই** — ক্রয়-রশিদ/কী ছাড়া base কোড ব্যবহার করা যাবে না
- **DB merge** — আসল production schema না দেখে নয় (লোকাল dump আছে, তবু backup নিন)
- **payment/game credential** — আপনার কাছে নেই; sandbox key দরকার
- **admin panel merge** — UI দেখে নয়
- **আসল গেম URL** — deferred; aggregator domain hardcode নয়
