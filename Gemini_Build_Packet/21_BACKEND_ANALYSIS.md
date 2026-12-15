# 21 — Backend Analysis (৬টি Laravel কোডবেস) — সিদ্ধান্ত, স্কোর, গ্যাপ

> **এটি `18` + `19` + `20`-এর সাথে ব্যাকএন্ড চ্যাটে দিন।**
> **প্রশ্ন:** DarazPlay-স্টাইল SPA frontend-এর জন্য কোন backend base?
> **উত্তর (প্রমাণভিত্তিক):** **`viperpro` (লোকাল মডিফাইড)** — Laravel 10 + Filament 3 + Vue SPA + JWT + multi-wallet + ১২ provider launch।
> **পদ্ধতি:** read-only static inspection, DB dump parse, route/controller/model/migration পড়া। কোনো কিছু চালানো বা বদলানো হয়নি।
> **নীতি:** প্রমাণ নেই → `ABSENT`/`UNKNOWN`। কোনো আর্কিটেকচার বানানো হয়নি।

---

## ০. তুলনায় থাকা কোডবেস

| আইডি | নাম | ধরন | রুট |
|---|---|---|---|
| **A** | `viperpro` (লোকাল) | Laravel 10 + Vue SPA + JWT + Filament 3 | `D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro` |
| **B** | `ViperPro_Casino` (স্টক) | একই base, পুরোনো | `...\Viper_Pro_Download_12-12-26\ViperPro_Casino\codigo fonte` |
| **C** | `goldsvet 11.5` | Laravel 8 + VanguardLTE shop/ATM + ১৩৯২ embedded গেম | `...\goldsvet-script-11.5-main` |
| **D** | `hoe` | Laravel 8 + Blade + **আসল TBS2 sportsbook** | `...\hoe\html` |
| **E** | `goldenx` | Laravel 7 + Blade + নিজস্ব mini-games | `...\Архив\golden-x-main` |
| **F** | `ALMAZ` | Vue only — backend নেই | `...\ALMAZ` |

---

## ১. এক নজরে (সংখ্যাগুলো স্ক্রিপ্ট-গণনা, অনুমান নয়)

| | A viper | B source | C goldsvet | D hoe | E goldenx | F almaz |
|---|---|---|---|---|---|---|
| Laravel / PHP | 10.10 / 8.1 | 10.10 / 8.1 | 8.x / 7.2 | 8.75 / 8.0 | 7.29 / 8.0 | — |
| Routes | **77** | 72 | 387 | 91 | 176 | 0 |
| Controllers | 32 | 68 | 74 | 7 | 34 | 0 |
| Models | **42** | 39 | 4 Eloquent | 30 | 37 | 0 |
| Migrations | **68** | 51 | **0** | 4 (skeleton) | 1 | 0 |
| DB টেবিল (dump) | 101 | ~101 | 73 (`w_`) | 30 | 42 | 0 |
| Auth | JWT + Sanctum | একই | session+JWT মিশ্র | session + 2FA | session | — |
| Wallet | multi-balance | একই | shop/agent/ATM | একক `balance` | একক + demo | — |
| Sportsbook | **stub only** | stub | নেই | **আসল TBS2** | নেই | নেই |
| Admin | Filament 3 | Filament 3 | Blade+DT | Blade+DT | Blade | নেই |
| License | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN |

---

## ২. Hard gates (ফেল করলে base অযোগ্য)

| Gate | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Laravel ≥10 / PHP ≥8.1 | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Migrations (schema reproducible) | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Obfuscation/eval নেই | ✅ | ✅ | ❌ ionCube+eval | ✅ | ✅ | ✅ |
| JSON API-first (SPA) | ✅ | ✅ | ❌ | ❌ | ❌ | — |
| License যাচাইযোগ্য | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ |
| **ফল** | **PASS** | **PASS** | FAIL | FAIL | FAIL | FAIL |

> **License**: ছয়টিরই প্রমাণ নেই। **আইনত base করার আগে ক্রয়-রশিদ/লাইসেন্স কী অবশ্যই যাচাই করতে হবে।** নিচের সুপারিশ প্রযুক্তিগত।

---

## ৩. ১০০-পয়েন্ট স্কোর

