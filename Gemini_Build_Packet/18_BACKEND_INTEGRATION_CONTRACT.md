# 18 — Backend Integration Contract (Laravel)

> **STATUS: PROVISIONAL — আপনার ৩–৪টি Laravel স্ক্রিপ্ট দেখার আগে লেখা।**
> এখানে "আমাদের ফ্রন্টএন্ড কী চায়" সেটা চুক্তি (contract) হিসেবে লেখা আছে। কোনটা আপনার স্ক্রিপ্টে আছে, কোনটা নেই — সেটা পরে ম্যাপ করব।
>
> এই ফাইলটি **কোনো নির্দিষ্ট স্ক্রিপ্টের সত্যতা দাবি করে না**। প্রতিটি ব্লকে `VERIFY` চিহ্ন আছে; আপনার কোড দেখে নিশ্চিত করতে হবে।

---

## ১. উদ্দেশ্য

DarazPlay ক্লোনের ফ্রন্টএন্ড (React + Vite) যেন **একটি Laravel ব্যাকএন্ডের সাথে** কথা বলতে পারে, এবং পরে আপনার ৩–৪টি স্ক্রিপ্টের মধ্যে **সবচেয়ে উপযুক্তটি** বেছে নিয়ে বাকিগুলোর ভালো অংশ পোর্ট করা যায়।

এই ডকুমেন্ট = **frontend → backend চাহিদার তালিকা**।
`19_BACKEND_COMPARISON_TEMPLATE.md` = **আপনার স্ক্রিপ্টগুলোর তুলনা করার ফর্ম**।
`20_BACKEND_GEMINI_PROMPT.md` = **Gemini-কে দেওয়ার প্রম্পট**।

---

## ২. Non-negotiables (যা যেভাবেই হোক লাগবে)

| # | নিয়ম | কারণ |
|---|---|---|
| B1 | একই ডোমেইনে API (`/api/*`) অথবা CORS-সহ সাবডোমেইন | কুকি/সেশন, CSRF, cookie `SameSite` |
| B2 | সব টাকা **integer minor unit**-এ নয়, **decimal(18,2)**-এ; response-এ string | floating point error এড়াতে |
| B3 | প্রতিটি wallet mutation **ledger entry** তৈরি করবে | ব্যালেন্স audit + withdraw calculation |
| B4 | deposit/withdraw **idempotency key** | ডাবল ক্লিক/রিট্রাইতে ডাবল টাকা নয় |
| B5 | game launch URL **per-request token**, কখনো DB-তে স্ট্যাটিক ডোমেইন নয় | টোকেন একবারই কাজ করে |
| B6 | সব state transition **server-side**; client শুধু দেখায় | টাকা/স্টেটাস জাল করা যাবে না |
| B7 | প্রতিটি API-তে consistent error envelope | frontend একভাবে হ্যান্ডেল করবে |
| B8 | Bengali copy **DB/settings** থেকে আসবে, hardcode নয় | ৫ ব্র্যান্ড + অনুবাদ |
| B9 | admin panel-এ deposit/withdraw/KYC approve/reject | ম্যানুয়াল অপারেশন লাগবে |
| B10 | rate limit + audit log | নিরাপত্তা ও বিরোধ নিষ্পত্তি |

---

## ৩. Runtime অনুমান (VERIFY)

| জিনিস | প্রস্তাবিত |
|---|---|
| Framework | Laravel 10/11 (আপনার স্ক্রিপ্টে যা আছে) |
| PHP | 8.2+ |
| DB | MySQL 8 / MariaDB 10.6+ |
| Cache/Queue | Redis + queue worker |
| Auth | Laravel Sanctum (SPA cookie) **অথবা** Passport/JWT — স্ক্রিপ্ট অনুযায়ী |
| Storage | S3-compatible বা local `storage/app/public` |
| Realtime | polling (প্রথম版本); পরে Pusher/Reverb |
| Timezone | `Asia/Dhaka`, DB UTC |
| Currency | BDT only (আপাতত) |

---

## ৪. Auth contract

### 4.1 SPA session (preferred)
- `GET /sanctum/csrf-cookie`
- `POST /api/auth/login` `{ username, password, remember? }`
- `POST /api/auth/register` `{ username, password, password_confirmation, phone?, currency, referral? }`
- `POST /api/auth/logout`
- `GET /api/auth/me` → user + wallets + kyc status + vip level

