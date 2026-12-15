# ০৪ — GoldenX (golden-x-main) — সম্পূর্ণ আর্কিটেকচার রিপোর্ট

> **স্ট্যাটাস:** নিজস্ব mini-game ইঞ্জিন + provably-fair — base নয়, **গেম-ম্যাথ রেফারেন্স**।
> **রুট:** `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\Архив\golden-x-main`
> **অটো-ইনভেন্টরি:** `goldenx.json` / `goldenx.md`
> **DB dump:** `..\goldenx_baza.sql` (৪২ টেবিল, ~১১.৮ MB) — ইনভেন্টরি root-এর বাইরে।

---

## ১. এক নজরে

| বিষয় | মান | প্রমাণ |
|---|---|---|
| Framework | Laravel `^7.29` (EOL) | `composer.json` |
| PHP | `^7.2.5\|^8.0` | `composer.json` |
| ফাইল স্ক্যান | 225 (PHP 211) | ইনভেন্টরি |
| Routes | 176 | ইনভেন্টরি |
| Controllers | 34 | ইনভেন্টরি |
| Models | 37 | ইনভেন্টরি |
| Migrations | ১ (`jobs` only) | ইনভেন্টরি |
| SQL dump | ৪২ টেবিল | `goldenx_baza.sql` |
| Frontend | Blade + jQuery/AJAX | `resources/views` |
| Admin | Blade `/admin/{page}` | `routes/web.php` |
| Auth | Laravel UI session + Socialite (Google/Telegram/VK/Yandex) | `composer.json`, `SocialController` |
| Wallet | `users.balance` + `demo_balance` + `history_balances` | DB dump |
| Slots aggregator | `int.apiforb2b.com` (RUB) | `SlotsController` |
| Sportsbook | **ABSENT** | — |
| License | **UNKNOWN** | কোনো LICENSE নেই |
| Tests | skeleton only | `tests/*ExampleTest` |

---

## ২. মূল বৈশিষ্ট্য — নিজস্ব গেম ইঞ্জিন

এই প্রজেক্টে **বাইরের provider ছাড়াও** নিজের ১০+ মিনি-গেম আছে, প্রতিটির আলাদা controller + টেবিল + provably-fair ডেটা:

| গেম | Controller | টেবিল | নোট |
|---|---|---|---|
| Crash | `CrashController` | `crash`, `crash_history` | multiplier curve, `crash_boom`, `crash_result` |
| Mines (৪ সংস্করণ) | `MinesController1`, `NewMinesController`, `New`, `Old` | `mines_games` | `hash, pole_hash, salt1, salt2, full_string` — provably fair |
| Wheel | `WheelController` | `wheels`, `wheel_history`, `wheel_anti` | `coff`, `wheel_win`, `wheel_bank` |
| x100 | `X100Controller` | `x100`, `x100_history`, `x100_anti` | target number game |
| Keno | `KenoController` | `keno` | ২০ সংখ্যা, bonus round |
| Jackpot | `JackpotController` | `jackpot`, `jackpot_history` | colour/part, cash hunt |
| Shoot / Cash Hunt | `ShootController` | `shoot` | bonus round |
| Coin | `CoinController` | `coin` | step/coeff |
| Boom City | `BoomCityController` | `boom_city` | — |
| Dice | `DiceController` | `results_random` | signature/random |
| Winter event | `Controller::winterStart` | `users.newYear` | seasonal |
| Bonus games | `ApiController@bonusGet*` | `active_promos` | VK/TG/repost bonus |

**Provably fair:** `results_random (rand, random, signature, resultat)` + mines-এর hash/salt সেট। RTP/edge `settings`-এর `*_bank`, `*_profit`, `*_win` কলাম দিয়ে নিয়ন্ত্রিত।

> **আমাদের জন্য:** এই গেমগুলোই "instant win / mini-game" সেকশনের রেফারেন্স; কিন্তু কোড Laravel 7 + Blade, তাই নতুন backend-এ **আলগোরিদম/স্কিমা** পোর্ট করতে হবে, কোড নয়।

---

## ৩. ডেটাবেস (৪২ টেবিল)

