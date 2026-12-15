# Backend inventory — goldsvet-11.5

- Generated: 2026-12-12T01:20:11.242Z
- Root: `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\goldsvet-script-11.5-main`
- Framework: **Laravel 8.x**
- PHP: `^7.2`
- Files scanned: 7960 (PHP 7872)
- Routes: 387 · Controllers: 74 · Models: 4 · Migrations: 0 · SQL tables: 0

## Composer
```json
{
  "name": "loshmis/vanguard",
  "description": "Advanced PHP Login and User Management",
  "require": {
    "php": "^7.2",
    "anlutro/l4-settings": "^1.0",
    "bacon/bacon-qr-code": "^2.0",
    "barryvdh/laravel-debugbar": "^3.3",
    "coinbase/coinbase-commerce": "^1.0.1",
    "fideloper/proxy": "^4.0",
    "geoip2/geoip2": "^2.11",
    "guzzlehttp/guzzle": "^6.5.5",
    "hexters/coinpayment": "^2.0",
    "intergo/sms.to-laravel-lumen": "^0.0.28",
    "intervention/image": "^2.3",
    "jenssegers/agent": "^2.5",
    "jeremykenedy/laravel-roles": "3.*",
    "laracasts/presenter": "^0.2.1",
    "laravel/framework": "8.x",
    "laravel/legacy-factories": "^1.0",
    "laravel/tinker": "^2.0",
    "laravelcollective/html": "^6.0",
    "league/fractal": "^0.16.0",
    "mobiledetect/mobiledetectlib": "^2.8",
    "paragonie/random_compat": "~1.4",
    "pragmarx/google2fa-laravel": "^1.4",
    "predis/predis": "^1.1",
    "proengsoft/laravel-jsvalidation": "^4.0",
    "spatie/db-dumper": "^2.21",
    "tymon/jwt-auth": "1.*",
    "yajra/laravel-datatables-oracle": "~9.0"
  },
  "requireDev": {
    "filp/whoops": "^2.0",
    "fzaninotto/faker": "^1.4",
    "mockery/mockery": "^1.0",
    "nunomaduro/collision": "^4.1",
    "phpunit/phpunit": "^8.5"
  }
}
```

## Feature evidence (keyword scan — verify manually)

| Feature | Files | Sample evidence |
|---|---:|---|
| auth | 2281 | `app/BotGame.php`, `app/Category.php`, `app/Console/Kernel.php` |
| jwt | 40 | `app/Games/DragonBlitzGT/init.php`, `app/Games/IndianspiritdeluxeGT/init.php`, `app/Games/JokerKingM/gs2c/common/games-html5/games/vs/vs25jokerking/mobile/client/resources.json` |
| sanctum | 0 | — |
| twofa | 66 | `app/Games/AirCombatKA/Server.php`, `app/Games/CocoricoKA/Server.php`, `app/Games/FishHunterKA/Server.php` |
| wallet | 3629 | `app/Console/Schedules/QuickShops.php`, `app/Console/Schedules/Securities.php`, `app/Console/Schedules/ShopCreates.php` |
| ledger | 1156 | `app/Games/ActionMoneyEGT/Server.php`, `app/Games/AdmiralNelsonAM/Server.php`, `app/Games/AdmiralNelsonAM1/Server.php` |
| deposit | 233 | `app/Games/AgeOfEgyptPT/Server.php`, `app/Games/AgeOfEgyptPTM/Server.php`, `app/Games/AgeOfGodsKingofOlympusPT/Server.php` |
| withdraw | 163 | `app/Games/AgeOfEgyptPT/Server.php`, `app/Games/AgeOfEgyptPTM/Server.php`, `app/Games/AgeOfGodsKingofOlympusPT/Server.php` |
| kyc | 2106 | `app/Extension/CustomDatabaseSessionHandler.php`, `app/Games/ActionMoneyEGT/Server.php`, `app/Games/AfricanKingNG/Server.php` |
| bonus | 4797 | `app/BonusPreset.php`, `app/Console/Kernel.php`, `app/Console/Schedules/BankDecrease.php` |
| affiliate | 10 | `app/Events/User/MoneyIn.php`, `app/Http/Controllers/Api/Profile/DetailsController.php`, `app/Http/Controllers/Web/Backend/UsersController.php` |
| vip | 2 | `resources/views/frontend/Default/games/list.blade.php`, `resources/views/frontend/Default/pages/bonus_conditions.blade.php` |
| mission | 436 | `app/Events/Permission/Created.php`, `app/Events/Permission/Deleted.php`, `app/Events/Permission/PermissionEvent.php` |
| spin | 3421 | `app/Console/Schedules/ShopCreates.php`, `app/Console/Schedules/ShopDeletes.php`, `app/Console/Schedules/Synchronization.php` |
| sports | 33 | `app/Games/AfricanKingNG/Server.php`, `app/Games/BananasNG/Server.php`, `app/Games/BookOfNileLostChapterNG/Server.php` |
| livecasino | 1693 | `app/Games/AncientEgypt/PragmaticLib/BuyFreeSpins.php`, `app/Games/AncientEgypt/PragmaticLib/CheckRtp.php`, `app/Games/AncientEgypt/PragmaticLib/Collect.php` |
| gameLaunch | 1710 | `app/Console/Schedules/EveryFiveMinutesCleanUp.php`, `app/Console/Schedules/EveryMinuteCleanUp.php`, `app/Console/Schedules/Securities.php` |
| providers | 28 | `app/Extension/CustomSessionServiceProvider.php`, `app/Games/JokerKingM/gs2c/common/games-html5/games/vs/vs25jokerking/mobile/game/GUI_sounds.ogg.json`, `app/Http/Controllers/Web/Backend/Auth/AuthController.php` |
| gateway | 207 | `app/Console/Schedules/ShopDeletes.php`, `app/Games/AncientEgypt/PragmaticLib/Formatter.php`, `app/Games/AncientEgyptClassic/PragmaticLib/Formatter.php` |
| pix | 0 | — |
| crypto | 219 | `app/Games/JokerKingM/gs2c/common/games-html5/games/vs/vs25jokerking/mobile/bootstrap.js`, `app/Games/JokerKingM/gs2c/common/games-html5/games/vs/vs25jokerking/mobile/client/resources.json`, `app/Games/JokerKingM/gs2c/common/games-html5/games/vs/vs25jokerking/mobile/game/GUI_sounds.ogg.json` |
| webhook | 637 | `app/Console/Schedules/Notifications.php`, `app/Console/Schedules/Securities.php`, `app/Games/AllwinsGT/Server.php` |
| queue | 15 | `app/Http/Controllers/Web/Backend/GamesController.php`, `app/Http/Controllers/Web/Backend/UsersController.php`, `app/Jobs/coinPaymentCallbackProccedJob.php` |
| scheduler | 1 | `app/Console/Kernel.php` |
| admin | 269 | `app/Console/Schedules/QuickShops.php`, `app/Console/Schedules/ShopDeletes.php`, `app/Console/Schedules/TreeCache.php` |
| cms | 488 | `app/Article.php`, `app/Console/Schedules/ShopCreates.php`, `app/Faq.php` |
| tournament | 1504 | `app/Console/Kernel.php`, `app/Console/Schedules/ShopDeletes.php`, `app/Console/Schedules/Tournaments.php` |
| chatbot | 1556 | `app/Console/Schedules/EveryFiveMinutesCleanUp.php`, `app/Console/Schedules/HierarchyUsersCache.php`, `app/Console/Schedules/HotGamesCache.php` |
| i18n | 829 | `app/Games/ActionjokerGT/settings.php`, `app/Games/ActionMoneyEGT/Server.php`, `app/Games/Africa/Server.php` |
| bengali | 2 | `resources/views/backend/settings/general.blade.php`, `resources/views/backend/shops/partials/base.blade.php` |

