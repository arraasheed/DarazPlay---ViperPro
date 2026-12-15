# ০৩ — HOE (hoe / html) — সম্পূর্ণ আর্কিটেকচার রিপোর্ট

> **স্ট্যাটাস:** ছোট কিন্তু বাস্তব **live sportsbook** আছে — base নয়, **sportsbook রেফারেন্স**।
> **রুট:** `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\hoe\html`
> **অটো-ইনভেন্টরি:** `hoe.json` / `hoe.md`
> **DB dump:** `..\hoe.sql` (৩০ টেবিল) — ইনভেন্টরি `html/`-এর ভেতরে খোঁজেনি, তাই SQL tables = 0 দেখিয়েছে।

---

## ১. এক নজরে

| বিষয় | মান | প্রমাণ |
|---|---|---|
| Framework | Laravel `^8.75` | `composer.json` |
| PHP | `^7.3\|^8.0` | `composer.json` |
| ফাইল স্ক্যান | 176 (PHP 151) | ইনভেন্টরি |
| Routes | 91 | ইনভেন্টরি |
| Controllers | **৭টি** (fat controllers) | ইনভেন্টরি |
| Models | 30 | ইনভেন্টরি |
| Migrations | ৪ (শুধু Laravel skeleton) | ইনভেন্টরি |
| SQL dump | ৩০ টেবিল | `hoe.sql` |
| Frontend | Blade + jQuery/AJAX (`resources/views/pages/*`) | routes + views |
| Admin | Blade + DataTables | `AdminController` |
| Auth | session + Sanctum + Google 2FA | `AuthController`, `Helpers/TwoFactorGoogle.php` |
| Currency | **RUB hardcoded** (slot callback-এ) | `SlotsController@callback` |
| Sportsbook | **আসল** (TBS2 `tbs2api.dark-a.com`) | `PageController@sport` |
| License | **UNKNOWN** | কোনো LICENSE নেই |
| Tests | skeleton only | `tests/*ExampleTest` |

---

## ২. কোডের গঠন ও দায়িত্ব

| Controller | লাইন-ভার | কাজ |
|---|---|---|
| `AdminController` | বিশাল (৭০+ method) | users, banners, bots, ranks, codes, faq, slots, systems, withdraws, verifications, wallets, payments |
| `ApiController` | মাঝারি | AJAX: scratch, tournament, competition, referral, promo code, KYC submit, 2FA, password, avatar, daily bonus |
| `AuthController` | ছোট | login (2FA), register, refresh, logout, VK, recovery |
| `PageController` | মাঝারি | home, slots list, game launch, **sport**, tournament, competition, history, bonus, referrals, ranks, static pages |
| `PayController` | মাঝারি | deposit/withdraw, systems, callbacks (freekassa/qiwi/yoomoney/xmpay/ezmerch/enot), telegram notify |
| `SlotsController` | ছোট | TBS2 slots list parse, history, **callback** (`getBalance`, `writeBet`), close |
| `Controller` (base) | বিশাল | helper: level/VIP, rakeback/cashback, ref %, wager, exp, session, curl, emit |

**গঠন:** কোনো service/repository layer নেই; ব্যবসায়িক লজিক controller + base helper-এ। এটা maintainability-তে দুর্বল, কিন্তু ছোট হওয়ায় পড়া সহজ।

---

## ৩. ডেটাবেস (৩০ টেবিল)

### ৩.১ ইউজার ও ব্যালান্স
`users` (৩০ কলাম):
`unique, user_id (telegram), avatar, username, email, password, sendmoney, is_admin, is_ban, is_streamer, balance, rakeback, cashback, exp, bets_amount, ref_used, ref_invite, ref_earned, ref_available, scratch_attempts, twofactor_enable, twofactor_token, need_verification, auth_from, ...`