### 4.2 Response
```json
{
  "user": { "id": 1, "username": "arabir", "phone": "+8801...", "currency": "BDT", "status": "active" },
  "wallets": [
    { "id": 1, "type": "main", "balance": "0.00", "currency": "BDT" },
    { "id": 2, "type": "bonus", "balance": "0.00", "currency": "BDT" }
  ],
  "kyc": { "status": "approved" },
  "vip": { "level": "bronze", "points": 0 }
}
```

### 4.3 নিয়ম
- পাসওয়ার্ড mínimo ৮, হ্যাশ bcrypt/argon2।
- লগইন rate limit: 5/মিনিট/IP + 10/ঘণ্টা/ইউজার।
- সেশন ফিক্সেশন প্রতিরোধ: লগইনের পরে `session()->regenerate()`।
- "remember me" থাকলে আলাদা token।
- ইউজারনেম case-insensitive unique।
- logout → session invalidate + CSRF regenerate।

> **VERIFY:** আপনার স্ক্রিপ্টে Sanctum নাকি JWT? কোনো 2FA/OTP আছে?

---

## ৫. API envelope

### সফল
```json
{ "ok": true, "data": { }, "meta": { "page": 1, "perPage": 20, "total": 100 } }
```

### ত্রুটি
```json
{
  "ok": false,
  "error": {
    "code": "INSUFFICIENT_BALANCE",
    "message": "প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়",
    "field": "amount",
    "details": {}
  }
}
```

HTTP status: 200/201/204 সফল; 401 auth; 403 permission; 404 not found; 409 state conflict; 422 validation; 429 rate limit; 500 server.

### পেজিনেশন
`?page=1&per_page=20&sort=-created_at` — max `per_page=100`.

### Idempotency
`Idempotency-Key: <uuid>` header — deposit/withdraw/game-launch-এ বাধ্যতামূলক। একই key-তে একই response ফেরত, নতুন অপারেশন নয়।

---

## ৬. Endpoint map (প্রস্তাবিত)

| Method | Path | কাজ | Auth |
|---|---|---|---|
| GET | `/api/settings` | brand, currency, min/max, footer, socials | public |
| GET | `/api/categories` | ৯ ক্যাটাগরি | public |
| GET | `/api/providers` | প্রোভাইডার তালিকা | public |
| GET | `/api/games` | filter: category, vendor, q, page | public |
| GET | `/api/games/{id}` | গেম detail | public |
| POST | `/api/games/{id}/launch` | এককালীন launch URL | user |
| GET | `/api/home` | hero, sections, promos | public |
| GET | `/api/promotions` | প্রমোশন কার্ড | public |
| GET | `/api/winners` | winner board + period | public |
| GET | `/api/vip` | level table, benefits | public |
| GET | `/api/referral` | program config (public অংশ) | public |
| GET | `/api/referral/me` | আমার link, tree, earning | user |
| POST | `/api/auth/login` | লগইন | guest |
| POST | `/api/auth/register` | রেজিস্টার | guest |
| POST | `/api/auth/logout` | লগআউট | user |
| GET | `/api/auth/me` | profile + wallets | user |
| GET | `/api/wallet` | balances | user |
| GET | `/api/wallet/transactions` | ledger | user |
| GET | `/api/deposit/methods` | method + channel + bonus | user |
| POST | `/api/deposit` | deposit তৈরি | user |
| GET | `/api/deposit/{id}` | status + countdown | user |
| POST | `/api/deposit/{id}/proof` | trxId / sender number | user |
| GET | `/api/withdraw/methods` | method + limits | user |
| POST | `/api/withdraw` | withdraw অনুরোধ | user |
| GET | `/api/withdraw/{id}` | status | user |
| GET | `/api/kyc` | status + fields | user |
| POST | `/api/kyc` | документ আপলোড | user |
| GET | `/api/notifications` | in-app | user |
| POST | `/api/support/chat` | chat (পরে) | user |

> **VERIFY:** আপনার স্ক্রিপ্টে route গুলো ভিন্ন হতে পারে; নাম নয়, **ক্ষমতা** মেলাব।

---

## ৭. ডেটা মডেল (প্রস্তাবিত টেবিল)

