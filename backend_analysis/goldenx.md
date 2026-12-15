# Backend inventory — goldenx

- Generated: 2026-12-12T01:20:11.727Z
- Root: `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\Архив\golden-x-main`
- Framework: **Laravel ^7.29**
- PHP: `^7.2.5|^8.0`
- Files scanned: 225 (PHP 211)
- Routes: 176 · Controllers: 34 · Models: 37 · Migrations: 1 · SQL tables: 0

## Composer
```json
{
  "name": "laravel/laravel",
  "description": "The Laravel Framework.",
  "require": {
    "php": "^7.2.5|^8.0",
    "fideloper/proxy": "^4.4",
    "fruitcake/laravel-cors": "^2.0",
    "guzzlehttp/guzzle": "^6.3.1|^7.0.1",
    "intervention/image": "^2.7",
    "laravel/framework": "^7.29",
    "laravel/socialite": "^5.2",
    "laravel/tinker": "^2.5",
    "laravel/ui": "^2.5",
    "predis/predis": "^1.1",
    "socialiteproviders/google": "^4.1",
    "socialiteproviders/telegram": "^4.1",
    "socialiteproviders/vkontakte": "^4.2",
    "socialiteproviders/yandex": "^4.1",
    "telegram-bot/api": "^2.3",
    "vkcom/vk-php-sdk": "^5.101",
    "wisembly/elephant.io": "^3.3"
  },
  "requireDev": {
    "facade/ignition": "^2.0",
    "fakerphp/faker": "^1.9.1",
    "mockery/mockery": "^1.3.1",
    "nunomaduro/collision": "^4.3",
    "phpunit/phpunit": "^8.5.8|^9.3.3"
  }
}
```

## Feature evidence (keyword scan — verify manually)

| Feature | Files | Sample evidence |
|---|---:|---|
| auth | 85 | `app/BoomCity.php`, `app/Console/Kernel.php`, `app/Exceptions/Handler.php` |
| jwt | 1 | `resources/views/layouts/svg_dice.blade.php` |
| sanctum | 0 | — |
| twofa | 1 | `resources/views/layouts/svg_dice.blade.php` |
| wallet | 55 | `app/Classes/ServerHandler.php`, `app/HistoryBalance.php`, `app/Http/Controllers/AdminController.php` |
| ledger | 7 | `app/Http/Controllers/PaymentController.php`, `app/Http/Controllers/Slots/CreditController.php`, `app/Http/Controllers/Slots/DebitController.php` |
| deposit | 14 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/GeneralController.php`, `app/Http/Controllers/PaymentController.php` |
| withdraw | 42 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/CoinController.php`, `app/Http/Controllers/Controller.php` |
| kyc | 17 | `app/Classes/VkApi.php`, `app/Http/Controllers/Auth/VerificationController.php`, `app/Http/Middleware/VerifyCsrfToken.php` |
| bonus | 42 | `app/Classes/ServerHandler.php`, `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/CoinController.php` |
| affiliate | 0 | — |
| vip | 4 | `app/Http/Controllers/ChatController.php`, `resources/views/layouts/app.blade.php`, `resources/views/refs.blade.php` |
| mission | 0 | — |
| spin | 17 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/BoomCityController.php`, `app/Http/Controllers/Controller.php` |
| sports | 3 | `config/mail.php`, `config/session.php`, `resources/views/layouts/svg_dice.blade.php` |
| livecasino | 1 | `resources/views/slots.blade.php` |
| gameLaunch | 55 | `app/Classes/ServerHandler.php`, `app/Classes/VkApi.php`, `app/Http/Controllers/AdminController.php` |
| providers | 18 | `app/Http/Controllers/Auth/ConfirmPasswordController.php`, `app/Http/Controllers/Auth/LoginController.php`, `app/Http/Controllers/Auth/RegisterController.php` |
| gateway | 16 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/Controller.php`, `app/Http/Controllers/GeneralController.php` |
| pix | 0 | — |
| crypto | 9 | `app/Http/Controllers/PaymentController.php`, `resources/views/admin/layouts/horizontal.blade.php`, `resources/views/auth/login.blade.php` |
| webhook | 26 | `app/Classes/ServerHandler.php`, `app/Http/Controllers/ChatController.php`, `app/Http/Controllers/CoinController.php` |
| queue | 7 | `app/Http/Controllers/AdminController.php`, `app/Jobs/AuthUser.php`, `app/Jobs/CloseNewYear.php` |
| scheduler | 1 | `app/Console/Kernel.php` |
| admin | 67 | `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/ChatController.php`, `app/Http/Controllers/Controller.php` |
| cms | 57 | `app/ActivePromo.php`, `app/DepPromo.php`, `app/Http/Controllers/AdminController.php` |
| tournament | 1 | `config/app.php` |
| chatbot | 60 | `app/Classes/ServerHandler.php`, `app/Http/Controllers/AdminController.php`, `app/Http/Controllers/Auth/RegisterController.php` |
| i18n | 27 | `app/Http/Controllers/Controller.php`, `app/Http/Controllers/cpayeer.php`, `app/Http/Controllers/SlotsController.php` |
| bengali | 0 | — |

