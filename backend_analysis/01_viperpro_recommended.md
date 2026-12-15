# ০১ — ViperPro (লোকাল মডিফাইড) — সম্পূর্ণ আর্কিটেকচার রিপোর্ট

> **স্ট্যাটাস:** প্রস্তাবিত base candidate (hard gate পাস করে)।
> **রুট:** `D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro`
> **অটো-ইনভেন্টরি:** `viperpro-recommended.json` / `viperpro-recommended.md`
> **পদ্ধতি:** শুধু পড়া হয়েছে (read-only static inspection + manual code reading)। কোনো DB mutation বা `artisan` কমান্ড চালানো হয়নি।

---

## ১. এক নজরে

| বিষয় | মান | প্রমাণ |
|---|---|---|
| Framework | Laravel `^10.10` | `composer.json` |
| PHP | `^8.1` (ext-curl/intl/libxml/simplexml/zip) | `composer.json` |
| Admin | Filament `^3.1` + `filament/widgets` | `composer.json`, `app/Filament/Admin/*` |
| Auth | `tymon/jwt-auth ^2.0` + Sanctum `^3.2` | `app/Http/Middleware/JwtMiddleWare.php`, `config/jwt.php` |
| Permission | `spatie/laravel-permission ^6.1` | `composer.json`, `create_permission_tables` |
| Module | `nwidart/laravel-modules ^10.0` | `composer.json`, `modules_statuses.json` |
| Payment SDK | `stripe/stripe-php ^13.6` | `composer.json` (তবে লোকাল রাউটে Stripe সরানো হয়েছে) |
| ফাইল স্ক্যান | 561 (PHP 444) | ইনভেন্টরি |
| Routes | 77 | ইনভেন্টরি |
| Controllers | 32 | ইনভেন্টরি |
| Models | 42 | ইনভেন্টরি |
| Migrations | 68 | ইনভেন্টরি |
| SQL dump টেবিল | 101 × ২ ফাইল (`sql/viperpro.1.6.1.sql`, `sql/viperpro.sql`) | ইনভেন্টরি |
| Frontend | Vue 3 + Vite (SPA), `public/build/assets/*.js` বিল্ড করা আছে | `resources/js`, `public/build` |
| ভাষা | en / es / pt_BR | `lang/{en,es,pt_BR}` |
| বাংলা | **ABSENT** | কোনো bn locale/ফাইল নেই |
| Sportsbook (আসল) | **ABSENT** (শুধু stub event + থার্ড-পার্টি widget) | নিচে §১০ |
| License | **UNKNOWN** — প্রমাণ নেই | কোনো LICENSE/ক্রয়-রশিদ পাওয়া যায়নি |

---

## ২. ফোল্ডার ও দায়িত্ব বিভাজন

```
app/
├── Console/Commands/Games/*        # provider → game list sync (12 command)
├── Events/                         # GameWin, Notification, Sport* (stub)
├── Filament/Admin/
│   ├── Resources/                  # 14 resource: User, Deposit, Withdrawal, Game, Provider,
│   │                               #   Category, Banner, Wallet, VIP, Mission, Order,
│   │                               #   Report, Setting, AffiliateWithdraw
│   └── Pages/                      # Dashboard, Settings, GamesKey, Gateway, Spin, Mail, CSS
├── Helpers/Core.php                # wallet, hash, token, currency, provider helper (বিশাল)
├── Http/Controllers/Api/*          # SPA-র JSON API
├── Http/Controllers/Gateway/*      # DigitoPay, SharkPay (Pix)
├── Http/Controllers/Provider/*     # Salsa, Slotegrator, Vibra
├── Jobs/                           # DownloadVenixCGGameImageJob
├── Models/                         # 42 Eloquent model
└── Traits/
    ├── Gateways/                   # DigitoPayTrait, SharkPayTrait
    └── Providers/                  # 11 provider trait
routes/
├── api.php                         # /api group + JWT guard
├── web.php                         # SPA shell, provider webhook, /clear, /test
└── groups/
    ├── api/{auth,games,profile,wallet,settings,spin,missions,gateways}
    ├── gateways/{digitopay,sharkpay,stripe}
    └── provider/{games,salsa,kagaming,vibra,venix}
```

---

## ৩. ডেটাবেস (১০১ টেবিল) — গোষ্ঠীভিত্তিক