```
users               id, username, phone, email, password, currency, status, vip_level_id, referred_by, timestamps
wallets             id, user_id, type(main|bonus), balance, currency, timestamps
wallet_ledger       id, wallet_id, direction(credit|debit), amount, balance_after,
                    reference_type, reference_id, description, created_at
deposits            id, user_id, method, channel, amount, bonus, payable_amount,
                    sender_number, trx_id, status, expires_at, approved_by, approved_at
withdrawals         id, user_id, method, amount, phone, status, approved_by, approved_at, note
kyc_verifications   id, user_id, full_name, dob, nid, doc_front, doc_back, selfie, status, reviewed_by
games               id, slug, name, provider_id, category, thumb, status, sort
providers           id, slug, name, logo, status, sort
categories          id, slug, name_bn, name_en, icon, sort
promotions          id, title_bn, type, art, terms, start_at, end_at, status, sort
banners             id, placement, art, link, start_at, end_at, status, sort
winner_boards       id, title_bn, period, starts_at, ends_at, status
winner_entries      id, board_id, rank, user_label, score, prize, avatar
vip_levels          id, slug, name_bn, min_deposit, points, benefits_json
referral_programs   id, name_bn, commission_json, terms, status
referral_earnings   id, user_id, from_user_id, level, amount, status
settings            key, value_json
translations        key, locale, value
audit_logs          id, actor_id, action, subject_type, subject_id, meta, ip, created_at
```

> **VERIFY:** আপনার স্ক্রিপ্টে wallet কি single balance নাকি main+bonus? Ledger আছে কি? Deposit method গুলো DB-তে না config-এ?

---

## ৮. টাকা ও লেজার নিয়ম

1. সব amount **string decimal** হিসেবে API-তে; client কখনো float arithmetic করবে না।
2. Deposit:
   `payable = amount - bonus` (bonus নগদে যোগ হয় না, bonus wallet-এ যায়) — **VERIFY** আপনার নিয়ম।
3. Withdraw শুধু **main wallet** থেকে; bonus আলাদা।
4. Turnover requirement থাকলে `wagering_required`, `wagered` ফিল্ড।
5. প্রতিটি debit-এর আগে row lock:
   ```php
   DB::transaction(function () {
       $wallet = Wallet::where('user_id', $userId)->lockForUpdate()->first();
       if (bccomp($wallet->balance, $amount, 2) < 0) throw new InsufficientBalance();
       // ledger + balance update
   });
   ```
6. Negative balance কখনো নয়; DB check constraint।
7. কর/ফি থাকলে আলাদা লাইনে দেখাবে।

---

## ৯. Deposit state machine

```
created → pending → (proof_submitted) → reviewing → approved
                                      ↘ rejected
created/pending → expired
```

| State | কে বদলায় | Frontend |
|---|---|---|
| created | server | method/amount page |
| pending | server | countdown + trxId form |
| reviewing | admin | "যাচাই হচ্ছে" |
| approved | admin | balance update + success |
| rejected | admin | কারণ + retry |
| expired | job | "সময় শেষ" |

প্রয়োজন:
- `expires_at` (স्क্রিনশটে ২০:০০ মিনিট countdown)
- একই ইউজারের একসাথে সর্বোচ্চ ২টি pending deposit (funds.json note)
- proof জমা দেওয়ার পরে edit বন্ধ
- admin approve করলে **একবারই** ledger credit (idempotent)

> **VERIFY:** আপনার স্ক্রিপ্টে auto/manual approval? Webhook আছে?

---

## ১০. Withdraw state machine

```
idle → method_selected → amount_selected → phone_selected
     → submitting → pending → approved → paid
                          ↘ rejected
```

- min ৳৩০০, max ৳২৫,০০০ (live verified)
- KYC approved না হলে block
- phone verified না হলে block; max ৫টি
- pending withdraw থাকলে নতুন request আটকাতে পারে (**VERIFY**)
- admin approve → payout → `paid`; reject → balance ফেরত + ledger
- প্রতিটি transition-এ notification

> **VERIFY:** আপনার স্ক্রিপ্টে payout manual না API? bKash/Nagad disbursement আছে?

---

## ১১. Game launch contract

```
POST /api/games/{id}/launch
Headers: Idempotency-Key
Response: { "url": "https://...", "expires_at": "...", "mode": "real|demo" }
```

- URL **প্রতি রিকোয়েস্টে নতুন**; DB-তে সেভ নয়।
- ব্যাকএন্ড provider API কল করে token নেবে; frontend শুধু URL খুলবে।
- ইউজারের balance/currency/provider mapping server-side।
- provider down হলে `503 GAME_UNAVAILABLE`।
- **এখন deferred:** frontend `getLaunchUrl()` null ফেরত দেয়; এই endpoint পরে।

> **VERIFY:** আপনার স্ক্রিপ্টে কোন aggregator? PG Soft, JILI, FC? callback/postback আছে?

---

## ১২. KYC

