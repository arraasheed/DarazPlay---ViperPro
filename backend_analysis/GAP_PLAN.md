# GAP_PLAN — `18` contract vs `viperpro` base: কী আছে, কী বদলাবে, কী নতুন

> **Base:** `D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro`
> **নিয়ম:** পুরোনো কলাম **rename নয়**; শুধু নতুন টেবিল/কলাম যোগ। Frontend-এর shape `18`-এর মতো করে `app/Services/Frontend/*` অ্যাডাপ্টার।
> **স্ট্যাটাস:** REUSE = হুবহু/প্রায় হুবহু · ADAPT = shape বদল · NEW = নেই।

---

## ১. Endpoint gap map

| # | Contract endpoint | Base-এ আছে | স্ট্যাটাস | করণীয় |
|---|---|---|---|---|
| ১ | `GET /api/settings` | `GET /api/settings/data` + `banners` + `bonus` + `currency` | ADAPT | এক response-এ merge; footer/social/min-max map |
| ২ | `GET /api/categories` | `GET /api/categories` | REUSE | `name_bn` যোগ |
| ৩ | `GET /api/providers` | `GET /api/casinos/games` (providers+g Games) | ADAPT | আলাদা providers endpoint + logo/sort |
| ৪ | `GET /api/games` | `GET /api/games/all`, `/api/casinos/games`, `/api/search/games` | ADAPT | এক filterable endpoint (category/vendor/q/page) |
| ৫ | `GET /api/games/{id}` | `GET /api/games/single/{id}` | REUSE | thumb/name_bn map |
| ৬ | `POST /api/games/{id}/launch` | trait-এ launch logic আছে, route নেই | **NEW** | `GameLaunchService` + provider dispatch + `Idempotency-Key` |
| ৭ | `GET /api/home` | `GET /api/settings/banners`, `/api/featured/games` | ADAPT | hero/sections/promos এক payload |
| ৮ | `GET /api/promotions` | নেই | **NEW** | `promotions` টেবিল + CRUD |
| ৯ | `GET /api/winners` | `/api/spin/winners` (শুধু spin) | **NEW** | `winner_boards/entries` |
| ১০ | `GET /api/vip` | `GET /api/profile/vip` (auth) | ADAPT | public করা + level/benefit |
| ১১ | `GET /api/referral` | `GET /api/profile/affiliates` | ADAPT | public config + auth `me` আলাদা |
| ১২ | `GET /api/referral/me` | `affiliates`, `sub_affiliates`, `affiliate_histories` | ADAPT | tree + earnings এক payload |
| ১৩ | `POST /api/auth/login` | `POST /api/login` | ADAPT | route alias + response envelope |
| ১৪ | `POST /api/auth/register` | `POST /api/register` | ADAPT | username/phone/referral map |
| ১৫ | `POST /api/auth/logout` | `POST /api/logout` | REUSE | — |
| ১৬ | `GET /api/auth/me` | `POST /api/me` | ADAPT | GET + wallets + kyc_status + vip |
| ১৭ | `GET /api/wallet` | `GET /api/profile/wallet` | REUSE | string decimal |
| ১৮ | `GET /api/wallet/transactions` | `wallet_changes`, `deposits`, `withdrawals`, `orders` | **NEW** | unified ledger endpoint |
| ১৯ | `GET /api/deposit/methods` | `settings`, `gateways` | **NEW** | method/channel/bonus/limit |
| ২০ | `POST /api/deposit` | `POST /api/wallet/deposit/payment` (Pix mock) | ADAPT | manual + adapter; `expires_at` |
| ২১ | `GET /api/deposit/{id}` | `DepositController@index` (list) | **NEW** | single + countdown |
| ২২ | `POST /api/deposit/{id}/proof` | নেই | **NEW** | trxId/sender + lock |
| ২৩ | `GET /api/withdraw/methods` | `settings` | **NEW** | method + limits |
| ২৪ | `POST /api/withdraw` | `POST /api/wallet/withdraw/request` | ADAPT | body/response map + KYC gate |
| ২৫ | `GET /api/withdraw/{id}` | `WithdrawController@index` (list) | **NEW** | single + status timeline |
| ২৬ | `GET /api/kyc` | OTP/bind routes আছে | **NEW** | status + required fields |
| ২৭ | `POST /api/kyc` | নেই | **NEW** | doc upload + queue |
| ২৮ | `GET /api/notifications` | Laravel `notifications` টেবিল | **NEW** | endpoint + read flag |
| ২৯ | `POST /api/support/chat` | নেই | **NEW** | পরে (phase 9) |