### ৩.১ ইউজার ও ব্যালান্স
`users` (৫৯ কলাম):
`balance, demo_balance, type_balance, balance_ref, balance_repost, deps, withdraws, win_games, lose_games, sum_win, max_win, sum_bet, sum_to_withdraw, refs, bonus_refs, bonus_up, ref_coeff, profit, api_token, game_token, game_token_date, social, social_id, admin, ban, why_ban, ...`

- একক `balance`; আলাদা withdrawal/bonus balance নেই।
- `demo_balance` আলাদা।
- `game_token/game_token_date` — slots aggregator session।
- `history_balances` (৭ কলাম): `user_id, type, balance_before, balance_after, created_at` → **ভালো audit snapshot** (viper-এর চেয়ে এগিয়ে)।

### ৩.২ পেমেন্ট ও উইথড্র
| টেবিল | কাজ |
|---|---|
| `payments` | ডিপোজিট (`user_id, sum, data, transaction, beforepay, afterpay, status, percent, img_system`) |
| `withdraws` | উইথড্র (`ps, wallet, sum_full, sum, date, status, mult, id_fk_w`) |
| `system_dep` | ডিপোজিট সিস্টেম (`name, min_sum, comm_percent, ps, off, ...`) |
| `system_withdraw` | উইথড্র সিস্টেম (`name, min_sum, comm_percent, comm_rub, off`) |
| `settings` | ১১৩ কলাম — সব গেটওয়ে key, limit, RTP, বোনাস |
| `status` | user status/level (`deposit, bonus, class`) |

### ৩.৩ গেম ও মার্কেটিং
`games` (রাউন্ড লগ: `game, login, sum, win_summa, type`), `history_balances`
`promo`, `dep_promo`, `active_promos` (ডিপোজিট বোনাস %)
`tourniers`, `tournier_table` ( tournament )
`tickets`, `ticket_messages` (সাপোর্ট)
`posts`, `repost`, `user_reposts` (VK repost bonus)
`random_keys`, `results_random` (provably fair)
`messages` (chat)

---

## ৪. Slots aggregator (একমাত্র third-party integration)

`app/Http/Controllers/SlotsController.php`:
```php
$url = "https://int.apiforb2b.com/gamesbycode/{$gameId}.gamecode"
     . "?operator_id={$this->OPERATOR_ID}&language=ru&user_id={$this->user->id}"
     . "&auth_token={$this->user->api_token}&currency=RUB"
     . "&home_url=https://{$_SERVER['HTTP_HOST']}/slots";
```
- `getGames()` → `int.apiforb2b.com/game/icons/...` (thumbnail)।
- `getGameURI()` → agent/game URL।
- `game($gameId,$demo)` → launch URL (demo হলে user_id=0)।
- `callback()` → `Slots\AuthController@initAuth`, `Slots\DebitController`, `Slots\CreditController`, `FeaturesController` — balance/bet/win callback।
- Operator id `settings.b2b_operator_id` / `b2b_yt_operator_id`।
- **Currency hardcoded RUB, language ru**।
- Routes: `/getGames`, `/getUrl`, `/callback`, `/slots`, `/{gameId}`, `/{gameId}-{demo}`।

> Contract §১১-এর সাথে ধারণাগত মিল আছে (token + launch URL + callback), কিন্তু provider এক (ForB2B), RUB, এবং frontend Blade।

---

## ৫. Auth, KYC, উইথড্র

- Auth: Laravel UI (`laravel/ui ^2.5`) session; Socialite Google/Telegram/VK/Yandex; `email_verified_at`।
- **2FA নেই** (keyword false positive)।
- KYC: `Auth\VerificationController` শুধু email verification; **document KYC ABSENT**।
- Withdraw: `WithdrawController@go` → `withdraws` row; admin `/admin/changeWithdraw`; `min_withdraw`, `dep_withdraw`, `min_time_withdraw/max_time_withdraw` settings।
- Deposit: `PaymentController` + `system_dep`; callback routes FreeKassa, Payeer, Qiwi, Rukassa, Exwave, Rubpay, Qpay, Piastrix, LinePay, Paypalych, Prime, Aezapay।
- **bKash/Nagad নেই**; RUB/CIS কেন্দ্রিক।

---

## ৬. Admin, chat, support