> **গুরুত্বপূর্ণ:** ব্যালান্স **একটাই** — `users.balance`। আলাদা withdrawal/bonus balance নেই। `wallets` টেবিলটি ইউজার-লেজার নয়; এটি **পেআউট ই-ওয়ালেট অ্যাকাউন্ট** (system-ভিত্তিক):
> `wallets (id, type, wallet, password, token, p2p, status)`।

### ৩.২ পেমেন্ট
| টেবিল | কাজ |
|---|---|
| `payments` | ডিপোজিট (`user_id, system_id, codes_id, amount, token, fake, status`) |
| `withdraw` | উইথড্র (`user_id, system_id, wallet, amount, reason, status`) |
| `systems` | গেটওয়ে কনফিগ (`type, api, lower, title, min, max, com, position, status`) |
| `details` | ম্যানুয়াল অ্যাডজাস্টমেন্ট |
| `profit` | হাউস লাভ |

### ৩.৩ গেম ও বাজি
| টেবিল | কাজ |
|---|---|
| `slots` | TBS2 গেম ক্যাটালগ (`type` JSON flags, `slot_code`, `lower`, `url`, `image`, `status`) |
| `games` | রাউন্ড লগ (`slots_id, round_id, user_id, session_id, amount, multiplier, win, winLose`) |
| `live` | লাইভ উইন ফিড (`type, user_id, other_id, bet, win`) |
| `wager` | wagering (`amount, multiplier, remained, status`) |
| `categories` | গেম ক্যাটাগরি |

### ৩.৪ KYC ও নিরাপত্তা
`verification` (১৩ কলাম): `user_id, front_photo, reverse_photo, name, surname, birthday, gender, country, city, status`।
`bindEmail`, `confirmations`, `recovery`, `sessions`।

### ৩.৫ মার্কেটিং
`codes`, `codes_history`, `give_codes` (প্রোমো), `ranks`, `ranks_history` (লয়্যালটি), `tournament`, `competition`, `scratch`, `banners`, `faq`, `bots`, `ref_history`, `config` (৩৯ কলাম)।

---

## ৪. Auth, KYC, 2FA

- `POST /login` → `AuthController@login`; 2FA চালু থাকলে `loginTwofactor`।
- 2FA: `app/Helpers/TwoFactorGoogle.php` (Google Authenticator)।
- `POST /register`, `/refresh`, `/logout`, password recovery (`/recovery/{code}`)।
- session-based (Blade); Sanctum টোকেনও আছে (`personal_access_tokens`)।
- **KYC বাস্তব:** `ApiController@sendVerification` —
  - `documentFront`, `documentBack` (jpeg/jpg/png), প্রতি ফাইল ≤ 5 MB (5000 KB)
  - নাম, পদবি, জন্মতারিখ, লিঙ্গ, দেশ, শহর
  - `uploads/verification/`-এ র্যান্ডম নামে সেভ
  - `verification.status = 0` pending
  - admin `verificationChange`: approve (`status=1`) বা reject (record delete)
- **সীমাবদ্ধতা:** selfie নেই, NID number আলাদা ফিল্ড নেই, encryption নেই, reject reason নেই (শুধু delete), duplicate pending check আছে।

---

## ৫. স্পোর্টসবুক — এই প্রজেক্টের মূল সম্পদ

### ৫.১ রাউট ও ভিউ
```
GET /sport  → PageController@sport  → view('pages.sport', compact('url'))
```
`resources/views/pages/sport.blade.php` — iframe/URL রেন্ডার।

### ৫.২ TBS2 API কল (হুবহু)
`app/Http/Controllers/PageController.php`:
```php
curl_setopt($ch, CURLOPT_URL, 'https://tbs2api.dark-a.com/API/openGame/');
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
  'cmd'      => 'openGame',
  'hall'     => $this->config->slots_hall_id,
  'domain'   => 'https://' . $this->config->domain . '/',
  'exitUrl'  => 'https://' . $this->config->domain . '/api/slots/close',
  'language' => 'ru',
  'continent'=> 'eur',
  'key'      => $this->config->slots_hall_key,
  'login'    => $this->user->unique,
  'gameId'   => $sport->slot_code,
  'demo'     => 0,
]));
```