**সার:** REUSE ৪টি, ADAPT ১২টি, NEW ১৩টি। অর্থাৎ base দিলেও **~৪৫% নতুন API** লিখতে হবে — কিন্তু ভিত্তি (auth/wallet/games/admin/DB) তৈরি।

---

## ২. Database gap

### ২.১ নতুন টেবিল (কোনোটিই পুরোনো rename নয়)

```sql
-- লেজার/অডিট
wallet_ledger (
  id, user_id, wallet_id, direction enum('credit','debit'),
  amount decimal(18,2), balance_before decimal(18,2), balance_after decimal(18,2),
  reference_type varchar(40), reference_id varchar(80), description varchar(255),
  idempotency_key varchar(80) unique, created_at
)

-- KYC v2
kyc_submissions (
  id, user_id, full_name, dob, nid_number_encrypted, doc_front, doc_back, selfie,
  status enum('pending','approved','rejected'), reject_reason,
  reviewed_by, reviewed_at, created_at, updated_at
)

-- CMS
promotions (id, title_bn, type, art, terms, start_at, end_at, status, sort)
winner_boards (id, title_bn, period, starts_at, ends_at, status)
winner_entries (id, board_id, rank, user_label, score, prize, avatar)
vip_benefits (id, vip_id, benefit_bn)         -- vips টেবিল আছে
referral_programs (id, name_bn, commission_json, terms, status)
referral_earnings (id, user_id, from_user_id, level, amount, status)

-- i18n/ops
translations (id, key, locale, value, unique(key,locale))
audit_logs (id, actor_id, action, subject_type, subject_id, meta_json, ip, created_at)

-- sportsbook (TBS2 পোর্ট)
sports_providers (id, code, name, base_url, hall_id, hall_key, status)
sports_events (id, provider_id, external_id, sport, league, home, away, starts_at, status)
sports_markets (id, event_id, name, odds decimal(8,3), status)
sports_bets (id, user_id, event_id, market_id, stake, odds, status, payout,
             external_bet_id unique, settled_at)
```

### ২.২ পুরোনো টেবিলে কলাম যোগ (migration দিয়ে)

| টেবিল | নতুন কলাম | কারণ |
|---|---|---|
| `users` | `username` (unique, nullable), `phone` (unique, nullable), `currency`, `status`, `referred_by` | contract §৪ |
| `wallets` | `type` (main/bonus; বর্তমান multi-column রেখে) | contract §৫ |
| `deposits` | `method`, `channel`, `bonus`, `payable_amount`, `sender_number`, `trx_id` (unique per method), `expires_at`, `approved_by`, `approved_at` | state machine |
| `withdrawals` | `method`, `phone`, `note`, `gateway_txn_id`, `approved_by`, `approved_at` | payout |
| `transactions` | `gateway_txn_id` unique index | idempotency |
| `wallet_changes` | `balance_before`, `balance_after`, `reference_type`, `reference_id`, `idempotency_key` | audit |

> **মাইগ্রেশন নীতি:** `status` tinyint-ই রাখুন; enum-এ বদলাবেন না (পুরোনো admin/কোড ভাঙবে)। নতুন `status_code` কলাম যোগ করে অ্যাডাপ্টার mapping করুন।

### ২.৩ Index/constraint
- `wallet_ledger (user_id, created_at)`, `(reference_type, reference_id)`
- `deposits (user_id, status)`, `(method, trx_id)` unique (nullable-safe)
- `withdrawals (user_id, status)`
- `sports_bets (user_id, status)`, `external_bet_id` unique
- `wallets.balance` check `>= 0` (MySQL 8 check constraint)

---

## ৩. Wallet/Ledger অ্যাডাপ্টার (কোড স্কেচ)

