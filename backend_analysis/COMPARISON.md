# COMPARISON — ৬টি কোডবেসের তুলনা ও চূড়ান্ত সুপারিশ

> **প্রশ্ন:** DarazPlay-স্টাইল frontend-এর জন্য কোন Laravel কোডবেস base হবে?
> **নীতি:** "সবচেয়ে বেশি ফিচার" নয় — **আমাদের frontend contract (`18`) সবচেয়ে কম কাজে পূরণ করে** সে-ই base।
> **তারিখ:** ২০২৬-১২-১২ · **পদ্ধতি:** read-only static analysis + DB dump parse + manual route/controller/model reading।

---

## ০. তুলনায় থাকা কোডবেস

| আইডি | নাম | রুট | ধরন |
|---|---|---|---|
| **A** | `viperpro` (লোকাল মডিফাইড) | `D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro` | Laravel 10 + Filament 3 + Vue SPA + JWT |
| **B** | `ViperPro_Casino` (স্টক) | `...\Viper_Pro_Download_12-12-26\ViperPro_Casino\codigo fonte` | একই base, পুরোনো |
| **C** | `goldsvet 11.5` | `...\goldsvet-script-11.5-main` | Laravel 8 + VanguardLTE shop/ATM + 1392 embedded গেম |
| **D** | `hoe` | `...\hoe\html` | Laravel 8 + Blade + TBS2 sportsbook |
| **E** | `goldenx` | `...\Архив\golden-x-main` | Laravel 7 + Blade + নিজস্ব mini-games |
| **F** | `ALMAZ` | `...\ALMAZ` | Vue only — backend নেই |

---

## ১. Hard gates (এগুলো ফেল করলে base অযোগ্য)

| Gate | A viper | B source | C goldsvet | D hoe | E goldenx | F almaz |
|---|---|---|---|---|---|---|
| Laravel ≥ 10 / PHP ≥ 8.1 | ✅ | ✅ | ❌ (8 / 7.2) | ❌ (8 / 8.0) | ❌ (7 / 8.0) | ❌ |
| Migrations আছে (schema reproducible) | ✅ 68 | ✅ 51 | ❌ 0 | ❌ 4 skeleton | ❌ 1 | ❌ |
| Obfuscation/eval নেই | ✅ (base64 ৩, ব্যাখ্যাযোগ্য) | ✅ | ❌ ionCube/eval | ✅ | ✅ | ✅ |
| License যাচাইযোগ্য | ⚠️ UNKNOWN | ⚠️ UNKNOWN | ⚠️ UNKNOWN | ⚠️ UNKNOWN | ⚠️ UNKNOWN | ⚠️ |
| JSON API-first (SPA) | ✅ | ✅ | ❌ | ❌ | ❌ | — |
| Multi-wallet + audit | ✅ | ✅ | ✅ (ভিন্ন মডেল) | ❌ | আংশিক | — |
| **ফল** | **PASS** | **PASS** | **FAIL** | **FAIL** | **FAIL** | **FAIL** |

> License ছাড়া কোনোটিই **আইনত** base করা যাবে না। নিচের সুপারিশ **প্রযুক্তিগত**; license যাচাই হলে কার্যকর।

---

## ২. ১০০-পয়েন্ট স্কোর (০–৫ × ওজন)

| # | ক্ষেত্র | ওজন | A viper | B source | C goldsvet | D hoe | E goldenx | F almaz |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| ১ | Auth + session | ৮ | ৪.৫ | ৪.৫ | ৩.৫ | ৩.০ | ২.৫ | ০ |
| ২ | Wallet + ledger | ১২ | ৪.০ | ৪.০ | ৪.৫ | ৩.৫ | ৩.০ | ০ |
| ৩ | Deposit | ১০ | ২.৫ | ২.৫ | ৩.০ | ৩.০ | ২.৫ | ০ |
| ৪ | Withdraw + payout | ১০ | ৪.০ | ৩.৫ | ৪.০ | ৩.৫ | ৩.০ | ০ |
| ৫ | KYC | ৬ | ২.৫ | ১.৫ | ৪.০ | ৩.০ | ২.০ | ০ |
| ৬ | Game launch | ১২ | ৫.০ | ৫.০ | ৪.৫ | ৪.০ | ৩.৫ | ০ |
| ৭ | Admin panel | ৮ | ৪.৫ | ৪.৫ | ৪.০ | ৩.০ | ৩.০ | ০ |
| ৮ | CMS/marketing | ৮ | ৪.০ | ৪.০ | ৪.৫ | ৩.৫ | ৩.৫ | ০ |
| ৯ | API quality | ৬ | ৪.০ | ৪.০ | ২.৫ | ১.৫ | ১.৫ | ০ |
| ১০ | Queue/cron/ops | ৬ | ৩.৫ | ৩.৫ | ৪.৫ | ২.৫ | ৩.০ | ০ |
| ১১ | Tests | ৪ | ১.০ | ১.০ | ০.৫ | ০.৫ | ০.৫ | ০ |
| ১২ | Code structure | ৬ | ৪.০ | ৪.০ | ২.০ | ১.৫ | ১.৫ | ১.০ |
| ১৩ | i18n / বাংলা | ৪ | ৩.৫ | ৩.৫ | ৪.০ | ২.০ | ২.০ | ১.০ |
| | **মোট / ১০০** | **১০০** | **৭৫.৮** | **৭৩.৬** | **৭৪.০** | **৫৮.৪** | **৫২.৬** | **২.০** |