### ৫.৩ স্পোর্ট গেম ক্যাটালগ
- `slots` টেবিলে `url = 'sport_betting.sportbet'` (desktop) / `'sport_betting.sportbetmobile'` (mobile) — `Slots::where(['url' => ...])->first()`।
- `slot_code` = TBS2 গেম id।
- `Slots::parseSlots()` TBS2 `gamesList` থেকে সব গেম এনে `slots`-এ sync করে (cdn URL সহ)।

### ৫.৪ ব্যালান্স ও বাজি callback
`SlotsController@callback` (POST `/slots/callback`, একই endpoint sports + slots):
- `cmd=getBalance` → `{status, login, balance, currency:"RUB"}`
- `cmd=writeBet` → bet/win/winLose যাচাই, `users.balance += winLose`, `games` রাউন্ড লগ, `live` ফিড, `profit`, referral, tournament point, level/VIP, wager।
- `slotsSignCallback($data,$key)` = `sha256(implode(':', ksort($data)+key))` — **তবে callback-এ signature যাচাই করা হয় না** (শুধু helper আছে)।

### ৫.৫ Admin RTP/limit
`AdminController@tbs2Save($rtp,$min_bet,$max_bet)` → TBS2 `changeHallConfig` (`hall`, `key`, `rtp`, `egt_jp`, `bet_min`, `bet_max`)।

> **আমাদের জন্য:** sportsbook নিজের গেম ইঞ্জিন নয় — third-party hall। আমাদের backend-এ `SportsbookProvider` interface হিসেবে এটাই পোর্ট করা উচিত (TBS2 বা সমমানের aggregator)। `config.slots_hall_id/key` → env/DB।

---

## ৬. ডিপোজিট / উইথড্র

- গেটওয়ে: FreeKassa, Qiwi, YooMoney, XMPay, Ezmerch, Enot, Piastrix ইত্যাদি (রাশিয়ান/CIS)।
- `systems` টেবিলে per-system `min/max/com/api`।
- `PayController@deposit/createPay` + callback routes (`/deposit/result*`, `/freekassa`, `/qiwi`, ...)।
- `payments.token` দিয়ে ট্র্যাকিং; `fake=1` অ্যাডমিন ম্যানুয়াল ডিপোজিট।
- উইথড্র: `PayController@createWithdraw` → `withdraw` row (status), admin `withdrawsAjax/{status}` + `withdrawChangeStatus`.
- **bKash/Nagad নেই**; Telegram notify আছে।
- **Idempotency:** token/status চেক আছে, DB unique নেই।

---

## ৭. বোনাস, লয়্যালটি, রেফারেল

- **প্রোমো কোড:** `codes` (type, bonus, wager, need_deposit, limit) + `give_codes` + `codes_history`।
- **র্যাঙ্ক:** `ranks` (`bets, deposit, reward, bonus`) + `ranks_history`; `Controller::checkUserLvlAndVip`।
- **রেফারেল:** `ref_history`; `ref_used/ref_invite/ref_earned/ref_available`; `min_referrals_withdraw` config।
- **টুর্নামেন্ট/কম্পিটিশন:** `tournament`, `competition` (points), `bots` (fake leaderboard)।
- **Scratch card:** `scratch`, `scratch_attempts`।
- **Daily bonus:** `EverydayBonusPickup`।
- **Rakeback/cashback:** `users.rakeback/cashback` + helper।

---

## ৮. Contract (18) ম্যাপিং