## Routes (176)

| Method | Path | File:Line |
|---|---|---|
| ANY | `/` | routes/web.php:275 |
| ANY | `/{gameId}` | routes/web.php:277 |
| ANY | `/{gameId}-{demo}` | routes/web.php:276 |
| ANY | `/{page?}` | routes/web.php:288 |
| GET | `/123141` | routes/web.php:123 |
| POST | `/add/demobalance` | routes/web.php:44 |
| GET | `/admin_old/{page?}/{dop?}` | routes/web.php:263 |
| GET | `/admin/{page?}/{dop?}` | routes/web.php:268 |
| POST | `/admin/addrandom` | routes/web.php:205 |
| POST | `/admin/addrepost` | routes/web.php:194 |
| POST | `/admin/addstatus` | routes/web.php:198 |
| POST | `/admin/addSystemDeposit` | routes/web.php:246 |
| POST | `/admin/addSystemWithdraw` | routes/web.php:248 |
| POST | `/admin/changeBan` | routes/web.php:236 |
| POST | `/admin/changePay` | routes/web.php:240 |
| POST | `/admin/changeWithdraw` | routes/web.php:242 |
| POST | `/admin/chart` | routes/web.php:234 |
| POST | `/admin/createDepPromo` | routes/web.php:255 |
| POST | `/admin/createPromo` | routes/web.php:252 |
| POST | `/admin/createTournier` | routes/web.php:261 |
| POST | `/admin/deleteDepPromo` | routes/web.php:256 |
| POST | `/admin/deletePromo` | routes/web.php:253 |
| POST | `/admin/deleterepost` | routes/web.php:195 |
| POST | `/admin/deletestatus` | routes/web.php:199 |
| POST | `/admin/deleteSystemDeposit` | routes/web.php:245 |
| POST | `/admin/deleteSystemWithdraw` | routes/web.php:249 |
| POST | `/admin/deleteUser` | routes/web.php:237 |
| POST | `/admin/deppromo/all` | routes/web.php:208 |
| POST | `/admin/editrepost` | routes/web.php:196 |
| POST | `/admin/editstatus` | routes/web.php:200 |
| POST | `/admin/getBalance` | routes/web.php:190 |
| POST | `/admin/getdatefromdate` | routes/web.php:221 |
| POST | `/admin/givebonuscoin` | routes/web.php:188 |
| POST | `/admin/givebonusmines` | routes/web.php:187 |
| POST | `/admin/givebonusshoot` | routes/web.php:189 |
| POST | `/admin/historypromo/all` | routes/web.php:207 |
| POST | `/admin/infopromo` | routes/web.php:215 |
| POST | `/admin/infouser` | routes/web.php:214 |
| POST | `/admin/loaduser` | routes/web.php:219 |
| POST | `/admin/pagelist` | routes/web.php:211 |
| POST | `/admin/pagelistuser` | routes/web.php:212 |
| POST | `/admin/pageuser` | routes/web.php:224 |
| POST | `/admin/pageuser_top_profit` | routes/web.php:232 |
| POST | `/admin/pageuser_top_ref` | routes/web.php:229 |
| POST | `/admin/payments/all` | routes/web.php:202 |
| POST | `/admin/promo/all` | routes/web.php:206 |
| POST | `/admin/random/all` | routes/web.php:204 |
| POST | `/admin/resetBank` | routes/web.php:259 |
| POST | `/admin/saveban` | routes/web.php:225 |
| POST | `/admin/saveSetting` | routes/web.php:258 |
| POST | `/admin/saveSystemDeposit` | routes/web.php:244 |
| POST | `/admin/saveSystemWithdraw` | routes/web.php:250 |
| POST | `/admin/saveUser` | routes/web.php:238 |
| POST | `/admin/searchmultuser` | routes/web.php:217 |
| POST | `/admin/searchuser` | routes/web.php:226 |
| GET | `/admin/support` | routes/web.php:264 |
| GET | `/admin/support/{id}` | routes/web.php:267 |
| GET | `/admin/support/close/{id}` | routes/web.php:265 |
| GET | `/admin/support/send/{id}` | routes/web.php:266 |
| POST | `/admin/updateauto` | routes/web.php:192 |
| POST | `/admin/user/all` | routes/web.php:223 |
| POST | `/admin/user/top_refs_profit` | routes/web.php:231 |
| POST | `/admin/user/top_refs_ref` | routes/web.php:228 |
| POST | `/admin/withdraws/all` | routes/web.php:209 |
| POST | `/balance/get` | routes/web.php:47 |
| POST | `/bonus/checktg` | routes/web.php:57 |
| POST | `/bonus/get` | routes/web.php:54 |
| POST | `/bonus/ref` | routes/web.php:58 |
| POST | `/bonus/tg` | routes/web.php:56 |
| POST | `/bonus/vk` | routes/web.php:55 |
| POST | `/boom_city/get` | routes/web.php:72 |
| ANY | `/callback` | routes/web.php:272 |
| GET | `/cashhuntfinish` | routes/web.php:98 |
| POST | `/change/balance` | routes/web.php:43 |
| POST | `/chat/ban` | routes/web.php:64 |
| POST | `/chat/delete` | routes/web.php:63 |
| POST | `/chat/get` | routes/web.php:60 |
| POST | `/chat/send` | routes/web.php:61 |
| POST | `/chat/sendsticker` | routes/web.php:62 |
| POST | `/coin/bet` | routes/web.php:166 |
| POST | `/coin/finish` | routes/web.php:169 |
| POST | `/coin/get` | routes/web.php:167 |
| POST | `/coin/play` | routes/web.php:168 |
| POST | `/crash/bet` | routes/web.php:160 |
| POST | `/crash/boom` | routes/web.php:162 |
| POST | `/crash/get` | routes/web.php:159 |
| POST | `/crash/give` | routes/web.php:161 |
| POST | `/crash/go` | routes/web.php:163 |
| POST | `/createPromoTG` | routes/web.php:6 |
| POST | `/deposit/checkstatus` | routes/web.php:109 |
| POST | `/deposit/go` | routes/web.php:108 |
| GET | `/deposit/result` | routes/web.php:110 |
| POST | `/deposit/resultexx` | routes/web.php:114 |
| POST | `/deposit/resultfk` | routes/web.php:115 |
| POST | `/deposit/resultlinepay` | routes/web.php:118 |
| GET | `/deposit/resultpaypalych` | routes/web.php:117 |
| POST | `/deposit/resultpiastrix` | routes/web.php:116 |
| POST | `/deposit/resultqpppay123` | routes/web.php:113 |
| POST | `/deposit/resultrub` | routes/web.php:111 |
| POST | `/deposit/resultruka` | routes/web.php:112 |
| POST | `/dice/play` | routes/web.php:89 |
| GET | `/generate_jackpotnumber` | routes/web.php:97 |
| GET | `/generate_number_x100` | routes/web.php:94 |
| GET | `/generate_number_x30` | routes/web.php:91 |
| ANY | `/getGames` | routes/web.php:274 |
| ANY | `/getUrl` | routes/web.php:273 |
| GET | `/go/{ref_id}` | routes/web.php:13 |
| GET | `/google_auth` | routes/web.php:39 |
| GET | `/google/auth/callback` | routes/web.php:40 |
| POST | `/history/games` | routes/web.php:150 |
| POST | `/jackpot/all` | routes/web.php:78 |
| POST | `/jackpot/bet` | routes/web.php:80 |
| POST | `/jackpot/get` | routes/web.php:79 |
| POST | `/jackpot/selecthunt` | routes/web.php:81 |
| POST | `/keno/bet` | routes/web.php:74 |
| POST | `/keno/bonusgo` | routes/web.php:185 |
| POST | `/keno/get` | routes/web.php:75 |
| POST | `/keno/go` | routes/web.php:184 |
| GET | `/logout` | routes/web.php:280 |
| POST | `/newmines/autoclick` | routes/web.php:86 |
| POST | `/newmines/click` | routes/web.php:85 |
| POST | `/newmines/finish` | routes/web.php:87 |
| POST | `/newmines/get` | routes/web.php:84 |
| POST | `/newmines/start` | routes/web.php:83 |
| POST | `/promo/act` | routes/web.php:145 |
| POST | `/promo/create` | routes/web.php:152 |
| GET | `/refid/login/new/{id}` | routes/web.php:17 |
| POST | `/refs/change` | routes/web.php:155 |
| POST | `/repost/all` | routes/web.php:100 |
| POST | `/repost/change` | routes/web.php:154 |
| POST | `/shoot/cashhuntstart` | routes/web.php:175 |
| POST | `/shoot/crazystart` | routes/web.php:176 |
| POST | `/shoot/get` | routes/web.php:174 |
| POST | `/shoot/go` | routes/web.php:173 |
| POST | `/shoot/start` | routes/web.php:172 |
| POST | `/status/all` | routes/web.php:104 |
| POST | `/suppo1rt` | routes/web.php:52 |
| POST | `/support/close` | routes/web.php:286 |
| GET | `/support/create` | routes/web.php:282 |
| POST | `/support/create` | routes/web.php:284 |
| GET | `/support/login/new/{id}` | routes/web.php:289 |
| POST | `/support/send` | routes/web.php:285 |
| GET | `/support/view/{id}` | routes/web.php:283 |
| POST | `/systemdeps/all` | routes/web.php:105 |
| POST | `/systemwithdraws/all` | routes/web.php:106 |
| GET | `/telegram/login/new/{id}` | routes/web.php:7 |
| GET | `/tg_auth` | routes/web.php:33 |
| GET | `/tg/auth/callback` | routes/web.php:34 |
| ANY | `/tournier/{id}` | routes/web.php:281 |
| POST | `/transfer/getuser` | routes/web.php:147 |
| POST | `/transfer/go` | routes/web.php:148 |
| POST | `/update_card` | routes/web.php:46 |
| POST | `/user/changeName` | routes/web.php:50 |
| POST | `/user/changePhoto` | routes/web.php:49 |
| GET | `/vk_auth` | routes/web.php:30 |
| POST | `/vk_bot_callback` | routes/web.php:23 |
| GET | `/vk/auth/callback` | routes/web.php:31 |
| POST | `/wallet/gethistory` | routes/web.php:144 |
| POST | `/wheel/bet` | routes/web.php:67 |
| POST | `/wheel/get` | routes/web.php:66 |
| POST | `/wheel/go` | routes/web.php:181 |
| GET | `/wincrash` | routes/web.php:164 |
| GET | `/winkeno` | routes/web.php:76 |
| POST | `/winter/start` | routes/web.php:178 |
| GET | `/winwheel` | routes/web.php:92 |
| GET | `/winx100` | routes/web.php:95 |
| POST | `/withdraw_fk_noty` | routes/web.php:157 |
| POST | `/withdraw/cansel` | routes/web.php:121 |
| POST | `/withdraw/go` | routes/web.php:120 |
| POST | `/withdrawRub` | routes/web.php:102 |
| POST | `/x100/bet` | routes/web.php:69 |
| POST | `/x100/bonusgo` | routes/web.php:183 |
| POST | `/x100/get` | routes/web.php:70 |
| POST | `/x100/go` | routes/web.php:182 |
| GET | `/yandex_auth` | routes/web.php:36 |
| GET | `/yandex/auth/callback` | routes/web.php:37 |