> পূর্ণ কলাম তালিকা: `viperpro-recommended.md` → “Migrations” ও “SQL dump tables”।
> এখানে শুধু সিদ্ধান্তের জন্য গুরুত্বপূর্ণ টেবিল।

### ৩.১ পরিচয় ও অ্যাক্সেস
- `users` — base: `name,email,email_verified_at,password,avatar,role_id`; যোগ হয়েছে `language`; **লোকাল সংযোজন:** `withdrawal_phone`, `phone_verified_at`।
- `roles`, `permissions`, `model_has_roles`, `model_has_permissions`, `role_has_permissions` — Spatie RBAC।
- `password_reset_tokens`, `personal_access_tokens`, `sessions` নেই (JWT stateless), `jobs`, `failed_jobs`।

### ৩.২ ওয়ালেট (মাল্টি-ব্যালান্স, একক রেকর্ড)
`wallets` কলাম: `user_id, currency, symbol, balance, balance_withdrawal, balance_deposit_rollover, balance_bonus, balance_bonus_rollover, balance_cryptocurrency, balance_demo, refer_rewards, hide_balance, active, vip_level, vip_points`
(পরে `total_bet/total_won/total_lose/last_won/last_lose` যোগ/বাদ হয়েছে।)

Model-এর derived attribute (`app/Models/Wallet.php`):
```php
total_balance            = balance + balance_bonus + balance_withdrawal
total_balance_without_bonus = balance + balance_withdrawal
```

**অর্থ (কোড থেকে অনুমান নয়, সরাসরি):**
- `balance` = গেম খেলার ব্যালান্স, সরাসরি উত্তোলনযোগ্য নয় (rollover চালু থাকলে)।
- `balance_withdrawal` = উত্তোলনযোগ্য ব্যালান্স।
- `balance_bonus` = বোনাস (শর্তসাপেক্ষ)।
- `balance_deposit_rollover` = ডিপোজিটের wagering বাকি।
- `balance_bonus_rollover` = বোনাসের wagering বাকি।
- `balance_demo` = ডেমো।

### ৩.৩ লেনদেন ও লেজার
| টেবিল | কাজ | নোট |
|---|---|---|
| `transactions` | পেমেন্ট লেনদেন (`payment_id,user_id,payment_method,price,currency,status,reference,accept_bonus`) | গেটওয়ে-স্তর |
| `deposits` | ডিপোজিট রেকর্ড (`payment_id,user_id,amount,type,proof,status,currency,symbol`) | `status=0/1` |
| `withdrawals` | উইথড্র (`payment_id,user_id,amount,proof,status,pix_key,pix_type,type,bank_info,currency,symbol`) | `status=0 pending, 1 paid, 2 cancelled` |
| `orders` | গেম রাউন্ড (`session_id,transaction_id,game,game_uuid,type,type_money,amount,providers,refunded,status,round_id`) | provider callback-এর ভিত্তি |
| `wallet_changes` | পরিবর্তনের লগ (`reason,change,value_bonus,value_total,value_roi,value_entry,refer_rewards,game,user_id`) | **snapshot/balance-after নেই** |
| `ggr_games`, `ggr_games_fivers`, `ggr_games_world_slots` | GGR/রেভিনিউ | provider-ভেদে আলাদা |
| `affiliate_histories`, `affiliate_withdraws`, `sub_affiliates` | অ্যাফিলিয়েট | CPA/revshare |
| `system_wallets` | হাউস/সিস্টেম ওয়ালেট | `app/Http/Controllers/SystemWalletController.php` |

> **গুরুত্বপূর্ণ:** এটি **double-entry ledger নয়**। ব্যালান্স সরাসরি `increment/decrement` করা হয়, লগ আলাদা। Contract §৫-এর "derive from ledger" চাহিদা পূরণ করতে `wallet_changes`-এ `balance_before/after`, `reference_type/id`, `idempotency_key` যোগ করতে হবে।

### ৩.৪ গেম ও প্রোভাইডার
- `providers` — `code,name,rtp,status,views`।
- `games` — `provider_id,game_server_url,game_id,game_name,game_code,game_type,description,cover,status,technology,has_lobby,is_mobile,has_freespins,has_tables,only_demo,rtp,distribution,views,is_featured,show_home`।
- `categories`, `category_game`, `game_favorites`, `game_likes`, `game_reviews`, `game_exclusives`।
- `games_keys` — provider credentials (একটি row-তে همه provider-এর key)। কলাম: `merchant_*, agent_*, salsa_*, venixcg_*, vibra_*, worldslot_*, games2_*, evergame_*, venix_*, play_gaming_*`।
- `vibra_casino_games` — Vibra-র আলাদা গেম ক্যাটালগ।