**পাঠ:** A, B, C কাছাকাছি (≤৫)। টাইব্রেকার = **ledger + game launch** → A/B (৯.০) > C (৯.০কিন্তু ভিন্ন মডেল)। আর C hard gate-এ বাদ।

> **C-এর স্কোর কেন এত উঁচু?** কারণ ফিচার গণনা বেশি (tournament/bonus/ATM)। কিন্তু আমাদের contract-এর ৬০% (SPA API, user wallet, aggregator launch, migration) C-তে **নেই** বা ভিন্ন মডেলে। স্কোর = ফিচার-প্রাচুর্য, contract-fit নয়।

---

## ৩. Contract-fit সত্য টেবিল

| Contract § | A viper | B source | C goldsvet | D hoe | E goldenx |
|---|---|---|---|---|---|
| §৪ Auth (`/api/auth/*`) | ✅ JWT | ✅ | ⚠️ mixed | ❌ session | ❌ session |
| §৫ Envelope/ledger | ⚠️ | ⚠️ | ⚠️ | ❌ | ⚠️ |
| §৬ Deposit (manual + auto) | ⚠️ Pix mock | ⚠️ | ⚠️ | ⚠️ | ⚠️ |
| §৭ Withdraw gate | ✅ strong | ⚠️ | ✅ | ⚠️ | ⚠️ |
| §৮ KYC document | ❌ | ❌ | ⚠️ phone/SMS | ✅ doc front/back | ❌ |
| §৯-১১ Game launch/aggregator | ✅ 12 providers | ✅ | ❌ embedded | ✅ TBS2 | ⚠️ ForB2B |
| §১২ Sportsbook | ❌ stub | ❌ | ❌ | ✅ **real** | ❌ |
| §১৩ Winner/VIP/referral | ⚠️ VIP/ref আছে, winner নেই | ⚠️ | ✅ | ⚠️ | ⚠️ |
| §১৪ Admin approve | ✅ Filament | ✅ | ✅ | ⚠️ Blade | ⚠️ |
| §১৫ Audit/security | ⚠️ | ⚠️ | ❌ obfuscated | ❌ | ❌ |
| §১৬ বাংলা | ❌ | ❌ | ❌ | ❌ | ❌ |

**সিদ্ধান্ত:** কোনো কোডবেসই ১০০% contract-fit নয়। কিন্তু **A** সবচেয়ে কম নতুন কোডে পৌঁছায়, কারণ:
- একমাত্র SPA-ready JSON API + JWT + multi-wallet + 12 provider launch + Filament admin একসাথে আছে।
- KYC ও sportsbook বাদে বাকি সব "যোগ" করতে হয়, "পুনর্লিখন" নয়।

---

## ৪. চূড়ান্ত সুপারিশ

### ✅ Base = **A. `viperpro` (লোকাল মডিফাইড)**

কারণ (প্রমাণসহ):
1. **Contract-compatible API:** `/api/auth/*`, `/api/profile/*`, `/api/wallet/*`, `/api/games/*` — ৭৭ route, JWT, SPA।
2. **Multi-wallet + rollover:** `wallets.balance/balance_withdrawal/balance_bonus/balance_deposit_rollover` + `Core::DiscountBalance/payWithRollover`।
3. **12 provider distribution + webhook:** `games.distribution`, ১১ trait, `games_keys` credentials, ১২ sync command।
4. **Filament 3 admin:** deposit/withdraw/game/provider/user/VIP/mission/banner CRUD ready।
5. **লোকালে KYC/phone flow:** `VerificationController` + `withdrawal_phone` migration — স্টকে নেই।
6. **Migration-first:** ৬৮ migration; DB reproducible।

### 📦 পোর্ট হবে (কোড নয়, প্যাটার্ন)

| উৎস | কী | কোথায় |
|---|---|---|
| **D hoe** | TBS2 sportsbook client (`openGame`, `changeHallConfig`, `getBalance/writeBet` callback) | `app/Services/Sportsbook/Tbs2Client.php` |
| **D hoe** | KYC document flow (front/back, 5MB, approve/reject reason) | `kyc_submissions` + Filament review |
| **D hoe** | Promo code engine + manual deposit token | `promo_codes`, `deposits.trx_id` |
| **E goldenx** | `history_balances` snapshot (`balance_before/after`) | `wallet_changes`-এ যোগ |
| **E goldenx** | Mini-game engines (Crash/Mines/Wheel/x100/Keno/Jackpot) | আলাদা `modules/games` — phase 2 |
| **C goldsvet** | Tournament/progress/happy-hour schema ধারণা | `tournaments`, `vip_progress` |
| **F almaz** | শুধু UI/i18n রেফারেন্স | — |

