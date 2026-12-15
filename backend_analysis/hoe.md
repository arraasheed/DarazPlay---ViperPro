# Backend inventory — hoe

- Generated: 2026-12-12T01:20:11.517Z
- Root: `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\hoe\html`
- Framework: **Laravel ^8.75**
- PHP: `^7.3|^8.0`
- Files scanned: 176 (PHP 151)
- Routes: 91 · Controllers: 7 · Models: 30 · Migrations: 4 · SQL tables: 0

## Composer
```json
{
  "name": "laravel/laravel",
  "description": "The Laravel Framework.",
  "require": {
    "php": "^7.3|^8.0",
    "fruitcake/laravel-cors": "^2.0",
    "guzzlehttp/guzzle": "^7.0.1",
    "iexbase/tron-api": "^4.0",
    "intervention/image": "^2.7",
    "jenssegers/agent": "^2.6",
    "laravel-notification-channels/telegram": "^2.1",
    "laravel/framework": "^8.75",
    "laravel/sanctum": "^2.11",
    "laravel/tinker": "^2.5",
    "predis/predis": "^2.0",
    "yajra/laravel-datatables-oracle": "~9.0"
  },
  "requireDev": {
    "facade/ignition": "^2.5",
    "fakerphp/faker": "^1.9.1",
    "laravel/sail": "^1.0.1",
    "mockery/mockery": "^1.4.4",
    "nunomaduro/collision": "^5.10",
    "phpunit/phpunit": "^9.5.10"
  }
}
```

## Feature evidence (keyword scan — verify manually)

| Feature | Files | Sample evidence |
|---|---:|---|
| auth | 51 | `app/Console/Kernel.php`, `app/Exceptions/Handler.php`, `app/Http/Controllers/AdminController.php` |
| jwt | 0 | — |
| sanctum | 8 | `app/Http/Kernel.php`, `app/Models/User.php`, `bootstrap/cache/packages.php` |
| twofa | 17 | `app/Helpers/TwoFactorGoogle.php`, `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php` |
| wallet | 19 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/AuthController.php` |
| ledger | 1 | `app/Http/Controllers/AdminController.php` |
| deposit | 18 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/Controller.php` |
| withdraw | 18 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/Controller.php` |
| kyc | 27 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/countries.json` |
| bonus | 30 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/Controller.php` |
| affiliate | 14 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/AuthController.php` |
| vip | 0 | — |
| mission | 3 | `resources/views/pages/license.blade.php`, `resources/views/pages/walletDeposit.blade.php`, `resources/views/pages/walletWithdraw.blade.php` |
| spin | 2 | `app/Http/Controllers/AdminController.php`, `resources/views/admin/index.blade.php` |
| sports | 6 | `app/Http/Controllers/PageController.php`, `config/mail.php`, `config/session.php` |
| livecasino | 1 | `resources/views/pages/license.blade.php` |
| gameLaunch | 35 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/AuthController.php` |
| providers | 16 | `app/Http/Controllers/PageController.php`, `app/Http/Middleware/Authenticate.php`, `app/Http/Middleware/RedirectIfAuthenticated.php` |
| gateway | 15 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/Controller.php` |
| pix | 0 | — |
| crypto | 5 | `app/Helpers/TwoFactorGoogle.php`, `composer.json`, `resources/views/pages/bonus.blade.php` |
| webhook | 12 | `app/Exceptions/Handler.php`, `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/Controller.php` |
| queue | 1 | `config/app.php` |
| scheduler | 2 | `app/Console/Kernel.php`, `bot/app.js` |
| admin | 25 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/Controller.php`, `app/Http/Controllers/PageController.php` |
| cms | 45 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/AuthController.php` |
| tournament | 23 | `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/Controller.php`, `app/Http/Controllers/PageController.php` |
| chatbot | 57 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ApiController.php`, `app/Http/Controllers/AuthController.php` |
| i18n | 10 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/Controller.php`, `app/Http/Controllers/PageController.php` |
| bengali | 1 | `app/Http/Controllers/countries.json` |

## Routes (91)