### ৩.৫ মার্কেটিং / CMS
- `banners` (`link,image,type,description`)
- `missions`, `mission_users` (challenge + reward)
- `vips`, `vip_users` (bet_required/level/bonus)
- `ggds_spin_config`, `ggds_spin_runs` (spin wheel)
- `settings` (৪৪ কলাম: brand, currency, min/max deposit-withdraw, bonus, rollover, gateway flags, football flag, withdrawal limit, sub-affiliate %, CPA)
- `setting_mails`, `custom_layouts` (theme colours + custom CSS/JS + header/body)
- `reports` (user-submitted report)
- `notifications`

### ৩.৬ গেটওয়ে
- `gateways` — `suitpay_*`, `stripe_*`, `public_key/private_key` (SharkPay), `mp_*` (Mercado Pago)। লোকাল কোডে SuitPay/BsPay/Stripe route সরানো, কিন্তু কলাম আছে।
- `digito_pay_payments`, `suit_pay_payments` — গেটওয়ে-নির্দিষ্ট লগ।

---

## ৪. Auth ও ইউজার ফ্লো (প্রমাণসহ)

### ৪.১ রাউট
`routes/groups/api/auth/auth.php`:
```
POST /api/login
POST /api/register
POST /api/forget-password
POST /api/reset-password/{token}
[api + auth.jwt]
GET  /api/verify
POST /api/refresh
POST /api/logout
POST /api/me
POST /api/send-whatsapp-otp
POST /api/send-email-otp
POST /api/bind-withdrawal-phone
POST /api/verify-email-otp
```
SPA `Authorization: Bearer <jwt>` ব্যবহার করে (`resources/js/.../api.js`)।

### ৪.২ Controller
`app/Http/Controllers/Api/Auth/AuthController.php`
- `login` → JWT (`auth('api')->attempt`), `respondWithToken`.
- `register` → user + wallet creation (`createWallet`), referral code/inviter।
- `me`, `logout`, `refresh`, `verify`, password reset।
- রেজিস্ট্রেশনে `initial_bonus` সরাসরি `balance_bonus`-এ যোগ হয় (`Wallet::increment('balance_bonus', ...)`)।

### ৪.৩ OTP (লোকাল সংযোজন)
`app/Http/Controllers/Api/Auth/VerificationController.php`:
- `sendWhatsAppOTP` → ৬-ডিজিট code, `Cache::put('otp_whatsapp_<phone>', code, 10 min)`; **WhatsApp API নেই**, শুধু `Log::info` (mock)।
- `sendEmailOTP` → `Mail::send('emails.otp')`; ব্যর্থ হলে log-এ fallback।
- `bindWithdrawalPhone` → code match + uniqueness check → `withdrawal_phone`, `phone_verified_at` সেভ।
- `verifyEmailOTP` → `email_verified_at` সেট।
- **`config('app.env') === 'local'` হলে response-এ `code` ফেরত দেয়** — প্রোডাকশনে অবশ্যই বন্ধ করতে হবে।
- কোনো resend throttle / attempt limit / rate limit নেই।

### ৪.৪ রেট লিমিট
`app/Providers/RouteServiceProvider.php`: `RateLimiter::for('api')` = 60/min per user/IP। Login-এ আলাদা কঠোর limiter নেই।

---

## ৫. ওয়ালেট মুভমেন্টের বাস্তব নিয়ম

### ৫.১ বাজি কাটা
`app/Helpers/Core.php::DiscountBalance(Wallet $wallet, $bet)`:
1. `balance >= bet` → `balance -= bet`, source `balance`
2. নাহলে `balance_withdrawal >= bet` → `balance_withdrawal -= bet`
3. নাহলে দুইয়ের যোগফল ≥ bet → দুটো থেকেই ভাগ ভাগ করে কাটে
4. নাহলে `balance_bonus >= bet` → `balance_bonus -= bet`
5. নাহলে `'no_balance'`

