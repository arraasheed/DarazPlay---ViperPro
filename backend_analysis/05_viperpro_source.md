# ০৫ — ViperPro (স্টক সোর্স, `ViperPro_Casino/codigo fonte`) — আর্কিটেকচার ও ডিফ

> **স্ট্যাটাস:** লোকাল প্রজেক্টের **পূর্বসূরি** — base নয় (লোকাল superset)।
> **রুট:** `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\Viper_Pro_Download_12-12-26\ViperPro_Casino\codigo fonte`
> **অটো-ইনভেন্টরি:** `viperpro-source.json` / `viperpro-source.md`
> **তুলনা:** `01_viperpro_recommended.md` (লোকাল) + node diff (migrations/models/routes)।

---

## ১. এক নজরে

| বিষয় | মান | প্রমাণ |
|---|---|---|
| Framework | Laravel `^10.10` | `composer.json` |
| PHP | `^8.1` | `composer.json` |
| Routes | **72** | ইনভেন্টরি |
| Controllers | **৬৮** (অনেক private game controller) | ইনভেন্টরি |
| Models | **39** | ইনভেন্টরি |
| Migrations | **51** | ইনভেন্টরি |
| Admin | Filament 3 | `app/Filament` |
| Auth | JWT + Sanctum | `routes/groups/api/auth/auth.php` |
| `.env` | `APP_NAME=ViperPRO`, `APP_URL=https://viperpro.cloud` | `.env` |
| License | **UNKNOWN** (কমার্শিয়াল ডাউনলোড, প্রমাণ নেই) | — |

> এটি লোকাল `viperpro`-এর চেয়ে **ছোট/পুরোনো** সংস্করণ: ১৭টি migration, ৩টি model, ৫টি route কম; গেটওয়ে ও provider ভিন্ন।

---

## ২. স্টকে যা আছে

### ২.১ একই core
- একই JWT auth, একই wallet মডেল, একই Filament admin, একই `Core` helper, একই ১১টি provider trait (Evergame/PlayGaming/VenixCG ছাড়া কিছু কম)।
- একই SPA (Vue 3 + Vite) — `resources/js/Pages/{ApiData,Auth,Cassino,Gateway,Home,Landing,Profile,Sport,Terms}`।
- **Sport পৃষ্ঠা (১১টি) স্টকেও আছে** — `widgets.api-sports.io` third-party widget, আসল sportsbook নয়।
- Private game controllers: `BikiniparadiseController`, `FortunemouseController`, `FortuneoxController`, `FortunepandaController`, `FortunerabbitController`, `FortunetigerController`, `HoodvswoolfController`, `JackfrostController`, `PhoenixrisesController`, `QueenofbountyController`, `SongkranpartyController`, `TreasuresofaztecController` + bonus/demo/icons/lose/win ভ্যারিয়েন্ট — Pragmatic-স্টাইল **ক্লোন**।

### ২.২ গেটওয়ে (স্টক)
```
POST /api/suitpay/qrcode-pix
POST /api/suitpay/consult-status-transaction
GET  /suitpay/withdrawal/{id}
GET  /suitpay/cancelwithdrawal/{id}
POST /suitpay/callback
POST /api/bspay/qrcode-pix
POST /bspay/consult-status-transaction
GET  /bspay/withdrawal/{id}
GET  /bspay/cancelwithdrawal/{id}
POST /bspay/callback
POST /stripe/session
POST /stripe/publickey
POST /webhooks/stripe
```
- `SuitPayController`, `BsPayController`, `StripeController`, `StripeService`।
- **DigitoPay/SharkPay নেই** (লোকালে যোগ হয়েছে)।

### ২.৩ যেগুলো লোকালে সরানো হয়েছে
`/loadinggame`, `/stripe/*`, `/suitpay/*`, `/bspay/*` — অর্থাৎ স্টকের ব্রাজিল গেটওয়ে + private game launch বাদ দিয়ে লোকালে Pix (DigitoPay/SharkPay) + provider-first মডেল বসানো হয়েছে।

---

## ৩. ডিফ (লোকাল বনাম স্টক)

### ৩.১ Migrations — ১৭টি শুধু লোকালে
```
2023_10_07_183919_create_game_exclusives_table.php
2024_03_01_172613_add_evergame_to_games_keys_table.php
2024_03_03_201700_add_venixkey_to_games_keys_table.php
2024_03_08_201557_add_play_gaming_to_games_keys_table.php
2024_03_21_154342_add_headerbody_to_custom_layouts_table.php
2024_03_21_223739_add_sharkpay_to_gateways_table.php
2024_03_21_230017_add_reference_to_transactions_table.php
2024_03_24_125025_add_rollver_protection_to_settings_table.php
2024_03_24_134101_add_accept_bonus_to_transactions_table.php
2024_03_24_172243_add_receita_to_affiliate_histories_table.php
2024_03_25_231103_add_mercado_pago_column_to_gateways_table.php
2024_03_26_161932_add_baseline_column_to_settings_table.php
2024_03_26_234226_add_playigaming_column_to_games_key_table.php
2024_03_31_124211_add_digitopay_to_settings_table.php
2024_08_05_170433_create_reports_table.php
2025_01_15_134307_create_jobs_table.php
2026_06_15_071431_add_withdrawal_phone_to_users_table.php
```
স্টকে **শূন্য** migration শুধু লোকালে আছে — অর্থাৎ লোকাল DB schema এগিয়ে।