| Contract § | অবস্থা | মন্তব্য |
|---|---|---|
| §৪ Auth | আংশিক | session-first; API token আছে কিন্তু SPA নয় |
| §৫ Wallet | **FAIL** | একক `users.balance`; multi-balance/ledger নেই |
| §৬ Deposit | আংশিক | বহু gateway, কিন্তু BD নেই; manual token flow ভালো |
| §৭ Withdraw | আংশিক | manual + admin; payout API নেই |
| §৮ KYC | **ভালো** | front/back doc, 5MB, admin review; selfie/reason নেই |
| §৯-১১ Games | **ভালো** | TBS2 launch + balance/bet callback — পোর্টযোগ্য |
| §১২ Sports | **আছে** | একমাত্র প্রকৃত sportsbook implementation |
| §১৩ CMS | মাঝারি | promo/rank/tournament/scratch; VIP আলাদা নেই |
| §১৪ Admin | মাঝারি | Blade+DataTables; Filament নয় |
| §১৫ Security | দুর্বল | signature verify নেই, 2FA আছে, hardcoded domain |
| §১৬ i18n | দুর্বল | রুশ-কেন্দ্রিক; বাংলা নেই |

---

## ৯. লাল পতাকা

| পতাকা | প্রমাণ |
|---|---|
| Domain hardcoded | `tbs2api.dark-a.com` (PageController, Slots model, AdminController) |
| Currency hardcoded | `"currency" => "RUB"` in slot callback |
| Migrations নেই | ৪টি skeleton migration; schema শুধু `hoe.sql` |
| Fat controllers | AdminController ৭০+ method |
| signature verify নেই | `slotsSignCallback` defined but unused |
| License unverified | কোনো প্রমাণ নেই |
| Encoding | ফাইলগুলো cp1251/UTF-8 মিশ্র — বাংলা আউটপুটে `?` দেখায় |
| PHP 8.0 ceiling | Laravel 8.75 |
| Tests নেই | skeleton only |

---

## ১০. কী পোর্ট করব (অগ্রাধিকার)

1. **TBS2 sportsbook client** — `openGame` + `changeHallConfig` + `getBalance/writeBet` callback; আমাদের provider interface-এ মুড়ে দিতে হবে।
2. **Sports/slots unified callback contract** — `cmd`-ভিত্তিক JSON; idempotency (`tradeId` unique) যোগ করে।
3. **KYC document flow** — দুই-পাশের ছবি, 5MB, status pending/approved/rejected + reject reason যোগ।
4. **Promo code engine** — `codes` + `give_codes` + deposit requirement + wager।
5. **Rank/level progression** — bet/deposit-ভিত্তিক reward।
6. **Manual deposit proof + admin approve** — `payments.token` মডেল।

> **সরাসরি কোড কপি নয়** — license অজানা; শুধু flow/API contract নকল করে নতুন করে লিখতে হবে।

---

## ১১. স্কোর

| ক্ষেত্র | ওজন | স্কোর | ওজনযুক্ত |
|---|---:|---:|---:|
| Auth + session | ৮ | ৩.০ | ৪.৮ |
| Wallet + ledger | ১২ | ৩.৫ | ৮.৪ |
| Deposit | ১০ | ৩.০ | ৬.০ |
| Withdraw + payout | ১০ | ৩.৫ | ৭.০ |
| KYC | ৬ | ৩.০ | ৩.৬ |
| Game launch | ১২ | ৪.০ | ৯.৬ |
| Admin | ৮ | ৩.০ | ৪.৮ |
| CMS | ৮ | ৩.৫ | ৫.৬ |
| API quality | ৬ | ১.৫ | ১.৮ |
| Queue/cron | ৬ | ২.৫ | ৩.০ |
| Tests | ৪ | ০.৫ | ০.৪ |
| Code structure | ৬ | ১.৫ | ১.৮ |
| i18n | ৪ | ২.০ | ১.৬ |
| **মোট** | **১০০** | | **৫৮.৪** |

**রায়:** base নয় (single balance, no ledger, Blade-only, RUB)। কিন্তু **sportsbook + KYC + promo**-র সেরা রেফারেন্স।