- `/admin/{page}/{dop?}` — একটি `AdminController`-এ ৬০+ method: users, payments, withdraws, promos, dep-promos, tourniers, banners, faq, settings, support।
- Chat: `ChatController` (`/chat/get|send|delete|ban|sendsticker`) — real-time (Pusher/websocket)।
- Support tickets: `SupportController` + `tickets/ticket_messages`।
- Tournaments: `Tourniers` + `tournier_table` (score-based)।
- Telegram bot integration (`telegram-bot/api`, `bot/` folder)।

---

## ৭. Contract (18) ম্যাপিং

| Contract § | অবস্থা | মন্তব্য |
|---|---|---|
| §৪ Auth | দুর্বল | session + social; JWT/Sanctum নেই |
| §৫ Wallet | আংশিক | একক balance; `history_balances` ভালো audit |
| §৬ Deposit | আংশিক | বহু CIS gateway; manual proof; BD নেই |
| §৭ Withdraw | আংশিক | admin manual; payout API নেই |
| §৮ KYC | **ABSENT** | শুধু email verify |
| §৯-১১ Games | মাঝারি | ForB2B aggregator + নিজস্ব মিনি-গেম |
| §১২ Sports | ABSENT | — |
| §১৩ CMS | মাঝারি | promo/dep-promo/tournament/chat; VIP নেই |
| §১৪ Admin | মাঝারি | monolithic Blade |
| §১৫ Security | দুর্বল | aggregator callback signature অনিশ্চিত, hardcoded RUB |
| §১৬ i18n | দুর্বল | রুশ; বাংলা নেই |

---

## ৮. লাল পতাকা

| পতাকা | প্রমাণ |
|---|---|
| Laravel 7 EOL | `composer.json` |
| Migrations নেই | ১টি `jobs` migration; schema শুধু SQL dump |
| Hardcoded currency/locale | `currency=RUB`, `language=ru` |
| KYC নেই | শুধু email verification |
| License unverified | কোনো প্রমাণ নেই |
| Fat controller | `AdminController` ৬০+ method |
| Tests নেই | skeleton |
| Slots callback নিরাপত্তা | signature verification কোডে স্পষ্ট নয় |

---

## ৯. কী পোর্ট করব (অগ্রাধিকার)

1. **Mini-game engines** — Crash, Mines, Wheel, x100, Keno, Jackpot, Coin, Dice; provably-fair hash/salt মডেল + house edge settings।
2. **`history_balances` snapshot pattern** — `balance_before/after` সহ ledger (viper-এর ledger-এ এটাই যোগ করা উচিত)।
3. **Tournament + chat + support** — যদি community feature দরকার হয়।
4. **Promo/deposit-bonus % engine** — `dep_promo` + `active_promos`।
5. **VK/Telegram repost bonus** — বাংলাদেশে প্রযোজ্য নয়, বাদ।

> **কোড কপি নয়** — license অজানা; গেম ম্যাথ/স্কিমা নতুন করে লিখতে হবে (PHP 8.2/Laravel 11-এ)।

---

## ১০. স্কোর

| ক্ষেত্র | ওজন | স্কোর | ওজনযুক্ত |
|---|---:|---:|---:|
| Auth + session | ৮ | ২.৫ | ৪.০ |
| Wallet + ledger | ১২ | ৩.০ | ৭.২ |
| Deposit | ১০ | ২.৫ | ৫.০ |
| Withdraw + payout | ১০ | ৩.০ | ৬.০ |
| KYC | ৬ | ২.০ | ২.৪ |
| Game launch | ১২ | ৩.৫ | ৮.৪ |
| Admin | ৮ | ৩.০ | ৪.৮ |
| CMS | ৮ | ৩.৫ | ৫.৬ |
| API quality | ৬ | ১.৫ | ১.৮ |
| Queue/cron | ৬ | ৩.০ | ৩.৬ |
| Tests | ৪ | ০.৫ | ০.৪ |
| Code structure | ৬ | ১.৫ | ১.৮ |
| i18n | ৪ | ২.০ | ১.৬ |
| **মোট** | **১০০** | | **৫২.৬** |

**রায়:** base নয়। কিন্তু **instant mini-game + provably-fair + balance history**-র সেরা রেফারেন্স।