## Controllers (34)

| Class | Methods | File |
|---|---|---|
| AdminController | getBalance, createTournier, addSystemWithdraw, deleteSystemWithdraw, saveSystemWithdraw, addSystemDeposit, deleteSystemDeposit, saveSystemDeposit, changeWithdraw, resetBank, saveSetting, deleteDepPromo, createDepPromo, deletePromo, createPromo, changeBan, deleteUser, saveUser, changePay, statusBonus, chart, withdrawFkNoty, requestGamePay, gamepayAddWallet, gamepayWallets, giveBonusMines, giveBonusShoot, giveBonusCoin, editStatus, editRepost, addRandom, addStatus, addRepost, getDateFromDate, infoUser, updateAuto, loadUser, searchMultUser, infoPromo, deleteStatus, deleteRepost, saveBan, searchUser, generatePanigate, pageList, pageListUser, userAllTopRef, userAllTopProfit, userAll, paymentsAll, withdrawsAll, promoAll, promoDepAll, promoHistoryAll, systemWithdrawsAll, systemDepsAll, randomAll, statusAll, repostAll, getChartStat | `app/Http/Controllers/AdminController.php` |
| ConfirmPasswordController | — | `app/Http/Controllers/Auth/ConfirmPasswordController.php` |
| ForgotPasswordController | — | `app/Http/Controllers/Auth/ForgotPasswordController.php` |
| LoginController | — | `app/Http/Controllers/Auth/LoginController.php` |
| RegisterController | validator, create | `app/Http/Controllers/Auth/RegisterController.php` |
| ResetPasswordController | — | `app/Http/Controllers/Auth/ResetPasswordController.php` |
| VerificationController | — | `app/Http/Controllers/Auth/VerificationController.php` |
| BoomCityController | get | `app/Http/Controllers/BoomCityController.php` |
| ChatController | get, smile, delete, ban, promoPublish1, sendSticker, postMessage, object_to_array | `app/Http/Controllers/ChatController.php` |
| CoinController | finish, play, get, bet | `app/Http/Controllers/CoinController.php` |
| Controller | changePhoto, changeName, getIp, testPublishInGroup, testVk, changeBalance, winterStart, addDemoBalance, updateCard, historyGames, refsChange, repostChange, promoAct, transferGetUser, promoCreate, transferGo, getHistory, balanceGet, bonusRef, bonusCheckTg, bonusGetTg, isMessages, bonusGetVk, bonusGet | `app/Http/Controllers/Controller.php` |
| cpayeer | isAuth, getResponse, getPaySystems, initOutput, output, getHistoryInfo, getHistoryAll, getBalance, getErrors, transfer, SetLang, getShopOrderInfo, checkUser, getExchangeRate, merchant | `app/Http/Controllers/cpayeer.php` |
| CrashController | boom, winner, bet, winCrash, give, get | `app/Http/Controllers/CrashController.php` |
| DiceController | generate_string, play | `app/Http/Controllers/DiceController.php` |
| GeneralController | page, tournier_page, admin_page, admin_page_old, paginate, createPromoTG | `app/Http/Controllers/GeneralController.php` |
| HomeController | index | `app/Http/Controllers/HomeController.php` |
| JackpotController | random_color_part, random_color, get, all, getKey, randNumber, generateJackpotNumber, chance, cashHuntFinish, selectHunt, bet | `app/Http/Controllers/JackpotController.php` |
| KenoController | bonusGo, go, winKeno, get, bet | `app/Http/Controllers/KenoController.php` |
| MinesController1 | getCoeff, autoClick, click, get, finish, generate_string, start | `app/Http/Controllers/MinesController1.php` |
| New | getCoeff, autoClick, click, get, finish, generate_string, start | `app/Http/Controllers/New.php` |
| NewMinesController | getCoeff, autoClick, click, get, finish, generate_string, start | `app/Http/Controllers/NewMinesController.php` |
| Old | getCoeff, autoClick, click, get, finish, generate_string, start | `app/Http/Controllers/Old.php` |
| PaymentController | resultLinePay, getIP, resultPaypalych, resultFK, resultRukassa, resultExwave, resultRubpay, resultQpay, resultPiastrix, statusBonus, result, requestGamePay, checkStatus, go | `app/Http/Controllers/PaymentController.php` |
| ShootController | selectGoodNumber, start, cashHuntGo, crazyStart, get, go, all, find | `app/Http/Controllers/ShootController.php` |
| AuthController | initAuth, initSession, getUser | `app/Http/Controllers/Slots/AuthController.php` |
| CreditController | credit, getUser, userUpdateAmount | `app/Http/Controllers/Slots/CreditController.php` |
| DebitController | debit, userUpdateAmount, userUpdateGameTokenDate, getUser | `app/Http/Controllers/Slots/DebitController.php` |
| FeaturesController | getFeatures, activateFeatures, updateFeatures, endFeatures, getUser | `app/Http/Controllers/Slots/FeaturesController.php` |
| SlotsController | getGames, getGameURI, game, callback | `app/Http/Controllers/SlotsController.php` |
| SocialController | index, callback, tg_index, tg_callback, yandex_index, yandex_callback, google_index, google_callback | `app/Http/Controllers/SocialController.php` |
| SupportController | create, view, admin_view, list_tickets, createTicket, adminClose, cloaseTicket, sendTicket, adminSend | `app/Http/Controllers/SupportController.php` |
| WheelController | get, getKey, randNumber, searchNumber, generateNumber, go, winWheel, bet | `app/Http/Controllers/WheelController.php` |
| WithdrawController | go, cansel, withdrawRub | `app/Http/Controllers/WithdrawController.php` |
| X100Controller | go, bonusGo, getKey, randNumber, searchNumber, generateNumber, winWheel, get, bet | `app/Http/Controllers/X100Controller.php` |