`app/Services/Frontend/WalletService.php`:
```php
public function debit(int $userId, string $amount, string $refType, string $refId, string $key): Wallet
{
    return DB::transaction(function () use ($userId,$amount,$refType,$refId,$key) {
        if (WalletLedger::where('idempotency_key',$key)->exists()) {
            return Wallet::whereUserId($userId)->firstOrFail();
        }
        $wallet = Wallet::whereUserId($userId)->lockForUpdate()->firstOrFail();
        if (bccomp((string)$wallet->balance, $amount, 2) < 0) {
            throw new InsufficientBalanceException();
        }
        $before = $wallet->balance;
        $wallet->decrement('balance', $amount);
        WalletLedger::create([
            'user_id'=>$userId,'wallet_id'=>$wallet->id,'direction'=>'debit',
            'amount'=>$amount,'balance_before'=>$before,'balance_after'=>$wallet->balance,
            'reference_type'=>$refType,'reference_id'=>$refId,'idempotency_key'=>$key,
        ]);
        return $wallet->refresh();
    });
}
```
> একই প্যাটার্ন `credit()`, `lockForUpdate`, `bccomp`, unique key — deposit/withdraw/bet/settlement সবখানে।

---

## ৪. Deposit state machine → বাস্তবায়ন

```
created → pending → reviewing → approved
                             ↘ rejected
created/pending → expired (job)
```

| Transition | Trigger | বাস্তবায়ন |
|---|---|---|
| `created` | `POST /api/deposit` | `deposits` row + `expires_at = now()+20m`; max ২ pending check |
| `pending` | method/channel select | `method, channel, payable_amount, bonus` সেভ |
| `proof_submitted` | `POST /api/deposit/{id}/proof` | `trx_id`, `sender_number`; পরে edit বন্ধ |
| `reviewing` | admin খোলা | Filament `DepositResource` |
| `approved` | admin approve | `WalletService::credit()` একবার (idempotency = `deposit:{id}`) |
| `rejected` | admin reject | `reject_reason`, notification |
| `expired` | scheduler | `deposits:expire` command প্রতি মিনিট |

**গেটওয়ে অ্যাডাপ্টার:**
```php
interface DepositGateway {
    public function create(Deposit $d): PaymentIntent;   // qr/url/reference
    public function verify(string $gatewayTxnId): bool;   // callback/poll
}
```
প্রথম implementation: **Manual** (bKash/Nagad personal + trxId) → পরে bKash Merchant API/Nagad।

---

## ৫. Withdraw state machine → বাস্তবায়ন

- Base-এর `requestWithdrawal` gate **রেখে দিন** (name/email/phone/KYC/limit/balance)।
- যোগ করুন: `kyc_submissions.status = approved` চেক, `withdrawals.method/phone/note`।
- payout:
  - Phase 1: admin manual + `note` + `gateway_txn_id`।
  - Phase 2: bKash/Nagad disbursement adapter + webhook reconcile।
- reject → `WalletService::credit('withdrawal_refund', id)`; **যে wallet থেকে কাটা হয়েছে সেটাতেই ফেরত** (বর্তমান bug ঠিক করুন)।
- pending থাকলে নতুন request block (config flag)।

---

## ৬. KYC v2

| ধাপ | কাজ |
|---|---|
| ১ | `GET /api/kyc` → `not_submitted|pending|approved|rejected` + fields |
| ২ | `POST /api/kyc` multipart: `full_name, dob, nid_number, doc_front, doc_back, selfie` |
| ৩ | Validation: jpeg/png, ≤5MB, NID 10/13/17 digit |
| ৪ | Storage: private disk; `nid_number` encrypt (`Crypt::encryptString`) |
| ৫ | Filament `KycResource`: preview, approve/reject + reason |
| ৬ | Reject → notification + re-upload allowed |
| ৭ | Withdraw gate: approved KYC বাধ্যতামূলক |

> `hoe`-এর flow (front/back, 5MB, admin approve) রেফারেন্স; selfie + reason + encryption নতুন।

---

## ৭. Sportsbook (TBS2) পোর্ট

```
app/Services/Sportsbook/
├── SportsbookProvider.php        (interface)
├── Tbs2Client.php                (openGame, changeHallConfig)
├── Dto/{LaunchResult,BetResult,BalanceResult}.php
└── SportsbookService.php         (launch + callback + settle)
```