| # | ক্ষেত্র | ওজন | A | B | C | D | E | F |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| ১ | Auth + session | ৮ | ৪.৫ | ৪.৫ | ৩.৫ | ৩.০ | ২.৫ | ০ |
| ২ | Wallet + ledger | ১২ | ৪.০ | ৪.০ | ৪.৫ | ৩.৫ | ৩.০ | ০ |
| ৩ | Deposit | ১০ | ২.৫ | ২.৫ | ৩.০ | ৩.০ | ২.৫ | ০ |
| ৪ | Withdraw + payout | ১০ | ৪.০ | ৩.৫ | ৪.০ | ৩.৫ | ৩.০ | ০ |
| ৫ | KYC | ৬ | ২.৫ | ১.৫ | ৪.০ | ৩.০ | ২.০ | ০ |
| ৬ | Game launch | ১২ | ৫.০ | ৫.০ | ৪.৫ | ৪.০ | ৩.৫ | ০ |
| ৭ | Admin | ৮ | ৪.৫ | ৪.৫ | ৪.০ | ৩.০ | ৩.০ | ০ |
| ৮ | CMS | ৮ | ৪.০ | ৪.০ | ৪.৫ | ৩.৫ | ৩.৫ | ০ |
| ৯ | API quality | ৬ | ৪.০ | ৪.০ | ২.৫ | ১.৫ | ১.৫ | ০ |
| ১০ | Queue/cron | ৬ | ৩.৫ | ৩.৫ | ৪.৫ | ২.৫ | ৩.০ | ০ |
| ১১ | Tests | ৪ | ১.০ | ১.০ | ০.৫ | ০.৫ | ০.৫ | ০ |
| ১২ | Code structure | ৬ | ৪.০ | ৪.০ | ২.০ | ১.৫ | ১.৫ | ১.০ |
| ১৩ | i18n / বাংলা | ৪ | ৩.৫ | ৩.৫ | ৪.০ | ২.০ | ২.০ | ১.০ |
| | **মোট /১০০** | | **৭৫.৮** | **৭৩.৬** | **৭৪.০** | **৫৮.৪** | **৫২.৬** | **২.০** |

**পাঠ:** C-এর সংখ্যা উঁচু কারণ ফিচার বেশি — কিন্তু contract-fit কম এবং hard gate ফেল। A/B শীর্ষে (≤৫ নয়, তাই tiebreak লাগেনি); A = B-এর superset।

---

## ৪. প্রতিটি কোডবেস — এক প্যারা

**A `viperpro` (base)** — একমাত্র SPA-ready: JWT API (`POST /api/login`, `/api/me`, `/api/profile/wallet`), multi-balance wallet (`balance`, `balance_withdrawal`, `balance_bonus`, `balance_deposit_rollover`), ১২ distribution + ১১ provider trait + webhook, Filament 3 (১৪ resource), ৬৮ migration, লোকালে যোগ হয়েছে OTP + `withdrawal_phone` + DigitoPay/SharkPay + Evergame/PlayGaming/Venix। **নেই:** আসল sportsbook, KYC document, বাংলাদেশি পেমেন্ট, winner board, ledger snapshot, idempotency।

**B `ViperPro_Casino` (স্টক)** — একই কোডের পুরোনো সংস্করণ: ৫১ migration, ৭২ route, SuitPay/BsPay/Stripe, ১৩টি private Pragmatic-ক্লোন controller (copyright ঝুঁকি), KYC/OTP নেই। শুধু **diff ও upstream reference** হিসেবে রাখুন।

**C `goldsvet 11.5`** — VanguardLTE multi-shop/agent/ATM প্ল্যাটফর্ম: ৩৮৭ route, ৭৩টি `w_` টেবিল, ১৩৯২ embedded PHP গেম, tournament/bonus/happy-hour শক্ত। কিন্তু Laravel 8 EOL, migration শূন্য, ionCube/eval obfuscation, player API নেই, embedded গেম copyright ঝুঁকি → **base নয়**। শুধু tournament/progress schema ধারণা নিন।

**D `hoe`** — ছোট (৯১ route, ৭ controller) কিন্তু **একমাত্র আসল sportsbook**: `tbs2api.dark-a.com/API/openGame` + `changeHallConfig` + `getBalance/writeBet` callback, ৩০ টেবিল, KYC doc front/back (৫MB, admin approve), promo code, rank। একক `users.balance`, Blade, RUB hardcoded, signature verify নেই → **base নয়, কিন্তু sportsbook + KYC + promo-র সেরা রেফারেন্স**।

**E `goldenx`** — Laravel 7 + নিজস্ব mini-games (Crash, Mines, Wheel, x100, Keno, Jackpot, Coin, Dice) provably-fair hash/salt সহ, `history_balances (balance_before/after)`, ForB2B slots aggregator, chat/support/tournament। KYC নেই, RUB hardcoded → **base নয়, mini-game + ledger-snapshot রেফারেন্স**।

**F `ALMAZ`** — শুধু Vue SPA; ০ PHP/route/model/migration। Backend নেই → শুধু UI/i18n অনুপ্রেরণা।

---

## ৫. Contract (`18`) বনাম base — সৎ স্ট্যাটাস