| Method | Path | File:Line |
|---|---|---|
| GET | `/` | routes/web.php:151 |
| POST | `/activate` | routes/web.php:135 |
| GET | `/aml` | routes/web.php:14 |
| GET | `/ban` | routes/web.php:8 |
| GET | `/ban/{id}/{type}` | routes/web.php:179 |
| GET | `/banners` | routes/web.php:162 |
| POST | `/bannersAjax` | routes/web.php:253 |
| POST | `/bindEmail` | routes/web.php:84 |
| GET | `/bindEmail/{code}` | routes/web.php:39 |
| GET | `/bots` | routes/web.php:153 |
| POST | `/botsAjax` | routes/web.php:182 |
| POST | `/callback` | routes/web.php:109 |
| POST | `/cancel` | routes/web.php:131 |
| POST | `/change` | routes/web.php:246 |
| POST | `/changePassword` | routes/web.php:86 |
| POST | `/check` | routes/web.php:113 |
| POST | `/claim` | routes/web.php:77 |
| GET | `/close` | routes/web.php:108 |
| GET | `/codes` | routes/web.php:155 |
| POST | `/codesAjax` | routes/web.php:195 |
| GET | `/competition` | routes/web.php:20 |
| GET | `/confirmation/{code}` | routes/web.php:43 |
| POST | `/create` | routes/web.php:130 |
| GET | `/delete/{id}` | routes/web.php:257 |
| GET | `/deposit` | routes/web.php:34 |
| POST | `/disable` | routes/web.php:91 |
| POST | `/enable` | routes/web.php:90 |
| POST | `/enot` | routes/web.php:124 |
| POST | `/enter` | routes/web.php:114 |
| POST | `/ezmerch` | routes/web.php:125 |
| GET | `/faq` | routes/web.php:156 |
| POST | `/faqAjax` | routes/web.php:211 |
| POST | `/freekassa` | routes/web.php:121 |
| GET | `/game/{lower}/{type}` | routes/web.php:21 |
| POST | `/generate` | routes/web.php:89 |
| POST | `/get` | routes/web.php:177 |
| POST | `/getBalance/{system}` | routes/web.php:173 |
| POST | `/giveCodesAjax` | routes/web.php:196 |
| GET | `/history` | routes/web.php:139 |
| POST | `/json` | routes/web.php:165 |
| GET | `/license` | routes/web.php:12 |
| POST | `/login` | routes/web.php:57 |
| GET | `/logout` | routes/web.php:38 |
| POST | `/new` | routes/web.php:258 |
| POST | `/onetime` | routes/web.php:145 |
| POST | `/parse` | routes/web.php:105 |
| POST | `/payments` | routes/web.php:169 |
| GET | `/payments` | routes/web.php:161 |
| POST | `/paymentsAjax` | routes/web.php:251 |
| POST | `/pickup` | routes/web.php:144 |
| GET | `/position/{id}/{position}` | routes/web.php:256 |
| GET | `/privacy` | routes/web.php:13 |
| POST | `/qiwi` | routes/web.php:120 |
| GET | `/ranks` | routes/web.php:154 |
| POST | `/ranksAjax` | routes/web.php:190 |
| GET | `/recovery/{code}` | routes/web.php:42 |
| GET | `/referrals` | routes/web.php:28 |
| POST | `/refresh` | routes/web.php:56 |
| POST | `/register` | routes/web.php:58 |
| GET | `/responsibility` | routes/web.php:16 |
| POST | `/save` | routes/web.php:259 |
| GET | `/scratch` | routes/web.php:31 |
| POST | `/scratch` | routes/web.php:60 |
| POST | `/send` | routes/web.php:205 |
| POST | `/sendBalance` | routes/web.php:249 |
| GET | `/settings` | routes/web.php:27 |
| GET | `/slots` | routes/web.php:157 |
| POST | `/slotsAjax` | routes/web.php:219 |
| GET | `/sport` | routes/web.php:11 |
| GET | `/status/{id}/{status}` | routes/web.php:199 |
| GET | `/status/{id}/{type}` | routes/web.php:255 |
| POST | `/submit` | routes/web.php:101 |
| GET | `/support` | routes/web.php:17 |
| GET | `/systems` | routes/web.php:158 |
| POST | `/systemsAjax` | routes/web.php:233 |
| GET | `/table` | routes/web.php:67 |
| GET | `/tos` | routes/web.php:15 |
| GET | `/tournament` | routes/web.php:19 |
| POST | `/twofactor` | routes/web.php:81 |
| POST | `/uploadAvatar` | routes/web.php:85 |
| GET | `/users` | routes/web.php:152 |
| POST | `/users` | routes/web.php:170 |
| POST | `/usersAjax` | routes/web.php:175 |
| GET | `/verifications` | routes/web.php:160 |
| POST | `/verificationsAjax` | routes/web.php:244 |
| GET | `/vkontakte` | routes/web.php:23 |
| GET | `/withdraw` | routes/web.php:35 |
| GET | `/withdraws` | routes/web.php:159 |
| POST | `/withdrawsAjax/{status}` | routes/web.php:239 |
| POST | `/xmpay` | routes/web.php:123 |
| POST | `/yoomoney` | routes/web.php:122 |

## Controllers (7)

