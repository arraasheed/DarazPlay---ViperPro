# ০২ — Goldsvet 11.5 (VanguardLTE) — সম্পূর্ণ আর্কিটেকচার রিপোর্ট

> **স্ট্যাটাস:** feature-rich কিন্তু **hard gate FAIL** — base candidate নয়।
> **রুট:** `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\goldsvet-script-11.5-main`
> **অটো-ইনভেন্টরি:** `goldsvet-11.5.json` / `goldsvet-11.5.md`
> **পদ্ধতি:** read-only static inspection + `addons/database.sql` আলাদা করে parse (ইনভেন্টরি স্ক্রিপ্টটি `addons/` স্ক্যান করেনি)।

---

## ১. এক নজরে

| বিষয় | মান | প্রমাণ |
|---|---|---|
| Framework | Laravel `8.x` (EOL) | `composer.json` |
| PHP | `^7.2` (EOL) | `composer.json` |
| Namespace | `VanguardLTE\` (কাস্টম) | `app/Providers/RouteServiceProvider.php` |
| ফাইল স্ক্যান | 7,960 (PHP 7,872) | ইনভেন্টরি |
| Routes | 387 | ইনভেন্টরি |
| Controllers | 74 | ইনভেন্টরি |
| Eloquent Models | মাত্র ৪টি (`CrudModel`, `UserModel`, `Token`, `Activity`) — বাকি সব `VanguardLTE\*` ক্লাস | ইনভেন্টরি |
| Migrations | **০** | ইনভেন্টরি |
| SQL dump | `addons/database.sql` — **৭৩ টেবিল, `w_` prefix** | আলাদা parse |
| Embedded game folders | **১,৩৯২** (`app/Games/*`) | directory count |
| Frontend | Blade (`resources/views/frontend/Default`) | routes/web.php |
| Admin | Blade + DataTables (`/backend/*`) | routes/web.php |
| Sportsbook | **ABSENT** | keyword false positive |
| License | **UNKNOWN** (README-তে "licensed users" কথা, প্রমাণ নেই) | README |
| Obfuscation | `app/Console/Kernel.php`-এ `$_obf_...` schedule args; ৫টি ionCube ফাইল; ১টি eval | risk flags |

---

## ২. মূল আর্কিটেকচার — "শপ/এজেন্ট/ATM" মডেল

এটি সাধারণ ইউজার-কেন্দ্রিক ক্যাসিনো নয়; এটি **multi-shop land-based/agent platform**:

```
Distributor
  └── Agent (shop owner)
        ├── Shop (balance, currency, frontend theme, limits)
        │     ├── Users (players)
        │     ├── Games (per-shop game bank/RTP)
        │     ├── Banks / ATM (w_atm, w_game_bank, w_fish_bank)
        │     └── Shift (w_open_shift — cashier shift)
        └── Cashier / Operator
```

- `w_shops` — ২৭ কলাম: `balance, frontend, currency, percent, max_win, shop_limit, is_blocked, access, country, os, device, ...`
- `w_users` — ৬১ কলাম: `parent_id, inviter_id, role_id, shop_id, balance, count_balance, ...`
- `w_open_shift` — ক্যাশিয়ার শিফট: `balance_in/out, users, jpg, money_in/out`
- `w_atm` — ATM-এর note-level রিসাইকেল হিসাব (`atm_rec_5/10/20/50/100/200`)
- `w_credits` — ক্রেডিট/প্রাইস
- `w_apis`, `w_api_tokens` — agent API key

**প্রভাব:** আমাদের frontend চায় একক tenant-এর SPA; goldsvet-এর প্রতিটি কোয়েরি `shop_id`-bound। এটা ভাঙতে বড় refactor লাগবে।

---

## ৩. রাউটিং

- `routes/api.php` — agent/cashier/payment API (JWT + session)।
  - `POST /api/login`, `/api/logout`, `GET /api/me`, `PATCH /api/me/details`
  - `GET /api/games`, `/api/category`, `/api/jackpots`, `/api/happyhours`, `/api/paysystems`
  - `POST /api/me/balance`, `GET /api/cashier/readbalance`, `/api/credits/*`
  - `GET /api/player/*` (read/score/withdrawticket/licsaved)
  - `POST /api/V2` (payment/callback)
- `routes/web.php` — ৩০০+ route:
  - `/` → `Frontend\GamesController@index`
  - `/games`, `/bonuses`, `/bonus-conditions`, `/progress`, `/tournaments`, `/faq`
  - `/backend/*` → admin (users, shops, games, banks, tournaments, SMS bonuses, welcome bonuses, happyhours)
  - `/games/{game}` লঞ্চ।

**API auth:** `Api\Auth\AuthController@login` `JWTAuth::attempt()` + `users.api_token` সেভ করে, কিন্তু পরে `auth()->user()` (session) ব্যবহার করে। অর্থাৎ JWT ও session মিশ্র — SPA-র জন্য পরিষ্কার নয়।

---

## ৪. ডেটাবেস (৭৩ টেবিল, `w_` prefix)

### ৪.১ অর্থ ও লেনদেন
| টেবিল | কাজ |
|---|---|
| `w_users` | player/agent/cashier/admin (role দিয়ে) |
| `w_payments` | ডিপোজিট (`sum, currency, system, credit_id, status, shop_id`) |
| `w_withdraw_funds` | উইথড্র (`amount, currency, wallet, status, confirmed_at`) |
| `w_statistics` | সব লেনদেনের সাধারণ লগ (২২ কলাম) |
| `w_statistics_add` | agent/distributor/credit in-out |
| `w_user_activity` | অডিট (old/description/type/system/item_id/ip/... ) |
| `w_open_shift` | ক্যাশিয়ার শিফট |
| `w_credits` | ক্রেডিট ব্যাচ |
| `w_game_bank`, `w_fish_bank` | হাউস ব্যাংক |
| `w_coinpayment_transactions` | crypto |
| `w_pay_tickets` | ticket payout |

### ৪.২ গেম
- `w_games` (৩৩ কলাম: `name,title,shop_id,jpg_id,label,device,gamebank,chanceFirepot*,lines_percent_config_*,rezerv,cask,bet,scaleMode,...`)
- `w_game_categories`, `w_categories`
- `w_game_log`, `w_stat_game`, `w_securities` (RTP/win tracking)
- গেম কোড: `app/Games/<Name>/` — প্রতিটি PHP server (`SlotSettings.php`, `Server.php`)।

### ৪.৩ মার্কেটিং
- `w_tournaments`, `w_tournament_games/categories/prizes/stats/bots`
- `w_bonus_presets`? → `app/BonusPreset.php` (টেবিল নাম ভিন্ন), `w_welcomebonuses`, `w_sms_bonuses`, `w_sms_bonus_items`
- `w_progress`, `w_progress_users` (লয়্যালটি লেভেল)
- `w_happyhours`, `w_invites`, `w_rewards` (referral)
- `w_wheelfortune`, `w_pincodes`
- `w_articles`, `w_faqs`, `w_rules`, `w_info`

### ৪.৪ সাপোর্ট/নোটিফিকেশন
`w_tickets`, `w_tickets_answers`, `w_messages`, `w_notifications`, `w_sms`, `w_sms_mailings`।

> **গুরুত্বপূর্ণ:** ৭৩ টেবিলের মধ্যে `w_transactions` নামে কোনো টেবিল নেই; লেনদেন `w_statistics`, `w_payments`, `w_withdraw_funds`, `w_user_activity`-তে ছড়ানো। DB-level foreign key প্রায় নেই।

---

## ৫. গেম লঞ্চ — কেন এটি আমাদের contract-এর জন্য ভুল

`app/Http/Controllers/Web/Frontend/GamesController@go`:
```php
$object = '\VanguardLTE\Games\' . $game . '\SlotSettings';
if( !class_exists($object) ) abort(404);
```
- প্রতিটি গেম **নিজের PHP server** (`app/Games/<Name>/Server.php`) দিয়ে চলে; provider URL/token নেই।
- ১,৩৯২ ফোল্ডার — Pragmatic/EGT/Amatic/Novomatic-এর PHP রি-ইমপ্লিমেন্টেশন (অনেকগুলোতে ionCube/base64)।
- কোনো third-party aggregator launch API নেই; callback নেই কারণ গেম লোকাল।
- আমাদের contract §১১ চায়: backend provider token নিয়ে `launchUrl` দেবে → iframe। goldsvet-এ এই স্তরই নেই।

**সিদ্ধান্ত:** গেম ইঞ্জিন হিসেবে আকর্ষণীয়, কিন্তু আমাদের আর্কিটেকচারে এগুলো "provider" হিসেবে বসানো যায় না। শুধু mini-game আইডিয়া/ম্যাথ নেওয়া যেতে পারে।

---

## ৬. Auth, KYC, উইথড্র

- Auth: session (Blade) + `tymon/jwt-auth 1.*` API-এর জন্য; `jeremykenedy/laravel-roles` + `spatie`-সদৃশ permission টেবিল।
- 2FA: `pragmarx/google2fa-laravel` + `bacon/bacon-qr-code`।
- Registration: `email/username/password`, email verification টোকেন।
- KYC: `w_users.phone, phone_verified` + SMS verification (`w_sms`, `w_pincodes`); **NID/selfie document flow ABSENT**।
- Withdraw: `w_withdraw_funds` (`status, confirmed_at`), admin backend approve; cashier/ATM payout; কোনো bKash/Nagad adapter নেই।
- Deposit: `w_payments` + `w_payment_settings` (per-shop per-system config); systems include crypto/CoinPayment, SMS, bank/credit — **Bangladesh gateway নেই**।

---

## ৭. Admin ও অপারেশন

- `Web/Backend/*` — ৩০+ controller: Users, Shops, Games, Categories, Banks, ATM, Statistics, Tournaments, SMSBonus, WelcomeBonus, HappyHours, Pincodes, Roles, Settings, Tickets।
- DataTables AJAX (`yajra/laravel-datatables`)।
- ২২টি scheduler entry (`app/Console/Kernel.php`) — tournaments, SMS bonus, shop create/delete, sync, cache, bank decrease, cleanup।
- Queue: Redis/DB; ৯টি Job; CoinPayment IPN।
- **Obfuscation:** schedule-এ `new Schedules\Tournaments($_obf_0D2F...)`; ৫টি ফাইলে ionCube; ১টি eval। এগুলো audit/porting কঠিন করে।

---

## ৮. Contract (18) ম্যাপিং

| Contract § | অবস্থা | মন্তব্য |
|---|---|---|
| §৪ Auth | আংশিক | JWT আছে কিন্তু player flow session-bound |
| §৫ Wallet/ledger | ভালো ধারণা, ভিন্ন মডেল | shop/agent ledger; user-centric নয় |
| §৬ Deposit | আংশিক | বহু system, কিন্তু BD gateway নেই; manual proof আছে |
| §৭ Withdraw | ভালো | `withdraw_funds` + admin + ATM |
| §৮ KYC | আংশিক | phone/SMS; document নেই |
| §৯-১১ Games | **FAIL** | embedded PHP গেম, aggregator launch নেই |
| §১২ Sports | ABSENT | "sports" keyword গেম কোডে |
| §১৩ CMS | **শক্ত** | tournament, bonus, progress, happyhour, wheel |
| §১৪ Admin | **শক্ত** | পূর্ণ Blade backend |
| §১৫ Security | মিশ্র | ionCube/eval, hardcoded secrets, পুরোনো Laravel |
| §১৬ i18n | ভালো | বহু ভাষা (bn নেই) |

---

## ৯. লাল পতাকা

| পতাকা | প্রমাণ |
|---|---|
| Laravel 8 + PHP 7.2 EOL | `composer.json`; security patch নেই |
| Migrations নেই | ০ migration; শুধু `database.sql` |
| Obfuscated code | `$_obf_*`, ionCube ×৫, eval ×১ |
| License unverified | README "licensed users"; কোনো key/file নেই |
| Player API নয় | session/Blade-first |
| Embedded গেম = copyright ঝুঁকি | ১,৩৯২ provider-নামের ফোল্ডার |
| DB integrity দুর্বল | FK/index প্রায় নেই |
| Tests নেই | `tests/bootstrap.php` only |

---

## ১০. কী নেওয়া যায় (কোড নয়, ধারণা)

1. **Tournament engine** — `w_tournaments` + `w_tournament_stats` + bot support; আমাদের CMS-এ tournament যোগ করার blueprint।
2. **Progress/loyalty** — `w_progress` (spins/bet/rating/bonus/day) → VIP মডেলের বিকল্প।
3. **Happy hour / SMS bonus** — সময়ভিত্তিক বোনাস ক্যাম্পেইন।
4. **Cashier shift/ATM reconciliation** — offline agent operation দরকার হলে।
5. **Admin information architecture** — deposit/withdraw/game/bank/tournament screens।

> **কোনো কোড সরাসরি কপি করবেন না** — license ও obfuscation ঝুঁকি; শুধু schema/flow আইডিয়া।

---

## ১১. স্কোর (১০০-পয়েন্ট ফর্ম)

| ক্ষেত্র | ওজন | স্কোর | ওজনযুক্ত |
|---|---:|---:|---:|
| Auth + session | ৮ | ৩.৫ | ৫.৬ |
| Wallet + ledger | ১২ | ৪.৫ | ১০.৮ |
| Deposit | ১০ | ৩.০ | ৬.০ |
| Withdraw + payout | ১০ | ৪.০ | ৮.০ |
| KYC | ৬ | ৪.০ | ৪.৮ |
| Game launch | ১২ | ৪.৫ | ১০.৮ |
| Admin | ৮ | ৪.০ | ৬.৪ |
| CMS | ৮ | ৪.৫ | ৭.২ |
| API quality | ৬ | ২.৫ | ৩.০ |
| Queue/cron | ৬ | ৪.৫ | ৫.৪ |
| Tests | ৪ | ০.৫ | ০.৪ |
| Code structure | ৬ | ২.০ | ২.৪ |
| i18n | ৪ | ৪.০ | ৩.২ |
| **মোট** | **১০০** | | **৭৪.০** |

**রায়:** feature score উঁচু, কিন্তু **hard gate FAIL** (Laravel 8 EOL, migration নেই, obfuscation, license unverified, embedded games, non-SPA API)। Base করা যাবে না।