| Contract § | চাহিদা | A-তে আছে? | করণীয় |
|---|---|---|---|
| §৪ Auth | register/login/refresh/logout/me | ✅ JWT | `/api/v1` alias + envelope |
| §৫ Wallet | multi-balance + ledger | ⚠️ multi আছে, snapshot নেই | `wallet_ledger` নতুন টেবিল |
| §৬ Deposit | manual + auto + expiry | ⚠️ Pix mock | bKash/Nagad + manual trxId + expiry job |
| §৭ Withdraw | gate + payout + refund | ✅ শক্ত gate | payout adapter; refund bug ঠিক |
| §৮ KYC | NID + selfie + review | ❌ শুধু phone/email | `kyc_submissions` + Filament screen |
| §৯–১১ Games | DB-driven launch | ✅ ১২ provider | `POST /api/games/{id}/launch` |
| §১২ Sports | live sportsbook | ❌ stub event | D-এর TBS2 পোর্ট |
| §১৩ CMS | promo/winner/VIP/referral | ⚠️ VIP/ref/banner আছে; winner নেই | `promotions`, `winner_boards` |
| §১৪ Admin | approve + KYC + audit | ⚠️ approve আছে | KYC screen + audit log |
| §১৫ Security | rate limit/audit/encrypt | ⚠️ 60/min আছে | OTP hardening, NID encrypt, `APP_DEBUG=false` |
| §১৬ i18n | বাংলা | ❌ | bn locale + copy deck |

**Endpoint gap:** ২৯টি contract endpoint-এর মধ্যে **REUSE ৪ · ADAPT ১২ · NEW ১৩**।

---

## ৬. যা পোর্ট হবে (কোড নয়, প্যাটার্ন — license যাচাই সাপেক্ষে)

| উৎস | কী | গন্তব্য |
|---|---|---|
| D `hoe` | TBS2 client: `openGame`, `changeHallConfig`, `getBalance/writeBet` | `app/Services/Sportsbook/Tbs2Client.php` |
| D `hoe` | KYC doc flow (front/back, ৫MB, approve/reject) | `kyc_submissions` + Filament |
| D `hoe` | promo code + manual deposit token | `promo_codes`, `deposits.trx_id` |
| E `goldenx` | `history_balances` snapshot প্যাটার্ন | `wallet_ledger.balance_before/after` |
| E `goldenx` | mini-game ম্যাথ (Crash/Mines/Wheel/x100/Keno) | phase 2 module |
| C `goldsvet` | tournament/progress/happy-hour schema ধারণা | `tournaments`, `vip_progress` |

**নতুন লিখতে হবে:** bKash/Nagad deposit+withdraw adapter, manual deposit + unique trxId, KYC v2 (NID+selfie+encrypt), winner board + promotions API, `/api/v1` envelope + OpenAPI, idempotency, বাংলা locale।

---

## ৭. DB যোগ (পুরোনো কলাম rename/drop **নয়**)

```sql
wallet_ledger(id,user_id,wallet_id,direction,amount,balance_before,balance_after,
              reference_type,reference_id,description,idempotency_key UNIQUE,created_at)

kyc_submissions(id,user_id,full_name,dob,nid_number_encrypted,doc_front,doc_back,selfie,
                status enum('pending','approved','rejected'),reject_reason,reviewed_by,reviewed_at,...)

promotions(id,title_bn,type,art,terms,start_at,end_at,status,sort)
winner_boards(id,title_bn,period,starts_at,ends_at,status)
winner_entries(id,board_id,rank,user_label,score,prize,avatar)
referral_earnings(id,user_id,from_user_id,level,amount,status)
audit_logs(id,actor_id,action,subject_type,subject_id,meta_json,ip,created_at)

sports_providers(id,code,name,base_url,hall_id,hall_key,status)
sports_events(id,provider_id,external_id,sport,league,home,away,starts_at,status)
sports_markets(id,event_id,name,odds,status)
sports_bets(id,user_id,event_id,market_id,stake,odds,status,payout,external_bet_id UNIQUE,settled_at)
```

কলাম যোগ: `users(username,phone,currency,status,referred_by)`, `deposits(method,channel,bonus,payable_amount,sender_number,trx_id,expires_at,approved_by,approved_at)`, `withdrawals(method,phone,note,gateway_txn_id,approved_by,approved_at)`, `wallet_changes(balance_before,balance_after,reference_type,reference_id,idempotency_key)`।

**নিয়ম:** `status` tinyint-ই রাখুন; enum-এ বদলাবেন না — নতুন `status_code` কলাম + অ্যাডাপ্টার mapping।

---

## ৮. Wallet mutation নিয়ম (সব payout/deposit/bet-এ একই)