| Class | Methods | File |
|---|---|---|
| AdminController | index, statsJson, chartUsers, chartPayments, getBalance, curlEzmerch, bots, bannerNew, bannerSave, bannersAjax, bannerDelete, bannerChangePosition, getLastBannerPosition, banners, botsAjax, botDelete, botChangeStatus, users, usersAjax, ranks, ranksAjax, botNew, botSave, userBan, userGet, userSave, ranksSave, codes, codesAjax, giveCodesAjax, codesSave, newCodes, sendPublicCodes, sendCodes, promocodeUserMessageSend, promocodeMessageSend, promocodeMessageToBotSend, codesDelete, codesStatus, faq, faqAjax, faqSave, newFaq, faqDelete, faqStatus, slots, slotsAjax, slotStatus, slotSave, config, configSave, systems, systemsAjax, systemChangeStatus, systemSave, withdraws, withdrawsAjax, withdrawChangeStatus, getWithdrawDetails, verifications, verificationsAjax, verificationChange, sendBalance, wallets, walletsAjax, getQiwiBalance, walletDelete, walletChangeStatus, walletNew, walletSave, payments, paymentsAjax, slotsConfigSave, giveCodesChangeStatus, tbs2Save | `app/Http/Controllers/AdminController.php` |
| ApiController | scratch, getScratchAmount, claimRepostReward, TournamentTable, CompetitionTable, getCompetitionReward, getTournamentReward, ReferralsUsersTable, ReferralsHistoryTable, enterPromocode, sendVerification, rankClaimReward, twoFactorEnter, twoFactorDisable, twoFactorEnable, twoFactorGenerate, changePassword, uploadAvatar, completeBindEmail, bindEmail, EverydayBonusPickup, ReferralsActivate, ReferralsPickup | `app/Http/Controllers/ApiController.php` |
| AuthController | refresh, loginTwofactor, recoverySend, recoverySubmit, login, register, vkontakte, logout | `app/Http/Controllers/AuthController.php` |
| Controller | addTournamentPoints, getBanners, loadLive, hideLiveName, hideStars, paginate, AdditionalMetaUpdate, emit, getUserRank, getBonusLvls, getMyLvl, getLvlWithExp, getUserLvL, getUserRakebackPercent, getUserCashbackPercent, getUserRefPercent, checkUserLvlAndVip, frontNotify, getUserIP, needTwoFactorCode, needUserTwoFactorCode, initSession, ipInfo, countries, groupVkontakteCheckRepost, groupVkontakteIsMember, curl, groupTelegramIsMember, getUserPayments, execWager, sendReferralMoney, checkVkontakteRepostBonus | `app/Http/Controllers/Controller.php` |
| PageController | index, scratch, getLastScratch, confirmation, tournament, getTournamentPlace, competition, getCompetitionPlace, history, sport, game, recovery, bonus, referrals, ranks, responsibility, tos, privacy, aml, license, settings, support | `app/Http/Controllers/PageController.php` |
| PayController | sendTransfer, deposit, withdraw, firstSystem, history, createWithdraw, cancelWithdraw, createPay, resultPayEzmerch, checkPromocode, resultPay, generateEmail, ru2lat, prependTelegramPayMessageAlert, prependTelegramWithdrawMessageAlert, validatetWallet, validatePhone, startsWith, telegramAdminNotify | `app/Http/Controllers/PayController.php` |
| SlotsController | parse, getSlotsHistory, getSlotWithPagenate, callback, slotsSignCallback, slotClose, getSlotsWithType | `app/Http/Controllers/SlotsController.php` |

## Models (30)

| Class | Table | Relations | File |
|---|---|---|---|
| TwoFactorGoogle | — | — | `app/Helpers/TwoFactorGoogle.php` |
| Banners | banners | — | `app/Models/Banners.php` |
| BindEmail | bindEmail | — | `app/Models/BindEmail.php` |
| Bots | bots | — | `app/Models/Bots.php` |
| Categories | categories | — | `app/Models/Categories.php` |
| Codes | codes | — | `app/Models/Codes.php` |
| Competition | competition | — | `app/Models/Competition.php` |
| Config | config | — | `app/Models/Config.php` |
| Confirmations | confirmations | — | `app/Models/Confirmations.php` |
| Details | details | — | `app/Models/Details.php` |
| Faq | faq | — | `app/Models/Faq.php` |
| Games | games | — | `app/Models/Games.php` |
| GiveCodes | give_codes | — | `app/Models/GiveCodes.php` |
| Live | live | — | `app/Models/Live.php` |
| Payments | payments | — | `app/Models/Payments.php` |
| Profit | profit | — | `app/Models/Profit.php` |
| Ranks | ranks | — | `app/Models/Ranks.php` |
| RanksHistory | ranks_history | — | `app/Models/RanksHistory.php` |
| Recovery | recovery | — | `app/Models/Recovery.php` |
| ReferralsHistory | ref_history | — | `app/Models/ReferralsHistory.php` |
| Scratch | scratch | — | `app/Models/Scratch.php` |
| Sessions | sessions | — | `app/Models/Sessions.php` |
| Slots | slots | — | `app/Models/Slots.php` |
| Systems | systems | — | `app/Models/Systems.php` |
| Tournament | tournament | — | `app/Models/Tournament.php` |
| User | — | — | `app/Models/User.php` |
| Verification | verification | — | `app/Models/Verification.php` |
| Wager | wager | — | `app/Models/Wager.php` |
| Wallets | wallets | — | `app/Models/Wallets.php` |
| Withdraw | withdraw | — | `app/Models/Withdraw.php` |