## Routes (387)

| Method | Path | File:Line |
|---|---|---|
| GET | `/` | routes/web.php:124 |
| POST | `/api/agent/trial` | routes/api.php:9 |
| GET | `/api/cashier/readbalance` | routes/api.php:97 |
| GET | `/api/cashier/readinamounts` | routes/api.php:98 |
| GET | `/api/category` | routes/api.php:62 |
| GET | `/api/credits` | routes/api.php:93 |
| GET | `/api/credits/depositusb` | routes/api.php:94 |
| GET | `/api/credits/pending-depositusb` | routes/api.php:95 |
| POST | `/api/demo` | routes/api.php:8 |
| GET | `/api/games` | routes/api.php:61 |
| GET | `/api/happyhours` | routes/api.php:71 |
| GET | `/api/jackpots` | routes/api.php:63 |
| POST | `/api/login` | routes/api.php:11 |
| POST | `/api/logout` | routes/api.php:12 |
| GET | `/api/me` | routes/api.php:27 |
| POST | `/api/me/balance` | routes/api.php:33 |
| PATCH | `/api/me/details` | routes/api.php:28 |
| GET | `/api/me/refund` | routes/api.php:29 |
| POST | `/api/password/remind` | routes/api.php:22 |
| POST | `/api/password/reset` | routes/api.php:23 |
| GET | `/api/paysystems` | routes/api.php:72 |
| GET | `/api/pincodes` | routes/api.php:53 |
| DELETE | `/api/pincodes/{pincode}/destroy` | routes/api.php:58 |
| PUT | `/api/pincodes/{pincode}/update` | routes/api.php:57 |
| POST | `/api/pincodes/check` | routes/api.php:30 |
| POST | `/api/pincodes/mass` | routes/api.php:55 |
| POST | `/api/pincodes/store` | routes/api.php:54 |
| GET | `/api/player/apilogin/{token}` | routes/api.php:83 |
| GET | `/api/player/check-user-login` | routes/api.php:81 |
| GET | `/api/player/getlic` | routes/api.php:76 |
| GET | `/api/player/isonline` | routes/api.php:80 |
| POST | `/api/player/licsaved` | routes/api.php:77 |
| GET | `/api/player/read` | routes/api.php:84 |
| GET | `/api/player/score` | routes/api.php:85 |
| GET | `/api/player/testlogin` | routes/api.php:82 |
| GET | `/api/player/withdrawticket` | routes/api.php:87 |
| POST | `/api/register` | routes/api.php:15 |
| POST | `/api/register/verify-email/{token}` | routes/api.php:17 |
| GET | `/api/shifts/info` | routes/api.php:70 |
| PUT | `/api/shifts/start` | routes/api.php:69 |
| GET | `/api/shops` | routes/api.php:42 |
| DELETE | `/api/shops/{id}/destroy` | routes/api.php:51 |
| GET | `/api/shops/{id}/view` | routes/api.php:47 |
| PUT | `/api/shops/{shop}/balance/{type}` | routes/api.php:44 |
| PUT | `/api/shops/{shop}/update` | routes/api.php:49 |
| POST | `/api/shops/admin` | routes/api.php:50 |
| PUT | `/api/shops/block` | routes/api.php:45 |
| POST | `/api/shops/create` | routes/api.php:48 |
| GET | `/api/shops/currency` | routes/api.php:43 |
| PUT | `/api/shops/unblock` | routes/api.php:46 |
| POST | `/api/sms` | routes/api.php:31 |
| GET | `/api/stats/game` | routes/api.php:67 |
| GET | `/api/stats/pay` | routes/api.php:66 |
| GET | `/api/stats/shift` | routes/api.php:68 |
| RESOURCE | `/api/users` | routes/api.php:35 |
| PUT | `/api/users/{user}/balance/{type}` | routes/api.php:39 |
| POST | `/api/users/mass` | routes/api.php:38 |
| POST | `/api/V2` | routes/api.php:107 |
| POST | `/api/V2/atm/ping` | routes/api.php:119 |
| POST | `/api/V2/atm/updaterec` | routes/api.php:134 |
| POST | `/api/V2/player/activate` | routes/api.php:122 |
| POST | `/api/V2/player/checkbarcode` | routes/api.php:123 |
| POST | `/api/V2/player/checkmagcard` | routes/api.php:128 |
| POST | `/api/V2/player/checkpanic` | routes/api.php:129 |
| POST | `/api/V2/player/create` | routes/api.php:137 |
| POST | `/api/V2/player/createupdatecode` | routes/api.php:138 |
| POST | `/api/V2/player/createuservoucher` | routes/api.php:133 |
| POST | `/api/V2/player/createwcode` | routes/api.php:142 |
| POST | `/api/V2/player/deposit` | routes/api.php:136 |
| POST | `/api/V2/player/depositusb` | routes/api.php:113 |
| POST | `/api/V2/player/forgotpassword` | routes/api.php:126 |
| POST | `/api/V2/player/login` | routes/api.php:140 |
| POST | `/api/V2/player/readcredits` | routes/api.php:135 |
| POST | `/api/V2/player/resetpassword` | routes/api.php:127 |
| POST | `/api/V2/player/update` | routes/api.php:139 |
| POST | `/api/V2/player/updatebarcode` | routes/api.php:124 |
| POST | `/api/V2/player/vouchersignin` | routes/api.php:141 |
| POST | `/api/V2/player/withdraw` | routes/api.php:143 |
| POST | `/api/V2/player/withdrawticket` | routes/api.php:116 |
| POST | `/api/V2/player/withdrawusb` | routes/api.php:114 |
| POST | `/api/V2/player/withdrawusbcashout` | routes/api.php:115 |
| GET | `/backend` | routes/web.php:281 |
| POST | `/backend/2fa` | routes/web.php:210 |
| GET | `/backend/activity` | routes/web.php:617 |
| DELETE | `/backend/activity/clear` | routes/web.php:625 |
| GET | `/backend/activity/system` | routes/web.php:619 |
| GET | `/backend/activity/user` | routes/web.php:621 |
| GET | `/backend/activity/user/{user}/log` | routes/web.php:623 |
| GET | `/backend/api` | routes/web.php:486 |
| DELETE | `/backend/api/{api}/delete` | routes/web.php:494 |
| GET | `/backend/api/{api}/edit` | routes/web.php:491 |
| POST | `/backend/api/{api}/update` | routes/web.php:492 |
| POST | `/backend/api/balance` | routes/web.php:493 |
| GET | `/backend/api/create` | routes/web.php:487 |
| POST | `/backend/api/create` | routes/web.php:488 |
| GET | `/backend/api/generate` | routes/web.php:489 |
| GET | `/backend/api/json` | routes/web.php:490 |
| GET | `/backend/articles` | routes/web.php:524 |
| DELETE | `/backend/articles/{article}/delete` | routes/web.php:529 |
| GET | `/backend/articles/{article}/edit` | routes/web.php:527 |
| POST | `/backend/articles/{article}/update` | routes/web.php:528 |
| GET | `/backend/articles/create` | routes/web.php:525 |
| POST | `/backend/articles/create` | routes/web.php:526 |
| GET | `/backend/atm` | routes/web.php:232 |
| GET | `/backend/atm/create` | routes/web.php:233 |
| GET | `/backend/atm/delete/{id}/{api_id}` | routes/web.php:237 |
| GET | `/backend/atm/newkey/{api_id}` | routes/web.php:236 |
| GET | `/backend/atm/reset` | routes/web.php:234 |
| GET | `/backend/atm/status/{status}` | routes/web.php:235 |
| GET | `/backend/balance` | routes/web.php:315 |
| GET | `/backend/banks` | routes/web.php:304 |
| POST | `/backend/banks` | routes/web.php:306 |
| POST | `/backend/banks/update` | routes/web.php:308 |
| GET | `/backend/cashiers/profile` | routes/web.php:260 |
| GET | `/backend/category` | routes/web.php:392 |
| DELETE | `/backend/category/{category}/delete` | routes/web.php:397 |
| GET | `/backend/category/{category}/edit` | routes/web.php:395 |
| POST | `/backend/category/{category}/update` | routes/web.php:396 |
| GET | `/backend/category/create` | routes/web.php:393 |
| POST | `/backend/category/create` | routes/web.php:394 |
| GET | `/backend/credits` | routes/web.php:439 |
| GET | `/backend/credits/{credit}/buy` | routes/web.php:446 |
| GET | `/backend/credits/{credit}/buy/{system}` | routes/web.php:447 |
| DELETE | `/backend/credits/{credit}/delete` | routes/web.php:444 |
| GET | `/backend/credits/{credit}/edit` | routes/web.php:442 |
| POST | `/backend/credits/{credit}/update` | routes/web.php:443 |
| GET | `/backend/credits/create` | routes/web.php:440 |
| POST | `/backend/credits/create` | routes/web.php:441 |
| GET | `/backend/faq` | routes/web.php:543 |
| DELETE | `/backend/faq/{faq}/delete` | routes/web.php:548 |
| GET | `/backend/faq/{faq}/edit` | routes/web.php:546 |
| POST | `/backend/faq/{faq}/update` | routes/web.php:547 |
| GET | `/backend/faq/create` | routes/web.php:544 |
| POST | `/backend/faq/create` | routes/web.php:545 |
| GET | `/backend/game` | routes/web.php:373 |
| GET | `/backend/game_stat` | routes/web.php:284 |
| GET | `/backend/game/{game}` | routes/web.php:378 |
| DELETE | `/backend/game/{game}/delete` | routes/web.php:382 |
| GET | `/backend/game/{game}/edit` | routes/web.php:380 |
| POST | `/backend/game/{game}/server` | routes/web.php:379 |
| GET | `/backend/game/{game}/show` | routes/web.php:377 |
| POST | `/backend/game/{game}/update` | routes/web.php:381 |
| POST | `/backend/game/categories` | routes/web.php:383 |
| PUT | `/backend/game/clear` | routes/web.php:386 |
| GET | `/backend/game/create` | routes/web.php:375 |
| POST | `/backend/game/create` | routes/web.php:376 |
| POST | `/backend/game/update/mass` | routes/web.php:384 |
| POST | `/backend/game/update/view` | routes/web.php:385 |
| GET | `/backend/games.json` | routes/web.php:374 |
| GET | `/backend/generator` | routes/web.php:604 |
| POST | `/backend/generator` | routes/web.php:605 |
| GET | `/backend/get/logs` | routes/web.php:270 |
| GET | `/backend/happyhours` | routes/web.php:453 |
| DELETE | `/backend/happyhours/{happyhour}/delete` | routes/web.php:458 |
| GET | `/backend/happyhours/{happyhour}/edit` | routes/web.php:456 |
| POST | `/backend/happyhours/{happyhour}/update` | routes/web.php:457 |
| GET | `/backend/happyhours/create` | routes/web.php:454 |
| POST | `/backend/happyhours/create` | routes/web.php:455 |
| GET | `/backend/happyhours/status/{status}` | routes/web.php:459 |
| GET | `/backend/info` | routes/web.php:474 |
| DELETE | `/backend/info/{info}/delete` | routes/web.php:480 |
| GET | `/backend/info/{info}/edit` | routes/web.php:477 |
| POST | `/backend/info/{info}/update` | routes/web.php:478 |
| POST | `/backend/info/balance` | routes/web.php:479 |
| GET | `/backend/info/create` | routes/web.php:475 |
| POST | `/backend/info/create` | routes/web.php:476 |
| GET | `/backend/invite` | routes/web.php:294 |
| POST | `/backend/invite` | routes/web.php:297 |
| GET | `/backend/invite/status/{status}` | routes/web.php:295 |
| GET | `/backend/jackpot` | routes/web.php:265 |
| GET | `/backend/jpgame` | routes/web.php:554 |
| GET | `/backend/jpgame/{jackpot}/edit` | routes/web.php:556 |
| POST | `/backend/jpgame/{jackpot}/update` | routes/web.php:557 |
| POST | `/backend/jpgame/global` | routes/web.php:559 |
| POST | `/backend/jpgame/global_update` | routes/web.php:560 |
| GET | `/backend/login` | routes/web.php:196 |
| POST | `/backend/login` | routes/web.php:197 |
| GET | `/backend/logout` | routes/web.php:208 |
| GET | `/backend/netpos` | routes/web.php:239 |
| GET | `/backend/new/user` | routes/web.php:240 |
| GET | `/backend/permission` | routes/web.php:590 |
| POST | `/backend/permission/save` | routes/web.php:591 |
| GET | `/backend/pincodes` | routes/web.php:424 |
| DELETE | `/backend/pincodes/{pincode}/delete` | routes/web.php:431 |
| GET | `/backend/pincodes/{pincode}/edit` | routes/web.php:428 |
| POST | `/backend/pincodes/{pincode}/update` | routes/web.php:429 |
| POST | `/backend/pincodes/balance` | routes/web.php:430 |
| GET | `/backend/pincodes/create` | routes/web.php:425 |
| POST | `/backend/pincodes/create` | routes/web.php:426 |
| POST | `/backend/pincodes/mass/create` | routes/web.php:427 |
| GET | `/backend/profile` | routes/web.php:314 |
| GET | `/backend/profile/activity` | routes/web.php:317 |
| POST | `/backend/profile/avatar/update` | routes/web.php:319 |
| POST | `/backend/profile/avatar/update/external` | routes/web.php:320 |
| POST | `/backend/profile/balance/update` | routes/web.php:344 |
| PUT | `/backend/profile/details/update` | routes/web.php:318 |
| POST | `/backend/profile/limit/update` | routes/web.php:345 |
| PUT | `/backend/profile/login-details/update` | routes/web.php:321 |
| GET | `/backend/profile/sessions` | routes/web.php:324 |
| DELETE | `/backend/profile/sessions/{session}/invalidate` | routes/web.php:325 |
| MATCH | `/backend/profile/setshop` | routes/web.php:326 |
| POST | `/backend/profile/two-factor/disable` | routes/web.php:323 |
| POST | `/backend/profile/two-factor/enable` | routes/web.php:322 |
| GET | `/backend/progress` | routes/web.php:568 |
| GET | `/backend/progress/{progress}/edit` | routes/web.php:570 |
| POST | `/backend/progress/{progress}/update` | routes/web.php:571 |
| GET | `/backend/progress/status/{status}` | routes/web.php:573 |
| GET | `/backend/role` | routes/web.php:579 |
| DELETE | `/backend/role/{role}/delete` | routes/web.php:584 |
| GET | `/backend/role/{role}/edit` | routes/web.php:582 |
| PUT | `/backend/role/{role}/update` | routes/web.php:583 |
| GET | `/backend/role/create` | routes/web.php:580 |
| POST | `/backend/role/store` | routes/web.php:581 |
| GET | `/backend/rules` | routes/web.php:535 |
| GET | `/backend/rules/{rule}/edit` | routes/web.php:536 |
| POST | `/backend/rules/{rule}/update` | routes/web.php:537 |
| GET | `/backend/search` | routes/web.php:279 |
| GET | `/backend/securities` | routes/web.php:601 |
| PUT | `/backend/securities/{item}/block` | routes/web.php:602 |
| DELETE | `/backend/securities/{item}/delete` | routes/web.php:603 |
| GET | `/backend/settings/{tab}` | routes/web.php:597 |
| POST | `/backend/settings/{tab}` | routes/web.php:599 |
| PUT | `/backend/settings/delete/log/game` | routes/web.php:611 |
| PUT | `/backend/settings/delete/stat/game` | routes/web.php:610 |
| PUT | `/backend/settings/sync` | routes/web.php:608 |
| GET | `/backend/shift_stat` | routes/web.php:286 |
| GET | `/backend/shop/transactions` | routes/web.php:250 |
| GET | `/backend/shops` | routes/web.php:403 |
| DELETE | `/backend/shops/{shop}/action/{action}` | routes/web.php:418 |
| DELETE | `/backend/shops/{shop}/delete` | routes/web.php:416 |
| GET | `/backend/shops/{shop}/edit` | routes/web.php:413 |
| DELETE | `/backend/shops/{shop}/hard_delete` | routes/web.php:417 |
| POST | `/backend/shops/{shop}/update` | routes/web.php:414 |
| GET | `/backend/shops/admin/create` | routes/web.php:407 |
| POST | `/backend/shops/admin/create` | routes/web.php:408 |
| POST | `/backend/shops/balance` | routes/web.php:415 |
| PUT | `/backend/shops/block` | routes/web.php:606 |
| GET | `/backend/shops/create` | routes/web.php:404 |
| POST | `/backend/shops/create` | routes/web.php:405 |
| GET | `/backend/shops/fast_shop` | routes/web.php:411 |
| GET | `/backend/shops/get_demo` | routes/web.php:409 |
| PUT | `/backend/shops/unblock` | routes/web.php:607 |
| GET | `/backend/sms_mailings` | routes/web.php:633 |
| DELETE | `/backend/sms_mailings/{mailing}/delete` | routes/web.php:638 |
| GET | `/backend/sms_mailings/{mailing}/edit` | routes/web.php:636 |
| POST | `/backend/sms_mailings/{mailing}/update` | routes/web.php:637 |
| GET | `/backend/sms_mailings/create` | routes/web.php:634 |
| POST | `/backend/sms_mailings/create` | routes/web.php:635 |
| GET | `/backend/smsbonuses` | routes/web.php:512 |
| DELETE | `/backend/smsbonuses/{sms_bonus}/delete` | routes/web.php:517 |
| GET | `/backend/smsbonuses/{sms_bonus}/edit` | routes/web.php:515 |
| POST | `/backend/smsbonuses/{sms_bonus}/update` | routes/web.php:516 |
| GET | `/backend/smsbonuses/create` | routes/web.php:513 |
| POST | `/backend/smsbonuses/create` | routes/web.php:514 |
| GET | `/backend/smsbonuses/status/{status}` | routes/web.php:518 |
| GET | `/backend/start_shift` | routes/web.php:290 |
| GET | `/backend/start_shift/print` | routes/web.php:292 |
| GET | `/backend/statistics` | routes/web.php:336 |
| GET | `/backend/support` | routes/web.php:642 |
| GET | `/backend/support/{ticket}` | routes/web.php:646 |
| POST | `/backend/support/{ticket}/answer` | routes/web.php:645 |
| PUT | `/backend/support/{ticket}/close` | routes/web.php:647 |
| GET | `/backend/support/create` | routes/web.php:643 |
| POST | `/backend/support/create` | routes/web.php:644 |
| GET | `/backend/terminal` | routes/web.php:223 |
| POST | `/backend/terminal/ajax/pay-tickets` | routes/web.php:229 |
| POST | `/backend/terminal/balance/add` | routes/web.php:227 |
| POST | `/backend/terminal/balance/out` | routes/web.php:228 |
| POST | `/backend/terminal/create` | routes/web.php:224 |
| GET | `/backend/terminal/details/{id}` | routes/web.php:225 |
| POST | `/backend/terminal/details/{id}` | routes/web.php:226 |
| GET | `/backend/tournaments` | routes/web.php:500 |
| DELETE | `/backend/tournaments/{tournament}/delete` | routes/web.php:505 |
| GET | `/backend/tournaments/{tournament}/edit` | routes/web.php:503 |
| POST | `/backend/tournaments/{tournament}/update` | routes/web.php:504 |
| GET | `/backend/tournaments/create` | routes/web.php:501 |
| POST | `/backend/tournaments/create` | routes/web.php:502 |
| GET | `/backend/tournaments/games.json` | routes/web.php:506 |
| GET | `/backend/transactions` | routes/web.php:288 |
| GET | `/backend/tree` | routes/web.php:334 |
| PUT | `/backend/update/profile/{user}` | routes/web.php:245 |
| GET | `/backend/user` | routes/web.php:332 |
| DELETE | `/backend/user/{user}/delete` | routes/web.php:358 |
| DELETE | `/backend/user/{user}/hard_delete` | routes/web.php:359 |
| GET | `/backend/user/{user}/profile` | routes/web.php:355 |
| GET | `/backend/user/{user}/sessions` | routes/web.php:362 |
| DELETE | `/backend/user/{user}/sessions/{session}/invalidate` | routes/web.php:363 |
| GET | `/backend/user/{user}/show` | routes/web.php:354 |
| GET | `/backend/user/{user}/specauth` | routes/web.php:349 |
| GET | `/backend/user/{user}/stat` | routes/web.php:348 |
| POST | `/backend/user/{user}/two-factor/disable` | routes/web.php:365 |
| POST | `/backend/user/{user}/two-factor/enable` | routes/web.php:364 |
| POST | `/backend/user/{user}/update/avatar` | routes/web.php:360 |
| POST | `/backend/user/{user}/update/avatar/external` | routes/web.php:361 |
| PUT | `/backend/user/{user}/update/details` | routes/web.php:356 |
| PUT | `/backend/user/{user}/update/login-details` | routes/web.php:357 |
| DELETE | `/backend/user/action/{action}` | routes/web.php:367 |
| GET | `/backend/user/back_login` | routes/web.php:350 |
| GET | `/backend/user/balances` | routes/web.php:342 |
| GET | `/backend/user/create` | routes/web.php:346 |
| POST | `/backend/user/create` | routes/web.php:347 |
| POST | `/backend/user/mass` | routes/web.php:353 |
| GET | `/backend/user/send_phone_code` | routes/web.php:351 |
| GET | `/backend/welcome_bonuses` | routes/web.php:465 |
| GET | `/backend/welcome_bonuses/{welcome_bonus}/edit` | routes/web.php:466 |
| POST | `/backend/welcome_bonuses/{welcome_bonus}/update` | routes/web.php:467 |
| GET | `/backend/welcome_bonuses/status/{status}` | routes/web.php:468 |
| GET | `/backend/wheelfortune` | routes/web.php:299 |
| POST | `/backend/wheelfortune` | routes/web.php:302 |
| GET | `/backend/wheelfortune/status/{status}` | routes/web.php:300 |
| GET | `/backend/withdraw` | routes/web.php:275 |
| GET | `/backend/withdraw/approve` | routes/web.php:276 |
| GET | `/backend/withdraw/reject` | routes/web.php:277 |
| POST | `/balance` | routes/web.php:132 |
| GET | `/bonus-conditions` | routes/web.php:128 |
| GET | `/bonuses` | routes/web.php:127 |
| GET | `/categories/{category1}` | routes/web.php:141 |
| GET | `/categories/{category1}/{category2}` | routes/web.php:143 |
| POST | `/coin-payment/create` | routes/web.php:175 |
| GET | `/coin-payment/show/{transaction_id}` | routes/web.php:177 |
| GET | `/faq` | routes/web.php:125 |
| GET | `/game_stat` | routes/web.php:152 |
| GET | `/game/{game}` | routes/web.php:147 |
| GET | `/game/{game}/{prego}` | routes/web.php:150 |
| POST | `/game/{game}/server` | routes/web.php:148 |
| GET | `/games` | routes/web.php:135 |
| GET | `/jpstv.json` | routes/web.php:60 |
| GET | `/jpstv/{id?}` | routes/web.php:58 |
| GET | `/launcher/{game}/{token}` | routes/web.php:9 |
| GET | `/license-error` | routes/web.php:56 |
| GET | `/login` | routes/web.php:7 |
| POST | `/login` | routes/web.php:16 |
| GET | `/logout` | routes/web.php:17 |
| GET | `/new-license` | routes/web.php:53 |
| POST | `/new-license` | routes/web.php:54 |
| GET | `/password/remind` | routes/web.php:35 |
| POST | `/password/remind` | routes/web.php:39 |
| POST | `/password/reset` | routes/web.php:47 |
| GET | `/password/reset/{token}` | routes/web.php:43 |
| GET | `/payment/btcpayserver/redirect` | routes/web.php:169 |
| POST | `/payment/btcpayserver/result` | routes/web.php:168 |
| GET | `/payment/coinbase/fail` | routes/web.php:166 |
| POST | `/payment/coinbase/result` | routes/web.php:164 |
| GET | `/payment/coinbase/success` | routes/web.php:165 |
| GET | `/payment/interkassa/fail` | routes/web.php:161 |
| POST | `/payment/interkassa/result` | routes/web.php:159 |
| GET | `/payment/interkassa/success` | routes/web.php:160 |
| GET | `/payment/interkassa/wait` | routes/web.php:162 |
| GET | `/profile` | routes/web.php:78 |
| GET | `/profile/activity` | routes/web.php:79 |
| GET | `/profile/agree` | routes/web.php:110 |
| GET | `/profile/ajax` | routes/web.php:98 |
| POST | `/profile/avatar/update` | routes/web.php:83 |
| POST | `/profile/avatar/update/external` | routes/web.php:84 |
| GET | `/profile/clear_phone` | routes/web.php:86 |
| GET | `/profile/code` | routes/web.php:108 |
| POST | `/profile/contact` | routes/web.php:88 |
| GET | `/profile/daily_entry` | routes/web.php:104 |
| POST | `/profile/details/update` | routes/web.php:81 |
| PUT | `/profile/login-details/update` | routes/web.php:90 |
| GET | `/profile/message` | routes/web.php:100 |
| POST | `/profile/password/update` | routes/web.php:82 |
| GET | `/profile/phone` | routes/web.php:106 |
| GET | `/profile/pincode` | routes/web.php:102 |
| GET | `/profile/refunds` | routes/web.php:96 |
| GET | `/profile/reward` | routes/web.php:112 |
| GET | `/profile/sessions` | routes/web.php:93 |
| DELETE | `/profile/sessions/{session}/invalidate` | routes/web.php:94 |
| GET | `/profile/sms` | routes/web.php:114 |
| POST | `/profile/two-factor/disable` | routes/web.php:92 |
| POST | `/profile/two-factor/enable` | routes/web.php:91 |
| POST | `/profile/withdraw` | routes/web.php:118 |
| GET | `/progress` | routes/web.php:129 |
| GET | `/refresh-csrf` | routes/web.php:11 |
| GET | `/register` | routes/web.php:25 |
| POST | `/register` | routes/web.php:27 |
| GET | `/register/confirmation/{token}` | routes/web.php:31 |
| GET | `/search` | routes/web.php:130 |
| GET | `/search.json` | routes/web.php:131 |
| GET | `/setlang/{lang}` | routes/web.php:116 |
| GET | `/setpage.json` | routes/web.php:145 |
| POST | `/sms/callback` | routes/web.php:173 |
| GET | `/specauth/{user}` | routes/web.php:19 |
| GET | `/statistics` | routes/web.php:67 |
| GET | `/subsession` | routes/web.php:72 |
| GET | `/tournaments` | routes/web.php:154 |
| GET | `/tournaments/{tournament}` | routes/web.php:155 |