### ৫.২ জয়/রোলওভার
`Core::payWithRollover($userId, $changeBonus, $win, $bet, $type)`:
- rollover সক্রিয় থাকলে জয় `balance_withdrawal`-এ যায়, `balance_deposit_rollover`/`balance_bonus_rollover` কমে।
- rollover বন্ধ থাকলে সরাসরি `balance`/`balance_withdrawal`-এ।
- `Core::payBonusVip()` বাজির উপর `vip_points` বাড়ায় ও লেভেল অনুযায়ী `balance_bonus` দেয়।

### ৫.৩ ডিপোজিট ক্রেডিট
`app/Traits/Gateways/SharkPayTrait.php::CompleteDeposit()` (DigitoPayTrait-এও একই প্যাটার্ন):
```
if transaction.accept_bonus: balance_bonus += initial_bonus% ; balance_bonus_rollover = bonus * rollover
if !disable_rollover: balance_deposit_rollover += price * rollover_deposit
payBonusVip(wallet, price)
if disable_rollover: balance_withdrawal += price
else:                balance += price
transaction.status = 1 ; deposit.status = 0 (আলাদা রেকর্ড)
```
- অ্যাফিলিয়েট CPA/revshare একই ফাংশনে ট্রিগার হয়।
- **Idempotency:** `status=0` চেক আছে, কিন্তু DB-level unique constraint / `lockForUpdate` নেই। concurrent callback-এ ডাবল ক্রেডিটের ঝুঁকি।

### ৫.৪ উত্তোলন (লোকাল কড়াকড়ি)
`app/Http/Controllers/Api/Profile/WalletController.php::requestWithdrawal()` — গেট ক্রম:
1. `name` খালি নয়
2. `email` আছে + `email_verified_at` সেট
3. `withdrawal_phone` আছে + `phone_verified_at` সেট
4. phone uniqueness (অন্য user-এর সাথে clash নয়)
5. `type=pix|bank` অনুযায়ী validation (`min_withdrawal`/`max_withdrawal`)
6. pix phone-type হলে bound phone-এর সাথে মিল
7. amount > 0
8. daily/weekly/monthly/yearly withdrawal count limit (`settings.withdrawal_limit/period`)
9. `amount <= balance_withdrawal`
10. `accept_terms`
11. `Withdrawal::create(status=0)` → `wallet.balance_withdrawal -= amount` (ফান্ড লক)
12. admin-দের `NewWithdrawalNotification`

**বাগ/ঝুঁকি (কোডে দেখা গেছে):**
- `type` pix/bank ছাড়া অন্য হলে `$rules` undefined → PHP warning/500।
- monthly limit-এ `whereMonth('data', ...)` — কলামের নাম ভুল (হওয়া উচিত `created_at`)।
- refund পথে `disable_rollover` হলে `balance`-এ ফেরত, অথচ কাটা হয়েছিল `balance_withdrawal` থেকে — হিসাব এলোমেলো হতে পারে।
- payout আসলে manual/admin-নির্ভর; Pix গেটওয়ে প্রোডাকশনে কনফিগার করা নেই (mock)।

### ৫.৫ Admin payout
`app/Filament/Admin/Resources/WithdrawalResource.php`:
- `approve_payment` action → DigitoPay/SharkPay withdrawal URL (`digitopay.withdrawal`, `sharkpay.withdrawal`)।
- `cancel` → credit back + `status=2`।
- `WithdrawalResource`-এ `status`, `amount`, user, pix key দেখা যায়।

---

## ৬. ডিপোজিট (বর্তমান অবস্থা)

`routes/groups/api/wallet/deposit.php`:
```
GET  /api/wallet/deposit           → DepositController@index (paginated history)
POST /api/wallet/deposit/payment   → DepositController@submitPayment
```
`DepositController@submitPayment` → `SharkPayTrait::requestQrcodeSharkPay()`।

- `SharkPayTrait`-এ QR response: `'qrcode' => '00020101021226870014br.gov.bcb.pix2565copy-and-paste-mock-qr-code-here'` → **স্পষ্ট mock**।
- `DigitoPayTrait`-এও একই ধরনের mock `reference = 'mock-ref-' . uniqid()`।
- callback route: `POST /sharkpay/callback`, `POST /digitopay/callback`; status poll: `/api/sharkpay/consult-status-transaction`।
- **বাংলাদেশি গেটওয়ে (bKash/Nagad/Rocket/Upay) নেই** — শুধু Brazil Pix + Stripe (সরানো) + Mercado Pago (কলাম)।
- min/max, bonus %, rollover সব `settings` থেকে।

