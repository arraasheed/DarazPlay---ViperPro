# 19 — Backend Comparison — **ভরা ফর্ম** (৬টি কোডবেস)

> এটি মূল টেমপ্লেটের ভরা সংস্করণ। পূর্ণ বিশ্লেষণ: `backend_analysis/COMPARISON.md`; প্রতিটির বিস্তারিত: `backend_analysis/01…06_*.md`।
> **স্ক্রিপ্ট:** A = `viperpro` লোকাল · B = `ViperPro_Casino` স্টক · C = `goldsvet 11.5` · D = `hoe` · E = `goldenx` · F = `ALMAZ` (Vue only)।

---

## ০. স্ক্রিপ্ট পরিচিতি

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| নাম / ফোল্ডার | `viperpro` (লোকাল) | `ViperPro_Casino` | `goldsvet-script-11.5-main` | `hoe/html` | `golden-x-main` | `ALMAZ` |
| সোর্স | Loki/লোকাল মডিফাইড | কমার্শিয়াল ডাউনলোড | কমার্শিয়াল (VanguardLTE) | প্রিমিয়াম স্ক্রিপ্ট | প্রিমিয়াম স্ক্রিপ্ট | ডেমো/এজেন্সি ফ্রন্টএন্ড |
| Laravel | 10.10 | 10.10 | 8.x | 8.75 | 7.29 | — |
| PHP | 8.1 | 8.1 | 7.2 | 7.3–8.0 | 7.2.5–8.0 | — |
| শেষ আপডেট (migration) | 2026-06 | 2024-03 | অজানা | অজানা | অজানা | — |
| লাইসেন্স | **UNKNOWN** | **UNKNOWN** | **UNKNOWN** | **UNKNOWN** | **UNKNOWN** | **UNKNOWN** |
| ডেমো URL | লোকাল `viperpro.test` | `viperpro.cloud` | নেই | `hoecasino1.com` (কোডে) | `friends-casino36.com` (ফ্রন্টএন্ড) | — |
| মূল উদ্দেশ্য | Brazil Pix casino SPA | একই, পুরোনো | shop/ATM/agent casino | RU casino + sports | RU casino + mini-games | UI only |
| Routes / Models / Migrations | 77 / 42 / 68 | 72 / 39 / 51 | 387 / 4 Eloquent / 0 | 91 / 30 / 4 | 176 / 37 / 1 | 0 / 0 / 0 |
| SQL tables | 101 (dump) | ~101 | 73 (`w_`) | 30 (dump) | 42 (dump) | 0 |

---

## ১. দ্রুত স্কোরকার্ড (০–৫)

| # | ক্ষেত্র | ওজন | A | B | C | D | E | F |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | Auth + session | 8 | 4.5 | 4.5 | 3.5 | 3.0 | 2.5 | 0 |
| 2 | Wallet + ledger | 12 | 4.0 | 4.0 | 4.5 | 3.5 | 3.0 | 0 |
| 3 | Deposit | 10 | 2.5 | 2.5 | 3.0 | 3.0 | 2.5 | 0 |
| 4 | Withdraw + payout | 10 | 4.0 | 3.5 | 4.0 | 3.5 | 3.0 | 0 |
| 5 | KYC | 6 | 2.5 | 1.5 | 4.0 | 3.0 | 2.0 | 0 |
| 6 | Game launch | 12 | 5.0 | 5.0 | 4.5 | 4.0 | 3.5 | 0 |
| 7 | Admin | 8 | 4.5 | 4.5 | 4.0 | 3.0 | 3.0 | 0 |
| 8 | CMS | 8 | 4.0 | 4.0 | 4.5 | 3.5 | 3.5 | 0 |
| 9 | API quality | 6 | 4.0 | 4.0 | 2.5 | 1.5 | 1.5 | 0 |
| 10 | Queue/cron | 6 | 3.5 | 3.5 | 4.5 | 2.5 | 3.0 | 0 |
| 11 | Tests | 4 | 1.0 | 1.0 | 0.5 | 0.5 | 0.5 | 0 |
| 12 | Code structure | 6 | 4.0 | 4.0 | 2.0 | 1.5 | 1.5 | 1.0 |
| 13 | i18n / বাংলা | 4 | 3.5 | 3.5 | 4.0 | 2.0 | 2.0 | 1.0 |
| **মোট** | | **100** | **75.8** | **73.6** | **74.0** | **58.4** | **52.6** | **2.0** |

**সিদ্ধান্ত:** A/B/C কাছাকাছি; hard gate + ledger + launch tiebreak → **A**। C hard gate FAIL। D/E/F base নয়।

---