## Controllers (74)

| Class | Methods | File |
|---|---|---|
| ApiController | fractal, getStatusCode, setStatusCode, respondWithItem, respondWithCollection, respondWithPagination, getValidIncludes, respondWithSuccess, respondWithArray, respondWithError, errorForbidden, errorInternalError, errorNotFound, errorUnauthorized, errorWrongArgs | `app/Http/Controllers/Api/ApiController.php` |
| AuthController | login, invalidateToken, logout | `app/Http/Controllers/Api/Auth/AuthController.php` |
| RemindController | index | `app/Http/Controllers/Api/Auth/Password/RemindController.php` |
| ResetController | index, resetPassword | `app/Http/Controllers/Api/Auth/Password/ResetController.php` |
| RegistrationController | index, verifyEmail | `app/Http/Controllers/Api/Auth/RegistrationController.php` |
| PermissionsController | index, store, show, update, destroy | `app/Http/Controllers/Api/Authorization/PermissionsController.php` |
| RolePermissionsController | show, update | `app/Http/Controllers/Api/Authorization/RolePermissionsController.php` |
| RolesController | index, store, show, update, destroy | `app/Http/Controllers/Api/Authorization/RolesController.php` |
| BasicController | index, agent | `app/Http/Controllers/Api/BasicController.php` |
| CategoriesController | index | `app/Http/Controllers/Api/Categories/CategoriesController.php` |
| GamesController | index | `app/Http/Controllers/Api/Games/GamesController.php` |
| GameStatsController | pay, game, shift | `app/Http/Controllers/Api/GameStats/GameStatsController.php` |
| GeneralController | index, paysystems | `app/Http/Controllers/Api/GeneralController.php` |
| HappyHourController | index | `app/Http/Controllers/Api/HappyHourController.php` |
| JackpotsController | index | `app/Http/Controllers/Api/Jackpots/JackpotsController.php` |
| OpenShiftController | start_shift, info | `app/Http/Controllers/Api/OpenShiftController.php` |
| PincodessController | index, store, mass, update, destroy | `app/Http/Controllers/Api/PincodessController.php` |
| CreditController | index, creditsDeposit, pendingCashIN, edit, update, buy, delete | `app/Http/Controllers/Api/Player/CreditController.php` |
| LicenseController | AskForLicense, LicSaved | `app/Http/Controllers/Api/Player/LicenseController.php` |
| StatusController | checkUserLogin, checkUsecheckUserOnline, checkUserLoginSyn, apiLogin, getUserData, checkUserScore, loadShopBalance, loadInAmounts | `app/Http/Controllers/Api/Player/StatusController.php` |
| TicketController | PayoutTicket | `app/Http/Controllers/Api/Player/TicketController.php` |
| DetailsController | index, update, refunds, check, sms, balance | `app/Http/Controllers/Api/Profile/DetailsController.php` |
| ShopController | index, store, view, update, admin, currency, balance, shop_block, shop_unblock, destroy | `app/Http/Controllers/Api/ShopController.php` |
| TransactionsController | index | `app/Http/Controllers/Api/Transactions/TransactionsController.php` |
| ActivityController | index | `app/Http/Controllers/Api/Users/ActivityController.php` |
| BalanceController | balance | `app/Http/Controllers/Api/Users/BalanceController.php` |
| UsersController | index, store, mass, show, update, userIsBanned, destroy | `app/Http/Controllers/Api/Users/UsersController.php` |
| AtmControler | atmPing, activateUser, checkBarcodeAsync, saveBarcodeAsync, PendingCashIN, CashINAsync, forgotPass, resetPass, checkMagCardAsync, checkForPanic, pingServer, createUser, updateRecServer, checkServerCreditsAsync, createUserAsync, createUpdateCode, SaveSettings, checkSignInAsync, checkVoucherAsync, createWithdrawCodeAsync, CashOUTAsync | `app/Http/Controllers/Api/V2/AtmControler.php` |
| AtmController | index, atmPing, atmreadterminals, playerReadcredits | `app/Http/Controllers/Api/V2/AtmController.php` |
| CreditController | creditsDeposit, creditsWithdraw, creditsWithdrawAndCashOut, payoutTicket | `app/Http/Controllers/Api/V2/CreditController.php` |
| CreditController | creditsDeposit, creditsWithdraw, creditsWithdrawAndCashOut, payoutTicket | `app/Http/Controllers/Api/v3/CreditController.php` |
| Controller | — | `app/Http/Controllers/Controller.php` |
| ApiController | createNewApiKey, generateNewApiKey, deleteApiKey | `app/Http/Controllers/Utility/ApiController.php` |
| ActivityController | index, system, user, userActivity, clear, security | `app/Http/Controllers/Web/Backend/ActivityController.php` |
| ApiController | index, json, create, store, edit, update, delete, generate, security | `app/Http/Controllers/Web/Backend/ApiController.php` |
| ArticlesController | index, create, store, edit, update, delete, security | `app/Http/Controllers/Web/Backend/ArticlesController.php` |
| AtmController | index, createNewAtm, resetAtm, newApiKey, deleteATM, statusUpdate | `app/Http/Controllers/Web/Backend/AtmController.php` |
| AuthController | getLogin, postLogin, handleUserWasAuthenticated, getLogout, loginUsername, hasTooManyLoginAttempts, incrementLoginAttempts, retriesLeft, sendLockoutResponse, getLockoutErrorMessage, clearLoginAttempts, maxLoginAttempts, lockoutTime, getRegister, postRegister | `app/Http/Controllers/Web/Backend/Auth/AuthController.php` |
| CategoriesController | index, create, store, edit, update, delete, security | `app/Http/Controllers/Web/Backend/CategoriesController.php` |
| CreditController | index, create, store, edit, update, buy, payment, delete, security | `app/Http/Controllers/Web/Backend/CreditController.php` |
| DashboardController | index, shopIndex, start_shift, start_shift_print, transactions, game_stat, securities, securities_delete, securities_block, search, shift_stat, banks, banks_update, do_banks_update, invites, invite_status, invite_update, wheelfortune, wheelfortune_status, wheelfortune_update, generator, withdraw, withdraw_approve, withdraw_reject | `app/Http/Controllers/Web/Backend/DashboardController.php` |
| FaqsController | index, create, store, edit, update, delete, security | `app/Http/Controllers/Web/Backend/FaqsController.php` |
| GamesController | index, index_json, views, categories, view, create, store, edit, mass, go, server, update, clear_games, delete, security | `app/Http/Controllers/Web/Backend/GamesController.php` |
| HappyHourController | index, create, store, edit, update, delete, status, security | `app/Http/Controllers/Web/Backend/HappyHourController.php` |
| Helper | is_online | `app/Http/Controllers/Web/Backend/Helper.php` |
| InfoController | index, create, store, edit, update, delete, security | `app/Http/Controllers/Web/Backend/InfoController.php` |
| JPGController | index, edit, update, global, global_update | `app/Http/Controllers/Web/Backend/JPGController.php` |
| PermissionsController | index, create, store, edit, update, delete, saveRolePermissions, security | `app/Http/Controllers/Web/Backend/PermissionsController.php` |
| PincodeController | index, create, store, massadd, edit, update, delete, security | `app/Http/Controllers/Web/Backend/PincodeController.php` |
| ProfileController | index, updateDetails, updateAvatar, handleAvatarUpdate, updateAvatarExternal, updateLoginDetails, activity, sessions, invalidateSession, setshop, balance, security | `app/Http/Controllers/Web/Backend/ProfileController.php` |
| ProgressController | index, create, store, edit, update, delete, status, security | `app/Http/Controllers/Web/Backend/ProgressController.php` |
| RefundsController | index, create, store, edit, update, delete, security | `app/Http/Controllers/Web/Backend/RefundsController.php` |
| RolesController | index, create, store, edit, update, delete, security | `app/Http/Controllers/Web/Backend/RolesController.php` |
| RulesController | index, edit, update, security | `app/Http/Controllers/Web/Backend/RulesController.php` |
| SettingsController | general, update, updateSettings, optimization, gelete_stat, gelete_log, sync, shop_block, shop_unblock | `app/Http/Controllers/Web/Backend/SettingsController.php` |
| ShopsController_original | index, create, store, fast_shop, admin_create, admin_store, edit, update, get_demo, delete, hard_delete, balance, action | `app/Http/Controllers/Web/Backend/ShopsController_original.php` |
| ShopsController | index, create, store, fast_shop, admin_create, admin_store, edit, update, get_demo, delete, hard_delete, balance, action | `app/Http/Controllers/Web/Backend/ShopsController.php` |
| SMSBonusController | index, create, store, edit, update, delete, status, security | `app/Http/Controllers/Web/Backend/SMSBonusController.php` |
| SMSMailingController | index, create, store, edit, update, delete | `app/Http/Controllers/Web/Backend/SMSMailingController.php` |
| SupportController | index, create, store, answer, view, close, security | `app/Http/Controllers/Web/Backend/SupportController.php` |
| TerminalController | index, craeteTerminal, detailsTerminal, terminalUpdate, balanceAdd, balanceOut, ajaxPayTickets | `app/Http/Controllers/Web/Backend/TerminalController.php` |
| TournamentController | index, create, store, edit, update, games, delete, security | `app/Http/Controllers/Web/Backend/TournamentController.php` |
| UsersController | index, get_balance, tree, view, create, store, massadd, edit, send_phone_code, updateDetails, updateBalance, updateLimit, statistics, userIsBanned, specauth, back_login, updateAvatar, updateAvatarExternal, updateLoginDetails, delete, hard_delete, hasActivities, sessions, invalidateSession, action | `app/Http/Controllers/Web/Backend/UsersController.php` |
| WelcomeBonusController | index, edit, update, status, security | `app/Http/Controllers/Web/Backend/WelcomeBonusController.php` |
| AuthController | getBasicTheme, getLogin, postLogin, specauth, apiLogin, handleUserWasAuthenticated, getLogout, loginUsername, hasTooManyLoginAttempts, incrementLoginAttempts, retriesLeft, sendLockoutResponse, getLockoutErrorMessage, clearLoginAttempts, maxLoginAttempts, lockoutTime, getRegister, postRegister, checkUsername, confirmEmail | `app/Http/Controllers/Web/Frontend/Auth/AuthController.php` |
| PasswordController | getBasicTheme, forgotPassword, sendPasswordReminder, getReset, postReset, resetPassword | `app/Http/Controllers/Web/Frontend/Auth/PasswordController.php` |
| GamesController | index, balanceAdd, check_redirect, do_redirect, setpage, search_json, search, go, progress, faq, bonuses, bonus_conditions, server, subsession | `app/Http/Controllers/Web/Frontend/GamesController.php` |
| PagesController | new_license, new_license_post, jpstv, jpstv_json, error_license | `app/Http/Controllers/Web/Frontend/PagesController.php` |
| BtcPayServerController | index, redirect | `app/Http/Controllers/Web/Frontend/Payment/BtcPayServerController.php` |
| CoinbaseController | index, success, fail, wait | `app/Http/Controllers/Web/Frontend/Payment/CoinbaseController.php` |
| InterkassaController | index, success, fail, wait | `app/Http/Controllers/Web/Frontend/Payment/InterkassaController.php` |
| ProfileController | index, updateDetails, updatePassword, updateAvatar, handleAvatarUpdate, updateAvatarExternal, updateLoginDetails, activity, sessions, invalidateSession, daily_entry, pincode, phone, clear_phone, code, sms, reward, refunds, ajax, message, setlang, agree, contact_form, success, fail, withdraw | `app/Http/Controllers/Web/Frontend/ProfileController.php` |
| SMSController | index | `app/Http/Controllers/Web/Frontend/SMSController.php` |
| TournamentsController | index, view, security | `app/Http/Controllers/Web/Frontend/TournamentsController.php` |