> Contract অনুযায়ী ডিপোজিট স্তর **নতুন করে লিখতে হবে** (bangla gateway adapter + manual trxId proof + idempotent credit)।

---

## ৭. গেম লঞ্চ ও প্রোভাইডার (এই প্রজেক্টের সবচেয়ে শক্ত দিক)

### ৭.১ প্রোভাইডার (১২ distribution)
`app/Helpers/Core.php::getDistribution()` ও `games.distribution`:
`venixcg`, `source` (private), `evergame`, `playgaming`, `venix`, `salsa`, `fivers`, `kagaming`, `worldslot`, `games2_api`, `slotegrator`, `vibra_gaming`।

প্রতিটির trait: `app/Traits/Providers/{Evergame,Fivers,Games2Api,PlayGaming,PrivateGames,SalsaGames,Slotegrator,VenixCG,VeniX,Vibra,WorldSlot}Trait.php`।

### ৭.২ লঞ্চ প্যাটার্ন
1. SPA গেমে ক্লিক করে → backend-এ launch request (trait)।
2. trait provider API-তে user/token পাঠিয়ে `launchUrl` নেয় (যেমন `GameLaunchEvergame()`, `GameLaunchFivers()`, `LaunchGamePlayGaming()`)।
3. SPA iframe/নতুন ট্যাবে URL খোলে।
4. provider callback (`/gold_api/*`, `/ever`, `/playgaming`, `/venixcg/webhook`, `/vibra/webhooks/*`, `/kagaming/webhooks`, `/cron/salsa/webhook`) → `GameController@webhook*` → `SystemWalletController`/`Helper` দিয়ে ব্যালান্স আপডেট + `orders`/`ggr_*` লেখা।

### ৭.৩ Token/URL নিয়ম
- private/source গেম: `Helper::MakeToken()`/`DecToken()` → `/api/vgames/{token}/{action}` (`session|spin|freenum|icons`)।
- provider গেম: provider-ই URL দেয়; আমাদের DB-তে শুধু `game_code/provider_code`।
- **কোনো aggregator ডোমেইন hardcode করা নেই** (credential `games_keys`-এ; endpoint কলামও আছে)। এটি contract §১১-এর সাথে সঙ্গতিপূর্ণ।

### ৭.৪ গেম সিঙ্ক
`app/Console/Commands/Games/*` (১২টি): provider list + game list + image download (`DownloadVenixCGGameImageJob`)। thumbnail অনেক ক্ষেত্রে provider URL/`cover`।

### ৭.৫ স্পোর্টস — সৎ মূল্যায়ন
- `app/Events/SportBetEvent.php`, `SportOddsEvent.php` — **খালি stub**, কোথাও `dispatch` হয় না।
- `SportFixtureEvent`-এ channel `sport-fixture`, কিন্তু dispatcher নেই।
- Frontend `resources/js/Pages/Sport/*` (১১ পৃষ্ঠা) + `FootballGameWidget.vue` → `widgets.api-sports.io` (third-party widget, API key ফাঁকা)।
- `settings.turn_on_football`, `soccer_percentage` শুধু কনফিগ/মার্কেটিং।
- **সিদ্ধান্ত: আসল sportsbook ABSENT।** `03_hoe.md`-এর TBS2 ইন্টিগ্রেশন পোর্ট করতে হবে।

---

## ৮. Admin (Filament 3)

`app/Providers/Filament/AdminPanelProvider.php` → path `admin`, login enabled, auto-discover।

Resources (১৪):
`UserResource`, `DepositResource`, `WithdrawalResource`, `AffiliateWithdrawResource`, `OrderResource`, `WalletResource`, `GameResource`, `ProviderResource`, `CategoryResource`, `BannerResource`, `MissionResource`, `VipResource`, `SettingResource`, `ReportResource`।

Pages (৯):
`DashboardAdmin`, `Settings`, `GamesKeyPage`, `GatewayPage`, `SettingSpin`, `SettingMailPage`, `LayoutCssCustom`, `AdvancedPage`, `DigitoPayPaymentPage`।