### ৩.২ Models — ৩টি শুধু লোকালে
`DigitoPayPayment`, `GGRGames`, `Report`।
(স্টকে `GGRGames` নেই; বাকি ৩৯টি মডেল দুটোতেই আছে।)

### ৩.৩ Routes — ১৯টি শুধু লোকালে
```
POST /api/bind-withdrawal-phone
POST /api/send-whatsapp-otp
POST /api/send-email-otp
POST /api/verify-email-otp
POST /api/digitopay/qrcode-pix
POST /api/digitopay/consult-status-transaction
POST /digitopay/callback
GET  /digitopay/withdrawal/{id}/{action}
GET  /digitopay/cancelwithdrawal/{id}/{action}
POST /api/sharkpay/qrcode-pix
POST /api/sharkpay/consult-status-transaction
POST /sharkpay/callback
GET  /sharkpay/withdrawal/{id}/{action}
GET  /sharkpay/cancelwithdrawal/{id}/{action}
POST /ever
POST /playgaming
POST /venixcg/webhook
ANY  /vgames/{token}/{action}
ANY  /webservice/event/{action}
```

### ৩.৪ Routes — ১৪টি শুধু স্টকে
```
POST /api/suitpay/qrcode-pix
POST /api/suitpay/consult-status-transaction
POST /suitpay/callback
GET  /suitpay/withdrawal/{id}
GET  /suitpay/cancelwithdrawal/{id}
POST /api/bspay/qrcode-pix
POST /bspay/consult-status-transaction
POST /bspay/callback
GET  /bspay/withdrawal/{id}
GET  /bspay/cancelwithdrawal/{id}
POST /stripe/session
POST /stripe/publickey
POST /webhooks/stripe
GET  /loadinggame
```

### ৩.৫ Controllers — ভিন্ন দিক
| স্টক | লোকাল |
|---|---|
| `StripeController`, `BsPayController`, `SuitPayController` | `DigitoPayController`, `SharkPayController` |
| ১৩টি private Pragmatic-ক্লোন controller | শুধু `Fortune_Gems_2Controller` |
| `VerificationController` নেই | আছে (OTP/bind) |
| `SalsaController`, `SlotegratorController`, `VibraController` | একই + provider webhook বেশি |

> **মানে:** লোকালে private গেম কমিয়ে **আসল provider + KYC + Pix**-এ বিনিয়োগ করা হয়েছে। আমাদের contract-এর দিক থেকে এটি সঠিক দিক।

---

## ৪. স্টকের ঝুঁকি

| ঝুঁকি | প্রমাণ |
|---|---|
| Private game clone | Pragmatic-নামের গেম কন্ট্রোলার/অ্যাসেট — copyright ঝুঁকি |
| SuitPay/BsPay (ব্রাজিল) | আমাদের প্রেক্ষাপটে অপ্রযোজ্য |
| License unverified | কমার্শিয়াল প্যাকেজ, কোনো LICENSE ফাইল নেই |
| একই wallet limitations | multi-balance কিন্তু ledger snapshot নেই |
| Sports stub | `Sport*Event` শুধু |
| Tests নেই | skeleton |

---

## ৫. কেন লোকালকেই base করা হচ্ছে

1. **Superset:** ১৭ migration + ৩ model + ১৯ route বেশি — সবই আমাদের দরকারি (KYC, Pix, provider webhook)।
2. **নতুন provider:** Evergame, PlayGaming, VenixCG, Venix — গেম লঞ্চ কভারেজ বেশি।
3. **Private clone বাদ:** copyright ঝুঁকি কম।
4. **একই কোডবেস:** স্টক থেকে migrate করা সহজ; DB শুধু `migrate` চালালেই আপডেট।
5. **লোকালে ইতিমধ্যে পরীক্ষিত:** লগইন `arabir` / withdraw flow ৩ ভিউপোর্টে যাচাই করা হয়েছে।

---

## ৬. স্কোর

| ক্ষেত্র | ওজন | স্কোর | ওজনযুক্ত |
|---|---:|---:|---:|
| Auth + session | ৮ | ৪.৫ | ৭.২ |
| Wallet + ledger | ১২ | ৪.০ | ৯.৬ |
| Deposit | ১০ | ২.৫ | ৫.০ |
| Withdraw + payout | ১০ | ৩.৫ | ৭.০ |
| KYC | ৬ | ১.৫ | ১.৮ |
| Game launch | ১২ | ৫.০ | ১২.০ |
| Admin | ৮ | ৪.৫ | ৭.২ |
| CMS | ৮ | ৪.০ | ৬.৪ |
| API quality | ৬ | ৪.০ | ৪.৮ |
| Queue/cron | ৬ | ৩.৫ | ৪.২ |
| Tests | ৪ | ১.০ | ০.৮ |
| Code structure | ৬ | ৪.০ | ৪.৮ |
| i18n | ৪ | ৩.৫ | ২.৮ |
| **মোট** | **১০০** | | **৭৩.৬** |

**রায়:** লোকাল সংস্করণের চেয়ে পিছিয়ে; base নয়। তবে **diff বোঝার ও license/upstream tracking-এর জন্য** রেখে দিতে হবে।