- Fields: full name, DOB, phone, email, NID, front, back, selfie.
- Max 5MB, jpeg/png.
- Status: `not_submitted | pending | approved | rejected`.
- Rejected-এ কারণ + re-upload।
- Admin review screen।
- NID number mask/encrypt at rest (**VERIFY** legal requirement)।

---

## ১৩. CMS / marketing

| Module | API | Frontend page |
|---|---|---|
| Promotions | `GET /api/promotions?category=` | `/promotion` |
| Winner board | `GET /api/winners?period=daily` | modal |
| VIP | `GET /api/vip` | `/vip` |
| Referral | `GET /api/referral`, `/api/referral/me` | `/referral` |
| Footer/settings | `GET /api/settings` | all pages |
| Banners | `GET /api/home` | home hero |

**নিয়ম:** সব বাংলা টেক্সট `settings`/`translations`/DB থেকে; frontend JSON fallback হিসেবে থাকবে।

---

## ১৪. নিরাপত্তা ও কমপ্লায়েন্স

- CSRF সব state-changing request-এ।
- SQL injection: Eloquent/query builder; raw SQL নয়।
- XSS: Blade escape + API JSON; frontend `dangerouslySetInnerHTML` নয়।
- File upload: MIME + extension + size + virus scan (পরে)।
- Admin: 2FA, IP allowlist (optional), role/permission।
- Audit: কে, কখন, কী বদলাল।
- PII: NID/phone encrypt at rest; log-এ mask।
- Backups: DB daily + retention।
- Rate limit: login, deposit, withdraw, launch.
- Idempotency: deposit/withdraw/launch.
- Webhook signature verification (যদি থাকে)।

---

## ১৫. Frontend ↔ backend ম্যাপিং

| Frontend JSON | Backend source |
|---|---|
| `categories.json` | `categories` table |
| `providers.json` | `providers` table |
| `games.json` | `games` table |
| `home_sections.json` | `banners` + `settings` |
| `funds.json` | `settings` + `deposit_methods` |
| `footer.json` | `settings` + `translations` |
| `launch_urls.json` | **deferred** — `/api/games/{id}/launch` |
| `promotion.json` | `promotions` |
| `winners.json` | `winner_boards` + `winner_entries` |
| `vip.json` | `vip_levels` |
| `referral.json` | `referral_programs` |

**নিয়ম:** প্রথমে JSON fallback দিয়ে UI বানান; পরে API বসালে একই shape রাখুন। `src/api/*.ts`-এ একটাই adapter, component-এ fetch নয়।

---

## ১৬. আপনার ৩–৪টি স্ক্রিপ্টে যা যা খুঁজতে হবে

1. Laravel version + PHP version + composer packages
2. Auth: Sanctum/Passport/JWT/custom; 2FA?
3. User + wallet schema; ledger আছে?
4. Deposit: method/channel config, manual vs auto, webhook, expiry
5. Withdraw: limits, KYC gate, payout API, admin flow
6. Game aggregator: কোন provider, launch endpoint, callback, demo mode
7. Admin panel: কে কী approve করে, role/permission
8. CMS: banner/promotion/winner/VIP/referral module আছে?
9. Queue/cron: expire deposits, reconcile, payout
10. Security: CSRF, rate limit, audit log, encryption
11. Tests: কোনো feature/unit test আছে?
12. License/third-party: composer package license, provider contract

## ১৭. Acceptance checklist (backend)

- [ ] login/register/logout/me কাজ করে, session fixated নয়
- [ ] wallet balance ledger থেকে derive করা যায়
- [ ] deposit approve → ঠিক একবার credit
- [ ] withdraw approve → ঠিক একবার debit; reject → ফেরত
- [ ] KYC ছাড়া withdraw block
- [ ] game launch URL একবারই ব্যবহারযোগ্য
- [ ] admin approve/reject audit log-এ
- [ ] ১০০ concurrent request-এ negative balance নেই
- [ ] সব error envelope একই shape
- [ ] বাংলা copy DB থেকে বদলানো যায়

---

## ১৮. এখনই যা **hold** করা হচ্ছে

- আপনার স্ক্রিপ্টের কোড পড়া/মেলানো
- কোন স্ক্রিপ্ট base হবে তার সিদ্ধান্ত
- DB migration merge
- payment/game provider credential
- admin panel merge

> এগুলো `19` + `20` অনুযায়ী হবে, যখন আপনি ৩–৪টি স্ক্রিপ্টের কোড/ডক দেবেন।