```php
DB::transaction(function () {
    if (Ledger::where('idempotency_key',$key)->exists()) return $wallet; // replay-safe
    $wallet = Wallet::whereUserId($uid)->lockForUpdate()->firstOrFail();
    if (bccomp((string)$wallet->balance, $amount, 2) < 0) throw new InsufficientBalance();
    $before = $wallet->balance;
    $wallet->decrement('balance', $amount);
    Ledger::create([... 'balance_before'=>$before, 'balance_after'=>$wallet->balance,
                    'idempotency_key'=>$key]);
});
```
- টাকা সবসময় **string decimal**, float নয়।
- Deposit approve → ঠিক একবার credit (`deposit:{id}` key)।
- Withdraw reject → **যে wallet থেকে কাটা হয়েছে সেটাতেই** ফেরত (বর্তমান bug)।

---

## ৯. ধাপ (≈৩৪ দিন, ১ ডেভ)

| Phase | কাজ | Acceptance |
|---|---|---|
| ০ | License + base freeze (lock/dump/tag) | `migrate:fresh --seed` চলে |
| ১ | `/api/v1` + envelope + OpenAPI | §৪–৬ পাস |
| ২ | Ledger v2 + idempotency | negative balance অসম্ভব; replay-safe |
| ৩ | Deposit (manual + adapter + expiry) | approve একবারই credit |
| ৪ | Withdraw gate + payout + refund | KYC/phone ছাড়া block |
| ৫ | KYC upload + Filament review | approve → withdraw খোলে |
| ৬ | promotions/winners/VIP/referral API | frontend `/promotion`,`/vip`,`/referral` চলে |
| ৭ | Sportsbook TBS2 launch + callback | bet/win ব্যালান্স মেলে |
| ৮ | বাংলা locale + seed | copy deck মিলে |
| ৯ | Hardening (rate limit, encrypt, load) | acceptance checklist পাস |

---

## ১০. সবচেয়ে বড় ঝুঁকি

| ঝুঁকি | প্রভাব | প্রশমন |
|---|---|---|
| **License unverified (সব ৬টি)** | আইনি | ক্রয়-রশিদ/কী যাচাই; না থাকলে Laravel 11 greenfield + শুধু schema/flow |
| Pix/OTP mock প্রোডাকশনে | আর্থিক/নিরাপত্তা | mock code মুছুন; `APP_ENV=production` |
| Idempotency নেই | double credit | unique key + `lockForUpdate` |
| TBS2 ডোমেইন বন্ধ | sports feature | provider interface + বিকল্প aggregator |
| Embedded/clone গেম | copyright | কোনো clone রাখবেন না; licensed aggregator |
| বাংলা locale নেই | UX | `lang/bn` + copy deck |

---

## ১১. Gemini-কে দেওয়ার নির্দেশ (এই ফাইল পড়ার পর)

```text
Read 18_BACKEND_INTEGRATION_CONTRACT.md, 19_BACKEND_COMPARISON_TEMPLATE.md,
and this file (21_BACKEND_ANALYSIS.md).

The base has ALREADY been selected with evidence: viperpro (local modified).
Do not re-litigate the choice and do not invent features.

Your job now:
1) Confirm the endpoint gap table in §৫ against 18's endpoint map.
2) Produce the DB migration order for §৭ (new tables first, then columns).
3) Implement ONE slice: GET /api/auth/me, GET /api/wallet,
   GET /api/deposit/methods, POST /api/deposit, POST /api/withdraw —
   with the envelope from 18, decimal strings, DB::transaction + lockForUpdate,
   Idempotency-Key, and feature tests.
4) Mark anything you cannot verify as ABSENT/UNKNOWN. Never hardcode an
   aggregator domain or a payment secret.

Stop after the slice. No unrelated refactors.
```

---

## ১২. প্রমাণ (কোথায় কী পাবেন)

| দাবি | ফাইল |
|---|---|
| A: ৭৭ route / ৬৮ migration / ৪২ model | `backend_analysis/viperpro-recommended.{json,md}` |
| A-এর auth/wallet/withdraw/providers | `01_viperpro_recommended.md` §৪–§৭ |
| B-এর diff | `05_viperpro_source.md` §৩ |
| C: ৭৩ `w_` টেবিল / ১৩৯২ গেম | `02_goldsvet_11_5.md`, `addons/database.sql` |
| D: TBS2 sportsbook | `03_hoe.md` §৫, `PageController@sport` |
| E: mini-games / ৪২ টেবিল | `04_goldenx.md`, `goldenx_baza.sql` |
| F: backend অনুপস্থিত | `06_almaz_frontend.md` |
| পূর্ণ তুলনা / গ্যাপ | `backend_analysis/COMPARISON.md`, `GAP_PLAN.md` |