## Models (4)

| Class | Table | Relations | File |
|---|---|---|---|
| CrudModel | — | — | `app/Model/CrudModel.php` |
| UserModel | — | — | `app/Model/UserModel.php` |
| Token | api_tokens | — | `app/Services/Auth/Api/Token.php` |
| Activity | user_activity | belongsTo:User | `app/Services/Logging/UserActivity/Activity.php` |

## Migrations (0)

| Table | Columns | File |
|---|---|---|

## SQL dump tables (0)

| Table | Columns | FKs | Indexes | File |
|---|---:|---:|---:|---|

## Jobs / commands / schedule

- Jobs: `app/Jobs/coinPaymentCallbackProccedJob.php`, `app/Jobs/CoinpaymentListener.php`, `app/Jobs/IPNHandlerCoinPaymentJob.php`, `app/Jobs/Job.php`, `app/Jobs/StartSync.php`, `app/Jobs/UpdateGames.php`, `app/Jobs/UpdateGamesLine.php`, `app/Jobs/UpdateHierarchyUsersCache.php`, `app/Jobs/UpdateTreeCache.php`
- Commands: —
- Schedule entries: 22
  - `app/Console/Kernel.php:7` protected function schedule(\Illuminate\Console\Scheduling\Schedule $schedule)
  - `app/Console/Kernel.php:9` $schedule->command('queue:work --daemon')->everyMinute()->withoutOverlapping();
  - `app/Console/Kernel.php:10` $schedule->call(function()
  - `app/Console/Kernel.php:13` })->daily();
  - `app/Console/Kernel.php:15` $schedule->call(new Schedules\Tournaments($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:16` $schedule->call(new Schedules\SMSBonuses($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:17` $schedule->call(new Schedules\Securities($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyFiveMinutes();
  - `app/Console/Kernel.php:18` $schedule->call(new Schedules\ShopCreates($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:19` $schedule->call(new Schedules\ShopDeletes($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:20` $schedule->call(new Schedules\Synchronization($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:21` $schedule->call(new Schedules\QuickShops($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:22` $schedule->call(new Schedules\HierarchyUsersCache($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyFiveMinutes();
  - `app/Console/Kernel.php:23` $schedule->call(new Schedules\TreeCache($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyFiveMinutes();
  - `app/Console/Kernel.php:24` $schedule->call(new Schedules\HotGamesCache($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyThreeHours();
  - `app/Console/Kernel.php:25` $schedule->call(new Schedules\BankDecrease($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyThreeHours();
  - `app/Console/Kernel.php:26` $schedule->call(new Schedules\Notifications($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:27` $schedule->call(new Schedules\ClearLogs($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:28` $schedule->call(new Schedules\GameEvents($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyFiveMinutes();
  - `app/Console/Kernel.php:29` $schedule->call(new Schedules\RemoveGamesWithoutFolder($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:30` $schedule->call(new Schedules\SMSMailings($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();
  - `app/Console/Kernel.php:31` $schedule->call(new Schedules\EveryFiveMinutesCleanUp($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyFiveMinutes();
  - `app/Console/Kernel.php:32` $schedule->call(new Schedules\EveryMinuteCleanUp($_obf_0D2F242F2D052B0938193F2D0D2F192F27160616153332))->everyMinute();

## Providers / integrations

- AppServiceProvider
- AuthServiceProvider
- BroadcastServiceProvider
- EventServiceProvider
- HtmlServiceProvider
- RouteServiceProvider
- SMSToServiceProvider

## Env keys (values redacted)

- `APP_ENV` = `production`
- `APP_DEBUG` = `false`
- `APP_KEY` = `***`
- `APP_URL` = `https://localhost`
- `DB_HOST` = `localhost`
- `DB_DATABASE` = `dbhere`
- `DB_USERNAME` = `dbuserhere`
- `DB_PASSWORD` = `***`
- `DB_PREFIX` = `w_`
- `CACHE_DRIVER` = `database`
- `SESSION_DRIVER` = `database`
- `QUEUE_DRIVER` = `database`
- `BROADCAST_DRIVER` = `log`
- `SESSION_LIFETIME` = `172800`
- `MAIL_DRIVER` = `smtp`
- `MAIL_HOST` = ``
- `MAIL_PORT` = `587`
- `MAIL_USERNAME` = ``
- `MAIL_PASSWORD` = `***`
- `MAIL_ENCRYPTION` = `tls`
- `MAIL_FROM_ADDRESS` = ``
- `MAIL_FROM_NAME` = `2g`
- `JWT_SECRET` = `***`
- `MIN_ADD` = `100`
- `MAX_ADD` = `1000000`
- `MAX_INVITES` = `10`
- `DEMO_KEY` = `***`

## Risk flags

- eval: 1 → `app/Games/JokerKingM/gs2c/common/games-html5/operator_logos/logo_info.js`
- base64: 9 → `app/Games/AztecKing/PragmaticLib/Jackpots.php`, `app/Games/BuffaloPGD/Server.php`, `app/Games/Crystal7sPGD/Server.php`, `app/Games/GreenShamrockPGD/Server.php`, `app/Games/LittleRubberDuckyPGD/Server.php`, `app/Games/MonsterFrenzyPGD/Server.php`, `app/Games/RagingFirePGD/Server.php`, `app/Support/helpers.php`, `composer-setup.php`
- gzinflate: 1 → `composer-setup.php`
- ioncube: 5 → `app/Games/AllAmericanPokerAM/GamesConfig.php`, `app/Games/BingoAM/GamesConfig.php`, `app/Games/BlackjackSurrenderPT/GamesConfig.php`, `app/Games/chillePMM/GamesConfig.php`, `composer-setup.php`
- hardcodedSecrets: 1 → `README.md`
- externalDomains: 55 → `login.loc`, `ww2.loc`, `goldsvet.org`, `www.youtube.com`, `grandxmega.com`, `grandxmega.net`, `api.telegram.org`, `t.me`, `cjp-dev.casinomodule.com`, `static.casinomodule.com`, `static-shared.casinomodule.com`, `studio.game-service.biz`
- missingMigrations: false

## Tests

- `tests/bootstrap.php`
- `tests/CreatesApplication.php`
- `tests/Feature/ExampleTest.php`
- `tests/TestCase.php`
- `tests/unit/ExampleTest.php`