## ২. Auth ও ইউজার

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Driver | JWT + Sanctum | JWT + Sanctum | session + JWT (mixed) | session + Sanctum | session (UI) | — |
| SPA cookie | Bearer JWT | Bearer | না | না | না | — |
| 2FA/OTP | email+WhatsApp OTP (mock) | নেই | Google2FA | Google2FA | নেই | UI only |
| Registration | name/email/password + inviter | একই | email/username | username/email | email/username | UI |
| Referral at signup | ✅ `inviter` | ✅ | ✅ `inviter_id` | ✅ | ✅ `ref_id` | — |
| Password reset | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Session fixation | JWT stateless | ✅ | session | session | session | — |
| Login rate limit | 60/min (shared) | ✅ | নেই | নেই | নেই | — |
| Roles/permissions | Spatie | Spatie | `laravel-roles` | `is_admin` | `admin` | — |
| User status | ❌ (banned dropped) | ❌ | ✅ ban/block | ✅ `is_ban` | ✅ `ban` | — |

---

## ৩. Wallet ও ledger

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Wallet type | main+withdrawal+bonus+demo | একই | user + shop/bank | single `users.balance` | single + demo | — |
| Ledger table | `wallet_changes` (snapshot নেই) | একই | `w_statistics/activity` | `wager`, `games` | `history_balances` (before/after) | — |
| Derive balance | না | না | না | না | না | — |
| Negative constraint | কোডে চেক | কোডে | DB না | কোডে | কোডে | — |
| Currency | multi (`currencies`) | ✅ | per shop | RUB hardcode | RUB hardcode | — |
| Transaction ref | `payment_id`, `reference` | ✅ | `txn_id` | `token` | `transaction` | — |
| Turnover/wagering | `balance_*_rollover` | ✅ | `w_progress` | `wager` table | `sum_to_withdraw` | — |
| Bonus expiry | না | না | `w_happyhours` | codes expire | `time_promo` | — |
| Manual adjustment | Filament Wallet | ✅ | ✅ backend | ✅ `sendBalance` | ✅ admin | — |
| Reconciliation job | না | না | schedule | না | না | — |

**প্রমাণ:** `create_wallets_table`, `Wallet.php`, `Core::DiscountBalance`, `w_users.balance`, `hoe.sql:users/wager`, `goldenx_baza.sql:history_balances`।

---

## ৪. Deposit

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Methods | Pix (mock) | SuitPay/BsPay/Stripe | crypto/SMS/bank/credit | FreeKassa/Qiwi/YooMoney/… | FreeKassa/Payeer/… | — |
| Channel config | `gateways` + `settings` | ✅ | `w_payment_settings` | `systems` | `system_dep` | — |
| Manual proof (trxId) | ❌ | ❌ | আংশিক | ✅ `token` | ✅ `transaction` | — |
| Auto gateway/webhook | ✅ (mock) | ✅ | ✅ | ✅ | ✅ | — |
| Min/max config | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Bonus % | ✅ initial_bonus | ✅ | ✅ welcome/SMS | ✅ codes | ✅ dep_promo | — |
| Expiry minutes | ❌ | ❌ | আংশিক | না | না | — |
| Pending limit | ❌ | ❌ | না | না | না | — |
| Admin approve | Filament | ✅ | ✅ | ✅ | ✅ | — |
| Idempotent credit | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| Duplicate trxId | ❌ | ❌ | ❌ | ❌ | ❌ | — |

> **কোনোটিতেই বাংলাদেশি গেটওয়ে বা idempotency নেই** — নতুন করে লিখতে হবে।

---

## ৫. Withdraw

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Min/max | `settings` | ✅ | ✅ | ✅ | ✅ | — |
| KYC gate | name+email+phone (doc নেই) | name/email | phone/SMS | doc pending? | না | — |
| Phone verification | ✅ OTP (mock) | ❌ | ✅ SMS | ✅ | ❌ | — |
| Max phone numbers | 1 (unique) | — | 1 | 1 | 0 | — |
| Payout API | ❌ manual/admin | SuitPay | ❌ ATM/cashier | ❌ manual | ❌ manual | — |
| Manual payout | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Pending lock | balance decrement | ✅ | ✅ | ✅ | ✅ | — |
| Reject → refund | ✅ (ভুল wallet হতে পারে) | ✅ | ✅ | ✅ | ✅ | — |
| Admin note | ❌ | ❌ | ✅ activity | ✅ reason | ❌ | — |
| Fee/commission | ❌ | ❌ | ✅ | ✅ `com` | ✅ `comm_percent` | — |

---