## Migrations (4)

| Table | Columns | File |
|---|---|---|
| users | string:name, string:email, timestamp:email_verified_at, string:password | `database/migrations/2014_10_12_000000_create_users_table.php` |
| password_resets | string:email, string:token, timestamp:created_at | `database/migrations/2014_10_12_100000_create_password_resets_table.php` |
| failed_jobs | string:uuid, text:connection, text:queue, longText:payload, longText:exception, timestamp:failed_at | `database/migrations/2019_08_19_000000_create_failed_jobs_table.php` |
| personal_access_tokens | morphs:tokenable, string:name, string:token, text:abilities, timestamp:last_used_at | `database/migrations/2019_12_14_000001_create_personal_access_tokens_table.php` |

## SQL dump tables (0)

| Table | Columns | FKs | Indexes | File |
|---|---:|---:|---:|---|

## Jobs / commands / schedule

- Jobs: —
- Commands: —
- Schedule entries: 2
  - `app/Console/Kernel.php:16` protected function schedule(Schedule $schedule)
  - `app/Console/Kernel.php:18` // $schedule->command('inspire')->hourly();

## Providers / integrations

- AppServiceProvider
- AuthServiceProvider
- BroadcastServiceProvider
- EventServiceProvider
- RouteServiceProvider

## Env keys (values redacted)

- `APP_NAME` = `Laravel`
- `APP_ENV` = `local`
- `APP_KEY` = `***`
- `APP_DEBUG` = `true`
- `APP_URL` = `http://localhost`
- `LOG_CHANNEL` = `stack`
- `LOG_DEPRECATIONS_CHANNEL` = `null`
- `LOG_LEVEL` = `debug`
- `DB_CONNECTION` = `mysql`
- `DB_HOST` = `127.0.0.1`
- `DB_PORT` = `3306`
- `DB_DATABASE` = `laravel`
- `DB_USERNAME` = `root`
- `DB_PASSWORD` = `***`
- `BROADCAST_DRIVER` = `log`
- `CACHE_DRIVER` = `file`
- `FILESYSTEM_DRIVER` = `local`
- `QUEUE_CONNECTION` = `sync`
- `SESSION_DRIVER` = `file`
- `SESSION_LIFETIME` = `120`
- `MEMCACHED_HOST` = `127.0.0.1`
- `REDIS_HOST` = `127.0.0.1`
- `REDIS_PASSWORD` = `***`
- `REDIS_PORT` = `6379`
- `MAIL_MAILER` = `smtp`
- `MAIL_HOST` = `mailhog`
- `MAIL_PORT` = `1025`
- `MAIL_USERNAME` = `null`
- `MAIL_PASSWORD` = `***`
- `MAIL_ENCRYPTION` = `null`
- `MAIL_FROM_ADDRESS` = `null`
- `MAIL_FROM_NAME` = `"${APP_NAME}"`
- `AWS_ACCESS_KEY_ID` = `***`
- `AWS_SECRET_ACCESS_KEY` = `***`
- `AWS_DEFAULT_REGION` = `us-east-1`
- `AWS_BUCKET` = ``
- `AWS_USE_PATH_STYLE_ENDPOINT` = `false`
- `PUSHER_APP_ID` = ``
- `PUSHER_APP_KEY` = `***`
- `PUSHER_APP_SECRET` = `***`
- `PUSHER_APP_CLUSTER` = `mt1`
- `MIX_PUSHER_APP_KEY` = `***`
- `MIX_PUSHER_APP_CLUSTER` = `"${PUSHER_APP_CLUSTER}"`

## Risk flags

- eval: 0
- base64: 0
- gzinflate: 0
- ioncube: 0
- hardcodedSecrets: 1 → `app/Helpers/TwoFactorGoogle.php`
- externalDomains: 55 → `hoecasino1.com`, `api.qrserver.com`, `blog.ircmaxell.com`, `ezmerch.ru`, `api.telegram.org`, `fkwallet.com`, `xmpay.one`, `edge.qiwi.com`, `tbs2api.dark-a.com`, `oauth.vk.com`, `api.vk.com`, `www.geoplugin.net`
- missingMigrations: false

## Tests

- `tests/CreatesApplication.php`
- `tests/Feature/ExampleTest.php`
- `tests/TestCase.php`
- `tests/Unit/ExampleTest.php`