- Config: `services.tbs2.base_url`, `hall_id`, `hall_key` (env; কোডে hardcode নয়)।
- `POST /api/games/{id}/launch` → provider `sport` হলে Tbs2Client।
- Callback `POST /api/sportsbook/tbs2/callback`:
  - `cmd=getBalance` → `{status,login,balance,currency}`
  - `cmd=writeBet` → `sports_bets` + ledger + idempotent `external_bet_id`
- `GET /api/sports/events` (নতুন) → `sports_events` cache (TBS2 list sync command)।
- **TBS2 ডোমেইন বন্ধ হলে** interface-এর অন্য implementation বসানোর সুযোগ রাখুন।

---

## ৮. API গুণমান (সব endpoint-এ)

```json
{
  "ok": true,
  "data": { },
  "meta": { "page": 1, "perPage": 20, "total": 0 }
}
```
- Error: `{ok:false, error:{code:"INSUFFICIENT_BALANCE", message:"...", field:"amount", details:{}}}` (contract §৫)।
- `X-Request-Id` হেডারে trace id (body-তে নয়)।
- `/api/v1/*` prefix (পুরোনো `/api/*` alias রাখুন)।
- `Idempotency-Key` header deposit/withdraw/launch-এ বাধ্যতামূলক।
- Rate limit: login 5/min/IP, OTP 3/10min/phone, API 60/min/user।
- OpenAPI 3.1: `docs/openapi.yaml`।

---

## ৯. ধাপে ধাপে বাস্তবায়ন (৩৪ দিন)

| Phase | কাজ | Deliverable | Acceptance |
|---|---|---|---|
| ০ | License + base freeze | tag, dump, `.env.example` | `php artisan migrate:fresh --seed` চলে |
| ১ | API adapter | `/api/v1` + envelope + OpenAPI | contract §৪–৬ পাস |
| ২ | Ledger v2 | `wallet_ledger` + service | negative balance অসম্ভব; replay safe |
| ৩ | Deposit | manual + adapter + expiry job | ২ pending limit; approve একবারই credit |
| ৪ | Withdraw | gate + payout + refund | KYC/phone ছাড়া block; reject refund সঠিক wallet-এ |
| ৫ | KYC | upload + Filament review | approve → withdraw খোলে |
| ৬ | CMS | promotions/winners/VIP/referral API | frontend `/promotion`,`/vip`,`/referral` চলে |
| ৭ | Sportsbook | TBS2 launch + callback | bet/win ব্যালান্স মেলে |
| ৮ | বাংলা + seed | bn locale + categories/games | copy deck মিলে |
| ৯ | Hardening | rate limit, audit, encryption, load | acceptance checklist পাস |

---

## ১০. Acceptance checklist (backend)

- [ ] `POST /api/auth/login` → JWT; ভুল পাসওয়ার্ডে 401; 5/min rate limit।
- [ ] `GET /api/wallet` → সব balance string decimal; `total_balance` সঠিক।
- [ ] ডিপোজিট approve → ঠিক একবার credit; দ্বিতীয় approve → 409/ idempotent no-op।
- [ ] ডিপোজিট expire → job; ২০ মিনিট পর status `expired`।
- [ ] withdraw: KYC pending → 403; phone unverified → 403; balance কম → 422।
- [ ] withdraw reject → কাটা wallet-এ ফেরত; ledger-এ debit+credit দুই entry।
- [ ] game launch → প্রতি call-এ নতুন URL; provider down → 503 `GAME_UNAVAILABLE`।
- [ ] sportsbook bet callback replay → একই `external_bet_id` দুইবার credit নয়।
- [ ] `php artisan migrate:fresh --seed` → demo user + ৯ ক্যাটাগরি + provider।
- [ ] `APP_DEBUG=false`; `.env` secret git-এ নেই; OTP local-code leak বন্ধ।

---

## ১১. যা **করবেন না**

- পুরোনো কলাম rename/drop করবেন না (Filament/পুরোনো API ভাঙবে)।
- `wallet_changes`-এর বদলে নতুন ledger-এ histórico না লিখে পুরোনো ডেটা মুছবেন না — backfill করুন।
- Pix mock / OTP mock প্রোডাকশনে রাখবেন না।
- private/Pragmatic-ক্লোন গেম বা ১৩৯২ embedded গেম base-এ ঢোকাবেন না।
- provider domain কোডে hardcode করবেন না — `config/services.php` + `.env`।