## ৬. KYC

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Fields | name, email, phone | name/email | phone, SMS | name, surname, dob, gender, country, city | email only | — |
| File types/size | ❌ | ❌ | ❌ | jpeg/jpg/png ≤5MB | ❌ | — |
| Status flow | phone verify only | — | phone verified | pending→approved/rejected(delete) | email verified | — |
| Admin review UI | ❌ | ❌ | SMS/verification | ✅ Blade table | ❌ | — |
| Rejection reason | ❌ | ❌ | ❌ | ❌ (delete) | ❌ | — |
| Encryption at rest | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| Third-party | ❌ | ❌ | ❌ | ❌ | ❌ | — |

> **D (hoe)** সবচেয়ে ভালো KYC রেফারেন্স; selfie/encryption/reason যোগ করতে হবে।

---

## ৭. Game aggregator

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Providers | 12 distribution | একই (কিছু কম) | 1392 embedded | TBS2 | ForB2B | — |
| Launch endpoint | trait → SPA | ✅ | `GamesController@go` | `PageController@sport` | `SlotsController@game` | — |
| Token generation | `MakeToken/DecToken` + provider API | ✅ | না (PHP game) | TBS2 `openGame` | `api_token` | — |
| Token expiry | provider-নির্ভর | ✅ | — | `game_token_date` | `game_token_date` | — |
| Demo mode | ✅ | ✅ | ✅ (demo01 user) | ✅ `demo=0/1` | ✅ `-demo` | — |
| Callback/postback | ✅ ৭ route | ✅ | local game | ✅ `/slots/callback` | ✅ `/callback` | — |
| Balance sync | webhook → wallet | ✅ | local | callback → `users.balance` | callback | — |
| Error handling | ⚠️ generic | ⚠️ | ⚠️ | ⚠️ | ⚠️ | — |
| Game list sync | ১২ command | ✅ | file folders | `Slots::parseSlots` | API | — |
| Thumbnail | provider/cover | ✅ | local jpg | TBS2 cdn | ForB2B icons | — |

**Hardcoded domain:** C `login.loc`/`grandxmega`; D `tbs2api.dark-a.com`; E `int.apiforb2b.com`; A/B endpoint DB-driven (ভালো)।

---

## ৮. Admin panel

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Framework | Filament 3 | Filament 3 | Blade+DataTables | Blade+DataTables | Blade | — |
| Deposit approve | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Withdraw approve | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| KYC review | ❌ | ❌ | SMS | ✅ | ❌ | — |
| User management | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Game/provider CRUD | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Promotion/banner | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Winner board | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| VIP/referral config | ✅ | ✅ | ✅ | ✅ | আংশিক | — |
| Reports/export | ✅ basic | ✅ | ✅ | ✅ | ✅ | — |
| Roles/permissions | Spatie | ✅ | ✅ | `is_admin` | `admin` | — |
| Audit log | ❌ | ❌ | `w_user_activity` | ❌ | ❌ | — |

---

## ৯. CMS / marketing

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Promotion categories | আংশিক | আংশিক | ✅ | ✅ | ✅ | UI |
| Winner board periods | ❌ (spin winners only) | ❌ | ❌ | ❌ | ❌ | UI |
| VIP levels/benefits | ✅ `vips/vip_users` | ✅ | `w_progress` | `ranks` | ❌ | UI |
| Referral multi-level | ✅ ৩ লেভেল | ✅ | ✅ `w_rewards` | ১ লেভেল | ১ লেভেল | UI |
| Commission config | CPA/revshare | ✅ | ✅ | `ref_%` | `ref_coeff` | — |
| Banner scheduling | ❌ | ❌ | ✅ | আংশিক | আংশিক | — |
| Bengali | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Multi-brand/theme | ✅ `custom_layouts` | ✅ | ✅ per shop | ❌ | `theme` | UI |
| SEO fields | আংশিক | ✅ | ✅ | ✅ | ✅ `meta_tags` | — |

---

## ১০. API quality

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| `/api` routes | ✅ 46 | ✅ | ✅ agent API | ❌ (Blade POST) | ❌ | — |
| Consistent envelope | ❌ | ❌ | আংশিক | ❌ | ❌ | — |
| Pagination | Laravel | ✅ | DataTables | DataTables | custom | — |
| Validation messages | মিশ্র ভাষা | ✅ | ✅ | রুশ | রুশ | — |
| Error codes | HTTP only | ✅ | আংশিক | ❌ | ❌ | — |
| OpenAPI | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| Versioning | ❌ | ❌ | `V2` fragment | ❌ | ❌ | — |
| CORS | default | ✅ | ✅ | не | ❌ | — |
| Rate limiting | 60/min | ✅ | ❌ | ❌ | ❌ | — |

---