- Deposit approve/reject, Withdraw approve/cancel — আছে।
- KYC document review screen — **ABSENT** (শুধু phone/email verify)।
- Winner board CRUD — **ABSENT**।
- Audit log UI — **ABSENT** (Filament activity log নেই)।
- Affiliate panel আলাদা: `AffiliatePanelProvider`।

---

## ৯. API গুণমান

| দিক | অবস্থা |
|---|---|
| `/api` prefix | আছে (Laravel api middleware) |
| Auth | JWT Bearer |
| Envelope | **অসঙ্গত** — কোথাও `{data:...}`, কোথাও `{providers:...}`, কোথাও plain array |
| Pagination | Laravel `paginate()` (deposits/withdraws) — standardized নয় |
| Validation | Laravel validator, কিন্তু message ইংরেজি/পর্তুগিজ মিশ্র |
| Error code | HTTP status + `error` string; machine code নেই |
| Versioning | **ABSENT** |
| OpenAPI | **ABSENT** |
| CORS | `config/cors.php` (default) |
| Rate limit | 60/min |
| Idempotency | **ABSENT** (payment callback-এ ঝুঁকি) |

---

## ১০. Queue / cron / ops

- Queue driver default `sync` (`.env`), কিন্তু `jobs` টেবিল + `DownloadVenixCGGameImageJob` আছে।
- Scheduler: `app/Console/Kernel.php`-এ ১টি schedule entry।
- Notifications: `NewDepositNotification`, `NewWithdrawalNotification` (mail/database)।
- Logging: stack/single; debug `true` লোকাল `.env`-এ।
- Backup/Docker/CI: **ABSENT**।
- Tests: শুধু Laravel skeleton ৪টি ফাইল — প্রকৃত test **ABSENT**।

---

## ১১. লোকাল মডিফিকেশন বনাম স্টক সোর্স

`05_viperpro_source.md` ও `diff` অনুযায়ী:

| পরিবর্তন | লোকাল | স্টক |
|---|---|---|
| Migrations | 68 | 51 (১৭টি নতুন) |
| Routes | 77 | 72 |
| Models | 42 | 39 |
| KYC/OTP | `VerificationController` + ৫ route | নেই |
| `withdrawal_phone` | migration `2026_06_15_071431` | নেই |
| গেটওয়ে | DigitoPay + SharkPay | SuitPay + BsPay + Stripe |
| প্রোভাইডার | Evergame, PlayGaming, VenixCG, Venix, webhooks | নেই (private game controller বেশি) |
| Private game controllers | শুধু `Fortune_Gems_2Controller` | ১৩+ (Fortune Tiger/Mouse/Panda...) |
| Reports | `Report` model + resource | নেই |
| Jobs টেবিল | `2025_01_15` migration | নেই |

**মানে:** লোকাল সংস্করণটি স্টকের চেয়ে কম private গেম কিন্তু বেশি বাস্তব provider + KYC — আমাদের contract-এর দিকে অনেক এগিয়ে।

---

## ১২. Contract (18) ম্যাপিং — সৎ স্ট্যাটাস

| Contract § | চাহিদা | বর্তমান | করণীয় |
|---|---|---|---|
| §৪ Auth | register/login/refresh/logout/me | **আছে** (JWT) | response envelope ঠিক করা |
| §৪ Session | SPA cookie/CORS | Bearer JWT | ঠিক আছে |
| §৫ Wallet | multi-balance | **আছে** | ledger snapshot + negative guard |
| §৫ Ledger | derive/audit | আংশিক (`wallet_changes`) | `balance_before/after`, reference, idempotency |
| §৬ Deposit | manual + auto | শুধু Pix mock | বাংলা গেটওয়ে + manual proof নতুন |
| §৭ Withdraw | gate + payout | **শক্ত gate**, payout manual/mock | bKash/Nagad payout adapter |
| §৮ KYC | NID + selfie | শুধু phone/email | document upload + admin review নতুন |
| §৯ Games | DB-driven, no hardcode | **আছে** | `getLaunchUrl()` adapter |
| §১০ Providers | list/callback | **আছে** (১২) | error `503 GAME_UNAVAILABLE` |
| §১১ Launch | token/iframe | **আছে** | deferred flag respected |
| §১২ Sports | live sports | **ABSENT** | `hoe` TBS2 পোর্ট |
| §১৩ CMS | promo/winner/VIP/referral | VIP/referral/banner/mission আছে; winner board নেই | winner board + promo category |
| §১৪ Admin | approve flows | **আছে** | KYC screen + audit log |
| §১৫ Security | rate limit/audit/encryption | rate limit আছে; বাকি নেই | OTP hardening, NID encryption |
| §১৬ i18n | বাংলা | **ABSENT** | bn locale + frontend copy |