## Models (37)

| Class | Table | Relations | File |
|---|---|---|---|
| ActivePromo | — | — | `app/ActivePromo.php` |
| Authorization | — | — | `app/Authorization.php` |
| BoomCity | boom_city | — | `app/BoomCity.php` |
| Coin | coin | — | `app/Coin.php` |
| Crash | crash | — | `app/Crash.php` |
| DepPromo | dep_promo | — | `app/DepPromo.php` |
| Game | — | — | `app/Game.php` |
| HistoryBalance | — | — | `app/HistoryBalance.php` |
| Jackpot | jackpot | — | `app/Jackpot.php` |
| JackpotHistory | jackpot_history | — | `app/JackpotHistory.php` |
| Keno | keno | — | `app/Keno.php` |
| KenoHistory | — | — | `app/KenoHistory.php` |
| Message | — | — | `app/Message.php` |
| MinesGame | — | — | `app/MinesGame.php` |
| Payment | — | — | `app/Payment.php` |
| Posts | posts | — | `app/Posts.php` |
| Promo | promo | — | `app/Promo.php` |
| RandomKey | — | — | `app/RandomKey.php` |
| Repost | repost | — | `app/Repost.php` |
| ResultRandom | results_random | — | `app/ResultRandom.php` |
| Setting | — | — | `app/Setting.php` |
| Shoot | shoot | — | `app/Shoot.php` |
| Slots | — | — | `app/Slots.php` |
| Status | status | — | `app/Status.php` |
| SystemDep | system_dep | — | `app/SystemDep.php` |
| SystemWithdraw | system_withdraw | — | `app/SystemWithdraw.php` |
| Ticket | — | — | `app/Ticket.php` |
| TicketMessage | — | — | `app/TicketMessage.php` |
| Tourniers | tourniers | — | `app/Tourniers.php` |
| TournierTable | tournier_table | — | `app/TournierTable.php` |
| User | — | — | `app/User.php` |
| UserRepost | — | — | `app/UserRepost.php` |
| Wheel | — | — | `app/Wheel.php` |
| WheelAnti | wheel_anti | — | `app/WheelAnti.php` |
| Withdraw | — | — | `app/Withdraw.php` |
| X100 | x100 | — | `app/X100.php` |
| X100Anti | x100_anti | — | `app/X100Anti.php` |