### 🆕 নতুন লিখতে হবে
1. **Payment layer:** bKash/Nagad/Rocket/Upay adapter + manual deposit (trxId/proof) + idempotent credit।
2. **Withdraw payout:** bKash/Nagad disbursement adapter (আপাতত manual + admin note)।
3. **KYC v2:** NID front/back/selfie + encryption + reject reason + admin screen।
4. **Sportsbook:** TBS2 integration + `sports_events/bets` + settlement (D-এর রেফারেন্স)।
5. **Winner board + promotions API:** `/api/winners`, `/api/promotions`।
6. **API adapter:** consistent envelope, `/api/v1`, OpenAPI, idempotency.
7. **বাংলা locale + copy** (frontend packet-এর `06_COPY_DECK.bn.json` অনুযায়ী)।

### 🚫 base নয়
- **C goldsvet** — Laravel 8 EOL, migration নেই, obfuscated, embedded 1392 গেম (copyright), shop/ATM মডেল।
- **D hoe / E goldenx** — single balance, Blade-only, RUB, no SPA API; শুধু মডিউল রেফারেন্স।
- **F almaz** — backend নেই।
- **B source** — লোকালের পুরোনো সংস্করণ; শুধু diff/upstream reference।

---

## ৫. সবচেয়ে বড় ঝুঁকি

| ঝুঁকি | সম্ভাবনা | প্রভাব | প্রশমন |
|---|---|---|---|
| **License unverified** (সব প্রজেক্ট) | উচ্চ | আইনি/বাণিজ্যিক | ক্রয়-রশিদ/লাইসেন্স কী চেক; না থাকলে greenfield Laravel 11 + শুধু schema/flow |
| Pix/OTP mock প্রোডাকশনে যাওয়া | উচ্চ | আর্থিক/নিরাপত্তা | mock code মুছে adapter বসানো; `APP_ENV=production` |
| ডাবল ক্রেডিট (idempotency নেই) | মাঝারি | আর্থিক | `DB::transaction` + `lockForUpdate` + unique `(gateway, gateway_txn_id)` |
| Sportsbook TBS2 ডোমেইন বন্ধ | মাঝারি | ফিচার | provider interface + fallback aggregator |
| Embedded/clone গেমের copyright | মাঝারি | আইনি | কোনো clone গেম রাখা যাবে না; শুধু licensed aggregator |
| Laravel 10 → 11 upgrade | নিম্ন | সময় | base freeze করে ধীরে upgrade |

---

## ৬. আনুমানিক কাজ

| ধাপ | দিন |
|---|---:|
| Base freeze + `.env`/DB/migrate + smoke test | ২ |
| API adapter + envelope + `/api/v1` + OpenAPI | ৩ |
| Ledger v2 + idempotency + negative guard | ৩ |
| Deposit (manual + bKash/Nagad adapter) | ৫ |
| Withdraw payout adapter + admin note | ৪ |
| KYC v2 + Filament review | ৩ |
| Winner board + promotions API + CMS | ৩ |
| Sportsbook TBS2 (D রেফারেন্স) | ৫ |
| বাংলা locale + seed + QA | ৩ |
| Load/security/acceptance | ৩ |
| **মোট (১ ডেভেলপার)** | **~৩৪ দিন** |

> ২ ডেভেলপার + parallel হলে ~২০–২৪ দিন; sportsbook provider-এর sandbox নির্ভর।

---

## ৭. প্রথম ৩টি ধাপ (আজই)

1. **License যাচাই** — `viperpro`-এর ক্রয়-রশিদ/সাপোর্ট অ্যাকাউন্ট; না থাকলে আইনি পরামর্শ।
2. **Base freeze** — `composer.lock`, `sql/viperpro.1.6.1.sql`, `.env.example`, `git init` + tag `base-2026-12-12`।
3. **Contract spike** — `/api/auth/login` + `/api/wallet` + `/api/games/all` তিনটি endpoint-কে `18`-এর envelope-এ মুড়ে Postman collection + OpenAPI skeleton।

---

## ৮. প্রমাণ সূচক

| দাবি | ফাইল |
|---|---|
| A-এর ৭৭ route / ৬৮ migration / ৪২ model | `backend_analysis/viperpro-recommended.{json,md}` |
| B-এর diff | `backend_analysis/viperpro-source.{json,md}`, §৩ |
| C-এর ৭৩ `w_` টেবিল / ১৩৯২ গেম | `goldsvet-11.5.md` + `addons/database.sql` parse |
| D-এর TBS2 sportsbook | `hoe.md` + `PageController@sport` |
| E-এর mini-games / ৪২ টেবিল | `goldenx.md` + `goldenx_baza.sql` |
| F-এর backend অনুপস্থিতি | `almaz-frontend.md` |