## ১১. Queue / cron / ops

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Queue driver | sync (default) | sync | redis/db | sync | sync | — |
| Deposit expiry job | ❌ | ❌ | ✅ bank decrease | ❌ | ❌ | — |
| Payout retry | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| Provider reconciliation | ❌ | ❌ | ✅ securities | ❌ | ❌ | — |
| Schedule entries | 1 | 1 | 22 | 2 (১টি comment) | 2 | — |
| Failed job handling | ✅ table | ✅ | ✅ | ✅ | ✅ | — |
| Logging/monitoring | stack | ✅ | debugbar | stack | stack | — |
| Backup | ❌ | ❌ | spatie/db-dumper | ❌ | ❌ | — |
| Docker/deploy | ❌ | ❌ | ❌ | ❌ | ❌ | — |

---

## ১২. Code health

| প্রশ্ন | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| PSR-12/Pint | ✅ Pint | ✅ | ❌ | ❌ | ❌ | ✅ (Vue) |
| Service/Repository | আংশিক trait/helper | ✅ | ❌ | ❌ | ❌ | — |
| Fat controllers | মাঝারি | ✅ | মাঝারি | ✅ (Admin 70+) | ✅ (Admin 60+) | — |
| Tests | skeleton | skeleton | skeleton | skeleton | skeleton | ❌ |
| PHPStan | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| Composer audit | চালানো হয়নি | — | — | — | — | — |
| N+1 risk | মাঝারি | ✅ | মাঝারি | বেশি | বেশি | — |
| Hardcoded secrets | ৬ (Vue) | ✅ | ১ README | ১ 2FA | ২ | ০ |
| `.env.example` | ✅ | ✅ | ✅ | ✅ | ✅ | — |

---

## ১৩. ঝুঁকি ও লাল পতাকা

| লাল পতাকা | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| পাসওয়ার্ড hash নয় | ❌ | ❌ | ❌ | ❌ | ❌ | — |
| raw SQL/unsanitized | ❌ | ❌ | আংশিক | ❌ | ❌ | — |
| hardcoded API key/domain | আংশিক | আংশিক | ✅ | ✅ | ✅ | — |
| ledger ছাড়া balance update | ✅ (সব) | ✅ | ✅ | ✅ | ✅ | — |
| client-side balance trust | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| license ছাড়া premium | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| obfuscated/encoded PHP | আংশিক (base64) | আংশিক | ✅ ionCube/eval | ❌ | ❌ | ❌ |
| missing migrations | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| nulled/pirated | অজানা | অজানা | অজানা | অজানা | অজানা | অজানা |

---

## ১৪. চূড়ান্ত সিদ্ধান্ত ম্যাট্রিক্স

| প্রশ্ন | উত্তর |
|---|---|
| Base স্ক্রিপ্ট | **A — `viperpro` (লোকাল মডিফাইড)** |
| কেন | একমাত্র SPA-ready JWT API + multi-wallet + 12 provider launch + Filament admin + 68 migration; KYC/phone + Pix লোকালে যোগ করা |
| কোন ৩টি মডিউল অন্য স্ক্রিপ্ট থেকে | ১) **sportsbook** ← D `hoe` (TBS2) · ২) **KYC document + promo code** ← D · ৩) **mini-games + balance history** ← E `goldenx` |
| কোন মডিউল নতুন লিখতে হবে | bKash/Nagad deposit/withdraw adapter, KYC v2 (NID+selfie+encrypt), winner board, `/api/v1` envelope, idempotency, বাংলা locale |
| সবচেয়ে বড় ঝুঁকি | **License unverified** + Pix/OTP mock প্রোডাকশনে যাওয়া |
| আনুমানিক কাজ | ~৩৪ দিন (১ ডেভ), ~২০–২৪ দিন (২ ডেভ) |
| প্রথম ৩টি ধাপ | license যাচাই → base freeze (lock/dump/tag) → auth+wallet+games contract spike |

---

## ১৫. Migration plan (base বাছার পরে)

1. **Base freeze** — `composer.lock`, `sql/viperpro.1.6.1.sql`, `.env.example`, tag `base-2026-12-12`।
2. **Contract gap** — `GAP_PLAN.md` §১ (৪ REUSE / ১২ ADAPT / ১৩ NEW)।
3. **DB merge** — নতুন টেবিল/কলাম শুধু যোগ; backfill `wallet_changes` → `wallet_ledger`।
4. **Adapter layer** — `app/Services/Frontend/*` + `app/Services/Sportsbook/*` + consistent envelope।
5. **Seed** — ৯ ক্যাটাগরি, providers, games, promotions, winners, VIP, referral।
6. **Admin** — deposit/withdraw approve → KYC review → audit log।
7. **Game launch** — provider sandbox → token → iframe; `503 GAME_UNAVAILABLE`।
8. **Security** — rate limit, OTP hardening, NID encryption, `APP_DEBUG=false`।
9. **Load test** — 100 concurrent deposit/withdraw; negative balance check; callback replay।
10. **Cutover** — queue worker, cron, backup, DNS।