---

## ১৩. ঝুঁকি ও লাল পতাকা

| ঝুঁকি | প্রমাণ | প্রভাব |
|---|---|---|
| License unverified | কোনো LICENSE/ক্রয়-প্রমাণ নেই; কোডে "Corra de golpista" মন্তব্য | **base করার আগে অবশ্যই লাইসেন্স যাচাই** |
| Pix = mock | `copy-and-paste-mock-qr-code-here`, `mock-ref-` | payout/deposit প্রোডাকশন-রেডি নয় |
| OTP mock + local code leak | `VerificationController` | OTP bypass ঝুঁকি |
| No idempotency | `status=0` চেক only | double credit |
| `wallet_changes` snapshot নেই | migration | audit/reconciliation কঠিন |
| Bug: undefined `$rules` | `WalletController` | 500 on unknown type |
| Bug: `whereMonth('data')` | `WalletController` | monthly limit কাজ করে না |
| `APP_DEBUG=true` লোকাল | `.env` | প্রোডাকশনে তথ্য ফাঁস |
| Tests নেই | `tests/*ExampleTest` | regression ঝুঁকি |
| hardcoded secrets scan | ৬টি Vue ফাইল | সম্ভবত placeholder; যাচাই করতে হবে |
| external domains | ৪৫টি | provider/gateway endpoint — credential-এ সরানো উচিত |

---

## ১৪. এই base-এ কী কী যোগ করতে হবে (সংক্ষেপ)

1. **Ledger v2** — `wallet_changes`-এ `balance_before/after`, `reference_type/reference_id`, `idempotency_key`, unique index।
2. **Payment layer** — `PaymentGateway` interface + bKash/Nagad/Rocket/Upay adapter + manual deposit (trxId, proof) + admin approve + unique trxId।
3. **KYC v2** — `kyc_submissions` (nid_front/back/selfie, status, reject_reason), admin Filament review, encryption।
4. **Sportsbook** — `hoe`-এর TBS2 client (`openGame` + `changeHallConfig`) পোর্ট, `sports_events/bets` টেবিল, settlement।
5. **Winner board + promotions** — `winners` টেবিল/CRUD + `/api/winners`, promotion category।
6. **API contract adapter** — `app/Services/Frontend/*` + consistent envelope + `/api/v1`.
7. **Security** — OTP rate limit/attempts, `APP_DEBUG=false`, audit log, negative balance DB check, callback signature verification।

---

## ১৫. প্রমাণ সূচক (evidence index)

| দাবি | ফাইল |
|---|---|
| Laravel 10 / PHP 8.1 / packages | `composer.json`, `composer.lock` |
| 77 routes | `routes/api.php`, `routes/web.php`, `routes/groups/**` |
| Auth/JWT | `app/Http/Controllers/Api/Auth/AuthController.php`, `app/Http/Middleware/JwtMiddleWare.php` |
| KYC/OTP | `app/Http/Controllers/Api/Auth/VerificationController.php` |
| Wallet | `app/Models/Wallet.php`, `database/migrations/2023_11_07_210310_create_wallets_table.php` |
| Withdraw gate | `app/Http/Controllers/Api/Profile/WalletController.php` |
| Payout admin | `app/Filament/Admin/Resources/WithdrawalResource.php`, `app/Http/Controllers/Gateway/*` |
| Deposit | `app/Traits/Gateways/SharkPayTrait.php`, `DigitoPayTrait.php` |
| Wallet math | `app/Helpers/Core.php` (`DiscountBalance`, `payWithRollover`, `payBonusVip`) |
| Providers | `app/Traits/Providers/*`, `app/Console/Commands/Games/*` |
| Sports stub | `app/Events/Sport*Event.php` |
| Admin | `app/Filament/Admin/Resources/*`, `app/Filament/Admin/Pages/*` |
| DB dump | `sql/viperpro.1.6.1.sql`, `sql/viperpro.sql` |
| Local delta | `database/migrations/2026_06_15_071431_add_withdrawal_phone_to_users_table.php` |