## Migrations (1)

| Table | Columns | File |
|---|---|---|
| jobs | bigIncrements:id, string:queue, longText:payload, unsignedTinyInteger:attempts, unsignedInteger:reserved_at, unsignedInteger:available_at, unsignedInteger:created_at | `database/migrations/2021_10_07_203111_create_jobs_table.php` |

## SQL dump tables (0)

| Table | Columns | FKs | Indexes | File |
|---|---:|---:|---:|---|

## Jobs / commands / schedule

- Jobs: `app/Jobs/AuthUser.php`, `app/Jobs/CloseNewYear.php`, `app/Jobs/NewYear.php`, `app/Jobs/UpdatePromo.php`, `app/Jobs/UpdateTournier.php`
- Commands: —
- Schedule entries: 2
  - `app/Console/Kernel.php:25` protected function schedule(Schedule $schedule)
  - `app/Console/Kernel.php:27` // $schedule->command('inspire')->hourly();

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
- `DB_CONNECTION` = `mysql`
- `DB_HOST` = `127.0.0.1`
- `DB_PORT` = `3306`
- `DB_DATABASE` = `laravel`
- `DB_USERNAME` = `root`
- `DB_PASSWORD` = `***`
- `BROADCAST_DRIVER` = `log`
- `CACHE_DRIVER` = `file`
- `QUEUE_CONNECTION` = `sync`
- `SESSION_DRIVER` = `file`
- `SESSION_LIFETIME` = `120`
- `REDIS_HOST` = `127.0.0.1`
- `REDIS_PASSWORD` = `***`
- `REDIS_PORT` = `6379`
- `MAIL_MAILER` = `smtp`
- `MAIL_HOST` = `smtp.mailtrap.io`
- `MAIL_PORT` = `2525`
- `MAIL_USERNAME` = `null`
- `MAIL_PASSWORD` = `***`
- `MAIL_ENCRYPTION` = `null`
- `MAIL_FROM_ADDRESS` = `null`
- `MAIL_FROM_NAME` = `"${APP_NAME}"`
- `AWS_ACCESS_KEY_ID` = `***`
- `AWS_SECRET_ACCESS_KEY` = `***`
- `AWS_DEFAULT_REGION` = `us-east-1`
- `AWS_BUCKET` = ``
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
- hardcodedSecrets: 2 → `app/Classes/ServerHandler.php`, `server/app_old.js`
- externalDomains: 52 → `api.vk.com`, `api.freekassa.ru`, `rubpay.io`, `oplatalift.site`, `payeer.com`, `api.random.org`, `pay.freekassa.ru`, `api.qpay.su`, `qiwi.com`, `lk.rukassa.pro`, `api.exwave.io`, `rubpay.ru`
- missingMigrations: false

## Tests

- `tests/CreatesApplication.php`
- `tests/Feature/ExampleTest.php`
- `tests/TestCase.php`
- `tests/Unit/ExampleTest.php`
