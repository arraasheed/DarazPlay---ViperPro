# Backend inventory — viperpro-source

- Generated: 2026-12-12T01:20:12.080Z
- Root: `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\Viper_Pro_Download_12-12-26\ViperPro_Casino\codigo fonte`
- Framework: **Laravel ^10.10**
- PHP: `^8.1`
- Files scanned: 581 (PHP 467)
- Routes: 72 · Controllers: 103 · Models: 39 · Migrations: 51 · SQL tables: 0

## Composer
```json
{
  "name": "laravel/laravel",
  "description": "The skeleton application for the Laravel framework.",
  "require": {
    "php": "^8.1",
    "ext-curl": "*",
    "ext-intl": "*",
    "ext-libxml": "*",
    "ext-simplexml": "*",
    "althinect/filament-spatie-roles-permissions": "^2.2",
    "aymanalhattami/filament-page-with-sidebar": "*",
    "beyondcode/laravel-websockets": "^1.14",
    "creagia/filament-code-field": "^2.0",
    "filament/filament": "^3.1",
    "filament/widgets": "^3.1",
    "guzzlehttp/guzzle": "^7.2",
    "jackiedo/dotenv-editor": "^2.1",
    "laravel/framework": "^10.10",
    "laravel/sanctum": "^3.2",
    "laravel/socialite": "^5.10",
    "laravel/tinker": "^2.8",
    "laravellegends/pt-br-validator": "^10.0",
    "nwidart/laravel-modules": "^10.0",
    "pusher/pusher-php-server": "^7.2",
    "ramsey/uuid": "^4.7",
    "spatie/laravel-permission": "^6.1",
    "stripe/stripe-php": "^13.6",
    "tymon/jwt-auth": "^2.0",
    "ext-zip": "*"
  },
  "requireDev": {
    "fakerphp/faker": "^1.9.1",
    "laravel/pint": "^1.0",
    "laravel/sail": "^1.18",
    "mockery/mockery": "^1.4.4",
    "nunomaduro/collision": "^7.0",
    "phpunit/phpunit": "^10.1",
    "spatie/laravel-ignition": "^2.0"
  }
}
```

## Feature evidence (keyword scan — verify manually)

| Feature | Files | Sample evidence |
|---|---:|---|
| auth | 118 | `app/Console/Kernel.php`, `app/Exceptions/Handler.php`, `app/Filament/Pages/AdvancedPage.php` |
| jwt | 12 | `app/Http/Controllers/Api/Auth/AuthController.php`, `app/Http/Kernel.php`, `app/Http/Middleware/JwtMiddleWare.php` |
| sanctum | 7 | `app/Models/User.php`, `bootstrap/cache/packages.php`, `bootstrap/cache/services.php` |
| twofa | 0 | — |
| wallet | 78 | `app/Enums/Games2ApiErrorsEnum.php`, `app/Filament/Pages/DashboardAdmin.php`, `app/Filament/Pages/Settings.php` |
| ledger | 30 | `app/Helpers/Core.php`, `app/Http/Controllers/Api/Gateways/StripeController.php`, `app/Http/Controllers/Api/Wallet/DepositController.php` |
| deposit | 53 | `app/Filament/Pages/Settings.php`, `app/Filament/Resources/DepositResource.php`, `app/Filament/Resources/DepositResource/Pages/CreateDeposit.php` |
| withdraw | 55 | `app/Filament/Pages/Settings.php`, `app/Filament/Pages/SuitPayPaymentPage.php`, `app/Filament/Resources/AffiliateWithdrawResource.php` |
| kyc | 74 | `app/Filament/Pages/AdvancedPage.php`, `app/Filament/Pages/GamesKeyPage.php`, `app/Filament/Pages/GatewayPage.php` |
| bonus | 74 | `app/Filament/Pages/Settings.php`, `app/Filament/Resources/MissionResource.php`, `app/Filament/Resources/SettingResource.php` |
| affiliate | 52 | `app/Filament/Pages/DashboardAdmin.php`, `app/Filament/Resources/AffiliateWithdrawResource.php`, `app/Filament/Resources/AffiliateWithdrawResource/Pages/CreateAffiliateWithdraw.php` |
| vip | 14 | `app/Filament/Resources/SettingResource.php`, `app/Filament/Resources/SettingResource/Pages/BonusSetting.php`, `app/Filament/Resources/VipResource.php` |
| mission | 72 | `app/Filament/Pages/DashboardAdmin.php`, `app/Filament/Pages/Settings.php`, `app/Filament/Resources/MissionResource.php` |
| spin | 112 | `app/Filament/Pages/Settings.php`, `app/Filament/Pages/SettingSpin.php`, `app/Filament/Resources/GameResource.php` |
| sports | 36 | `app/Events/SportBetEvent.php`, `app/Events/SportFixtureEvent.php`, `app/Events/SportOddsEvent.php` |
| livecasino | 1 | `app/Traits/Providers/WorldSlotTrait.php` |
| gameLaunch | 64 | `app/Filament/Pages/GamesKeyPage.php`, `app/Helpers/Core.php`, `app/Http/Controllers/Api/Auth/AuthController.php` |
| providers | 111 | `app/Console/Commands/Games/FiversGamesList.php`, `app/Console/Commands/Games/FiversProviderList.php`, `app/Console/Commands/Games/Games2ApiList.php` |
| gateway | 48 | `app/Filament/Pages/GatewayPage.php`, `app/Filament/Pages/SuitPayPaymentPage.php`, `app/Filament/Resources/DepositResource.php` |
| pix | 14 | `app/Filament/Pages/SuitPayPaymentPage.php`, `app/Filament/Resources/AffiliateWithdrawResource.php`, `app/Filament/Resources/WithdrawalResource.php` |
| crypto | 17 | `app/Models/Wallet.php`, `database/migrations/2023_11_07_210310_create_wallets_table.php`, `package-lock.json` |
| webhook | 32 | `app/Exceptions/Handler.php`, `app/Filament/Pages/GatewayPage.php`, `app/Http/Controllers/Api/Games/GameController.php` |
| queue | 2 | `app/Notifications/NewDepositNotification.php`, `app/Notifications/NewWithdrawalNotification.php` |
| scheduler | 1 | `app/Console/Kernel.php` |
| admin | 140 | `app/Filament/Pages/AdvancedPage.php`, `app/Filament/Pages/DashboardAdmin.php`, `app/Filament/Pages/GamesKeyPage.php` |
| cms | 159 | `app/Filament/Pages/AdvancedPage.php`, `app/Filament/Pages/DashboardAdmin.php`, `app/Filament/Pages/GamesKeyPage.php` |
| tournament | 4 | `config/app.php`, `config/jwt.php`, `config/logging.php` |
| chatbot | 161 | `app/Filament/Pages/AdvancedPage.php`, `app/Filament/Pages/DashboardAdmin.php`, `app/Filament/Pages/GamesKeyPage.php` |
| i18n | 38 | `app/Filament/Pages/LayoutCssCustom.php`, `app/Filament/Resources/PermissionResource/RelationManager/RoleRelationManager.php`, `app/Filament/Resources/RoleResource/RelationManager/PermissionRelationManager.php` |
| bengali | 0 | — |

## Routes (72)

| Method | Path | File:Line |
|---|---|---|
| GET | `/{view}` | routes/groups/layouts/app.php:7 |
| GET | `/api/casinos/games` | routes/groups/api/games/index.php:30 |
| GET | `/api/categories` | routes/groups/api/categories/index.php:6 |
| ANY | `/api/featured/games` | routes/groups/api/games/index.php:18 |
| POST | `/api/forget-password` | routes/groups/api/auth/auth.php:11 |
| GET | `/api/games/all` | routes/groups/api/games/index.php:9 |
| POST | `/api/games/favorite/{id}` | routes/groups/api/games/index.php:11 |
| POST | `/api/games/like/{id}` | routes/groups/api/games/index.php:12 |
| GET | `/api/games/single/{id}` | routes/groups/api/games/index.php:10 |
| POST | `/api/login` | routes/groups/api/auth/auth.php:8 |
| POST | `/api/logout` | routes/groups/api/auth/auth.php:17 |
| POST | `/api/me` | routes/groups/api/auth/auth.php:18 |
| APIRESOURCE | `/api/missions` | routes/groups/api/missions/mission.php:6 |
| APIRESOURCE | `/api/missionsusers` | routes/groups/api/missions/missionuser.php:6 |
| GET | `/api/profile` | routes/groups/api/profile/profile.php:7 |
| GET | `/api/profile/affiliates` | routes/groups/api/profile/affiliates.php:9 |
| GET | `/api/profile/affiliates/generate` | routes/groups/api/profile/affiliates.php:10 |
| POST | `/api/profile/affiliates/request` | routes/groups/api/profile/affiliates.php:11 |
| GET | `/api/profile/favorites` | routes/groups/api/profile/favorites.php:9 |
| POST | `/api/profile/getLanguage` | routes/api.php:74 |
| POST | `/api/profile/like/{user}` | routes/groups/api/profile/likes.php:7 |
| GET | `/api/profile/mywallet` | routes/groups/api/profile/wallet.php:15 |
| POST | `/api/profile/mywallet/{id}` | routes/groups/api/profile/wallet.php:16 |
| GET | `/api/profile/recents` | routes/groups/api/profile/recents.php:9 |
| PUT | `/api/profile/updateLanguage` | routes/api.php:75 |
| POST | `/api/profile/updateName` | routes/groups/api/profile/profile.php:9 |
| POST | `/api/profile/upload-avatar` | routes/groups/api/profile/profile.php:8 |
| GET | `/api/profile/vip` | routes/groups/api/profile/vip.php:9 |
| GET | `/api/profile/wallet` | routes/groups/api/profile/wallet.php:9 |
| POST | `/api/refresh` | routes/groups/api/auth/auth.php:16 |
| POST | `/api/register` | routes/groups/api/auth/auth.php:9 |
| POST | `/api/reset-password/{token}` | routes/groups/api/auth/auth.php:12 |
| GET | `/api/search/games` | routes/groups/api/search/search.php:6 |
| GET | `/api/settings/banners` | routes/groups/api/settings/banners.php:10 |
| GET | `/api/settings/bonus` | routes/groups/api/settings/bonus.php:9 |
| GET | `/api/settings/currency` | routes/groups/api/settings/currency.php:10 |
| GET | `/api/settings/data` | routes/groups/api/settings/settings.php:6 |
| GET | `/api/spin/prizes` | routes/groups/api/spin/index.php:7 |
| POST | `/api/spin/result` | routes/groups/api/spin/index.php:8 |
| GET | `/api/spin/winners` | routes/groups/api/spin/index.php:9 |
| POST | `/api/suitpay/consult-status-transaction` | routes/groups/api/gateways/suitpay.php:9 |
| POST | `/api/suitpay/qrcode-pix` | routes/groups/api/gateways/suitpay.php:8 |
| GET | `/api/verify` | routes/groups/api/auth/auth.php:15 |
| ANY | `/api/vgames/{token}/{action}` | routes/groups/api/games/index.php:24 |
| GET | `/api/wallet/deposit` | routes/groups/api/wallet/deposit.php:9 |
| POST | `/api/wallet/deposit/payment` | routes/groups/api/wallet/deposit.php:10 |
| GET | `/api/wallet/withdraw` | routes/groups/api/wallet/withdraw.php:10 |
| POST | `/api/wallet/withdraw/request` | routes/groups/api/wallet/withdraw.php:11 |
| GET | `/auth/callback/{driver}` | routes/groups/auth/social.php:11 |
| GET | `/auth/redirect/{driver}` | routes/groups/auth/social.php:10 |
| ANY | `/bspay/callback` | routes/groups/gateways/bspay.php:10 |
| GET | `/bspay/cancelwithdrawal/{id}` | routes/groups/gateways/bspay.php:14 |
| POST | `/bspay/consult-status-transaction` | routes/groups/gateways/bspay.php:11 |
| POST | `/bspay/qrcode-pix` | routes/groups/gateways/bspay.php:9 |
| GET | `/bspay/withdrawal/{id}` | routes/groups/gateways/bspay.php:13 |
| GET | `/clear` | routes/web.php:22 |
| POST | `/cron/salsa/webhook` | routes/groups/provider/salsa.php:10 |
| POST | `/gold_api` | routes/groups/provider/games.php:6 |
| POST | `/gold_api/game_callback` | routes/groups/provider/games.php:8 |
| POST | `/gold_api/money_callback` | routes/groups/provider/games.php:9 |
| POST | `/gold_api/user_balance` | routes/groups/provider/games.php:7 |
| GET | `/kagaming/webhooks` | routes/groups/provider/kagaming.php:11 |
| GET | `/loadinggame` | routes/web.php:17 |
| POST | `/stripe/publickey` | routes/groups/api/gateways/stripe.php:7 |
| POST | `/stripe/session` | routes/groups/api/gateways/stripe.php:6 |
| POST | `/suitpay/callback` | routes/groups/gateways/suitpay.php:11 |
| GET | `/suitpay/cancelwithdrawal/{id}` | routes/groups/gateways/suitpay.php:14 |
| POST | `/suitpay/payment` | routes/groups/gateways/suitpay.php:12 |
| GET | `/suitpay/withdrawal/{id}` | routes/groups/gateways/suitpay.php:13 |
| GET | `/test` | routes/web.php:21 |
| GET | `/vibra/webhooks/{parameters?}` | routes/groups/provider/vibra.php:10 |
| POST | `/webhooks/stripe` | routes/groups/gateways/stripe.php:10 |

## Controllers (103)

| Class | Methods | File |
|---|---|---|
| AuthController | verify, login, register, createWallet, me, logout, refresh, submitForgetPassword, submitResetPassword, respondWithToken | `app/Http/Controllers/Api/Auth/AuthController.php` |
| CategoryController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Categories/CategoryController.php` |
| GameController | index, featured, sourceProvider, toggleFavorite, toggleLike, show, allGames, webhookGoldApiMethod, webhookUserBalanceMethod, webhookGameCallbackMethod, webhookMoneyCallbackMethod, webhookVibraMethod, webhookKaGamingMethod, webhookSalsaMethod, destroy | `app/Http/Controllers/Api/Games/GameController.php` |
| StripeController | getSessionRequest, checkout, stripePayment, getPublicKey, webhooks, generateDeposit, generateTransaction | `app/Http/Controllers/Api/Gateways/StripeController.php` |
| LandingSpinController | Index, Spin, Winners, Prizes | `app/Http/Controllers/Api/Landing/LandingSpinController.php` |
| MissionController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Missions/MissionController.php` |
| MissionUserController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Missions/MissionUserController.php` |
| AffiliateController | index, generateCode, gencode, makeRequest, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/AffiliateController.php` |
| FavoriteController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/FavoriteController.php` |
| LikeController | likeUser, index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/LikeController.php` |
| ProfileController | index, updateName, uploadAvatar, updateLanguage, getLanguage | `app/Http/Controllers/Api/Profile/ProfileController.php` |
| RecentsController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/RecentsController.php` |
| VipController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/VipController.php` |
| WalletController | index, myWallet, setWalletActive, requestWithdrawal, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/WalletController.php` |
| SearchGameController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Search/SearchGameController.php` |
| BannerController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/BannerController.php` |
| BonusController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/BonusController.php` |
| CurrencyController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/CurrencyController.php` |
| SettingController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/SettingController.php` |
| DepositController | submitPayment, consultStatusTransactionPix, index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Wallet/DepositController.php` |
| WithdrawController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Wallet/WithdrawController.php` |
| SocialAuthController | redirectToProvider, handleProviderCallback | `app/Http/Controllers/Auth/SocialAuthController.php` |
| Controller | — | `app/Http/Controllers/Controller.php` |
| BikiniparadiseController | session, spin, freenum, icons | `app/Http/Controllers/Games/BikiniparadiseController.php` |
| FortunemouseController | session, spin, freenum, icons | `app/Http/Controllers/Games/FortunemouseController.php` |
| FortuneoxController | session, spin, freenum, icons | `app/Http/Controllers/Games/FortuneoxController.php` |
| FortunepandaController | session, spin, freenum, icons | `app/Http/Controllers/Games/FortunepandaController.php` |
| FortunerabbitController | session, spin, freenum, icons | `app/Http/Controllers/Games/FortunerabbitController.php` |
| FortunetigerController | session, spin, freenum, icons | `app/Http/Controllers/Games/FortunetigerController.php` |
| HoodvswoolfController | session, spin, freenum, icons | `app/Http/Controllers/Games/HoodvswoolfController.php` |
| JackfrostController | session, spin, freenum, icons | `app/Http/Controllers/Games/JackfrostController.php` |
| PhoenixrisesController | session, spin, freenum, icons | `app/Http/Controllers/Games/PhoenixrisesController.php` |
| QueenofbountyController | session, spin, freenum, icons | `app/Http/Controllers/Games/QueenofbountyController.php` |
| SongkranpartyController | session, spin, freenum, icons | `app/Http/Controllers/Games/SongkranpartyController.php` |
| BikiniParadiseBonus | getBonus | `app/Http/Controllers/Games/SpinData/BikiniParadise/BikiniParadiseBonus.php` |
| BikiniParadiseDemo | getDemo | `app/Http/Controllers/Games/SpinData/BikiniParadise/BikiniParadiseDemo.php` |
| BikiniParadiseIcons | getIcons | `app/Http/Controllers/Games/SpinData/BikiniParadise/BikiniParadiseIcons.php` |
| BikiniParadiseLose | getLose | `app/Http/Controllers/Games/SpinData/BikiniParadise/BikiniParadiseLose.php` |
| BikiniParadiseWin | getWin | `app/Http/Controllers/Games/SpinData/BikiniParadise/BikiniParadiseWin.php` |
| FortuneMouseBonus | getBonus | `app/Http/Controllers/Games/SpinData/FortuneMouse/FortuneMouseBonus.php` |
| FortuneMouseDemo | getDemo | `app/Http/Controllers/Games/SpinData/FortuneMouse/FortuneMouseDemo.php` |
| FortuneMouseIcons | getIcons | `app/Http/Controllers/Games/SpinData/FortuneMouse/FortuneMouseIcons.php` |
| FortuneMouseLose | getLose | `app/Http/Controllers/Games/SpinData/FortuneMouse/FortuneMouseLose.php` |
| FortuneMouseWin | getWin | `app/Http/Controllers/Games/SpinData/FortuneMouse/FortuneMouseWin.php` |
| FortuneOXBonus | getBonus | `app/Http/Controllers/Games/SpinData/FortuneOX/FortuneOXBonus.php` |
| FortuneOXDemo | getDemo | `app/Http/Controllers/Games/SpinData/FortuneOX/FortuneOXDemo.php` |
| FortuneOXIcons | getIcons | `app/Http/Controllers/Games/SpinData/FortuneOX/FortuneOXIcons.php` |
| FortuneOXLose | getLose | `app/Http/Controllers/Games/SpinData/FortuneOX/FortuneOXLose.php` |
| FortuneOXWin | getWin | `app/Http/Controllers/Games/SpinData/FortuneOX/FortuneOXWin.php` |
| FortunePandaBonus | getBonus | `app/Http/Controllers/Games/SpinData/FortunePanda/FortunePandaBonus.php` |
| FortunePandaDemo | getDemo | `app/Http/Controllers/Games/SpinData/FortunePanda/FortunePandaDemo.php` |
| FortunePandaIcons | getIcons | `app/Http/Controllers/Games/SpinData/FortunePanda/FortunePandaIcons.php` |
| FortunePandaLose | getLose | `app/Http/Controllers/Games/SpinData/FortunePanda/FortunePandaLose.php` |
| FortunePandaWin | getWin | `app/Http/Controllers/Games/SpinData/FortunePanda/FortunePandaWin.php` |
| FortuneRabbitBonus | getBonus | `app/Http/Controllers/Games/SpinData/FortuneRabbit/FortuneRabbitBonus.php` |
| FortuneRabbitDemo | getDemo | `app/Http/Controllers/Games/SpinData/FortuneRabbit/FortuneRabbitDemo.php` |
| FortuneRabbitIcons | getIcons | `app/Http/Controllers/Games/SpinData/FortuneRabbit/FortuneRabbitIcons.php` |
| FortuneRabbitLose | getLose | `app/Http/Controllers/Games/SpinData/FortuneRabbit/FortuneRabbitLose.php` |
| FortuneRabbitWin | getWin | `app/Http/Controllers/Games/SpinData/FortuneRabbit/FortuneRabbitWin.php` |
| FortuneTigerBonus | getBonus | `app/Http/Controllers/Games/SpinData/FortuneTiger/FortuneTigerBonus.php` |
| FortuneTigerDemo | getDemo | `app/Http/Controllers/Games/SpinData/FortuneTiger/FortuneTigerDemo.php` |
| FortuneTigerIcons | getIcons | `app/Http/Controllers/Games/SpinData/FortuneTiger/FortuneTigerIcons.php` |
| FortuneTigerLose | getLose | `app/Http/Controllers/Games/SpinData/FortuneTiger/FortuneTigerLose.php` |
| FortuneTigerWin | getWin | `app/Http/Controllers/Games/SpinData/FortuneTiger/FortuneTigerWin.php` |
| HoodVsWoolfBonus | getBonus | `app/Http/Controllers/Games/SpinData/HoodVsWoolf/HoodVsWoolfBonus.php` |
| HoodVsWoolfDemo | getDemo | `app/Http/Controllers/Games/SpinData/HoodVsWoolf/HoodVsWoolfDemo.php` |
| HoodVsWoolfIcons | getIcons | `app/Http/Controllers/Games/SpinData/HoodVsWoolf/HoodVsWoolfIcons.php` |
| HoodVsWoolfLose | getLose | `app/Http/Controllers/Games/SpinData/HoodVsWoolf/HoodVsWoolfLose.php` |
| HoodVsWoolfWin | getWin | `app/Http/Controllers/Games/SpinData/HoodVsWoolf/HoodVsWoolfWin.php` |
| JackFrostBonus | getBonus | `app/Http/Controllers/Games/SpinData/JackFrost/JackFrostBonus.php` |
| JackFrostDemo | getDemo | `app/Http/Controllers/Games/SpinData/JackFrost/JackFrostDemo.php` |
| JackFrostIcons | getIcons | `app/Http/Controllers/Games/SpinData/JackFrost/JackFrostIcons.php` |
| JackFrostLose | getLose | `app/Http/Controllers/Games/SpinData/JackFrost/JackFrostLose.php` |
| JackFrostWin | getWin | `app/Http/Controllers/Games/SpinData/JackFrost/JackFrostWin.php` |
| PhoenixRisesBonus | getBonus | `app/Http/Controllers/Games/SpinData/PhoenixRises/PhoenixRisesBonus.php` |
| PhoenixRisesDemo | getDemo | `app/Http/Controllers/Games/SpinData/PhoenixRises/PhoenixRisesDemo.php` |
| PhoenixRisesIcons | getIcons | `app/Http/Controllers/Games/SpinData/PhoenixRises/PhoenixRisesIcons.php` |
| PhoenixRisesLose | getLose | `app/Http/Controllers/Games/SpinData/PhoenixRises/PhoenixRisesLose.php` |
| PhoenixRisesWin | getWin | `app/Http/Controllers/Games/SpinData/PhoenixRises/PhoenixRisesWin.php` |
| QueenOfBountyBonus | getBonus | `app/Http/Controllers/Games/SpinData/QueenOfBounty/QueenOfBountyBonus.php` |
| QueenOfBountyDemo | getDemo | `app/Http/Controllers/Games/SpinData/QueenOfBounty/QueenOfBountyDemo.php` |
| QueenOfBountyIcons | getIcons | `app/Http/Controllers/Games/SpinData/QueenOfBounty/QueenOfBountyIcons.php` |
| QueenOfBountyLose | getLose | `app/Http/Controllers/Games/SpinData/QueenOfBounty/QueenOfBountyLose.php` |
| QueenOfBountyWin | getWin | `app/Http/Controllers/Games/SpinData/QueenOfBounty/QueenOfBountyWin.php` |
| SongKranPartyBonus | getBonus | `app/Http/Controllers/Games/SpinData/SongKranParty/SongKranPartyBonus.php` |
| SongKranPartyDemo | getDemo | `app/Http/Controllers/Games/SpinData/SongKranParty/SongKranPartyDemo.php` |
| SongKranPartyIcons | getIcons | `app/Http/Controllers/Games/SpinData/SongKranParty/SongKranPartyIcons.php` |
| SongKranPartyLose | getLose | `app/Http/Controllers/Games/SpinData/SongKranParty/SongKranPartyLose.php` |
| SongKranPartyWin | getWin | `app/Http/Controllers/Games/SpinData/SongKranParty/SongKranPartyWin.php` |
| TreasuresOfAztecBonus | getBonus | `app/Http/Controllers/Games/SpinData/TreasuresOfAztec/TreasuresOfAztecBonus.php` |
| TreasuresOfAztecDemo | getDemo | `app/Http/Controllers/Games/SpinData/TreasuresOfAztec/TreasuresOfAztecDemo.php` |
| TreasuresOfAztecIcons | getIcons | `app/Http/Controllers/Games/SpinData/TreasuresOfAztec/TreasuresOfAztecIcons.php` |
| TreasuresOfAztecLose | getLose | `app/Http/Controllers/Games/SpinData/TreasuresOfAztec/TreasuresOfAztecLose.php` |
| TreasuresOfAztecWin | getWin | `app/Http/Controllers/Games/SpinData/TreasuresOfAztec/TreasuresOfAztecWin.php` |
| TreasuresofaztecController | session, spin, freenum, icons | `app/Http/Controllers/Games/TreasuresofaztecController.php` |
| BsPayController | getQRCodePix, callbackMethod, consultStatusTransactionPix, withdrawalFromModal | `app/Http/Controllers/Gateway/BsPayController.php` |
| SuitPayController | callbackMethodPayment, callbackMethod, getQRCodePix, consultStatusTransactionPix, withdrawalFromModal, cancelWithdrawalFromModal | `app/Http/Controllers/Gateway/SuitPayController.php` |
| ApplicationController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Layouts/ApplicationController.php` |
| SalsaController | webhookMethod | `app/Http/Controllers/Provider/SalsaController.php` |
| SlotegratorController | index, selfValidationMethod, webhookMethod, limitMethod, show, edit, update, destroy | `app/Http/Controllers/Provider/SlotegratorController.php` |
| VibraController | start, show, edit, update, destroy | `app/Http/Controllers/Provider/VibraController.php` |
| SystemWalletController | Bet, Pay, Balance, CanPay, Config | `app/Http/Controllers/SystemWalletController.php` |
| TestController | test | `app/Http/Controllers/TestController.php` |

## Models (39)

| Class | Table | Relations | File |
|---|---|---|---|
| AffiliateHistory | affiliate_histories | belongsTo:User | `app/Models/AffiliateHistory.php` |
| AffiliateWithdraw | affiliate_withdraws | belongsTo:User | `app/Models/AffiliateWithdraw.php` |
| Banner | banners | — | `app/Models/Banner.php` |
| Category | categories | hasMany:Game | `app/Models/Category.php` |
| CategoryGame | — | — | `app/Models/CategoryGame.php` |
| Currency | currencies | — | `app/Models/Currency.php` |
| CurrencyAllowed | currency_alloweds | — | `app/Models/CurrencyAllowed.php` |
| CustomLayout | custom_layouts | — | `app/Models/CustomLayout.php` |
| Deposit | deposits | belongsTo:User, belongsToMany:User | `app/Models/Deposit.php` |
| Game | games | belongsTo:Provider, belongsToMany:Category, hasMany:GameFavorite, hasMany:GameLike, hasMany:GameReview | `app/Models/Game.php` |
| GameFavorite | game_favorites | belongsTo:User, belongsTo:Game | `app/Models/GameFavorite.php` |
| GameLike | game_likes | belongsTo:User, belongsTo:Game | `app/Models/GameLike.php` |
| GameReview | game_reviews | belongsTo:User, belongsTo:Game | `app/Models/GameReview.php` |
| GamesKey | games_keys | — | `app/Models/GamesKey.php` |
| Gateway | gateways | — | `app/Models/Gateway.php` |
| GGRGamesFiver | ggr_games_fivers | belongsTo:User | `app/Models/GGRGamesFiver.php` |
| GgrGamesWorldSlot | ggr_games_world_slots | belongsTo:User | `app/Models/GgrGamesWorldSlot.php` |
| Like | likes | belongsTo:User | `app/Models/Like.php` |
| Mission | missions | hasMany:MissionUser | `app/Models/Mission.php` |
| MissionUser | mission_users | belongsTo:User, belongsTo:Mission | `app/Models/MissionUser.php` |
| Order | orders | belongsTo:User | `app/Models/Order.php` |
| Permission | — | — | `app/Models/Permission.php` |
| Provider | providers | hasMany:Game | `app/Models/Provider.php` |
| Role | — | — | `app/Models/Role.php` |
| Setting | settings | — | `app/Models/Setting.php` |
| SettingMail | setting_mails | — | `app/Models/SettingMail.php` |
| SpinConfigs | ggds_spin_config | — | `app/Models/SpinConfigs.php` |
| SpinRuns | ggds_spin_runs | — | `app/Models/SpinRuns.php` |
| SubAffiliate | sub_affiliates | belongsTo:User | `app/Models/SubAffiliate.php` |
| SuitPayPayment | suit_pay_payments | belongsTo:User | `app/Models/SuitPayPayment.php` |
| SystemWallet | system_wallets | — | `app/Models/SystemWallet.php` |
| Transaction | transactions | — | `app/Models/Transaction.php` |
| User | — | hasMany:GameFavorite, hasMany:Like, belongsTo:User, hasOne:Wallet, belongsToMany:Role | `app/Models/User.php` |
| VibraCasinoGame | vibra_casino_games | — | `app/Models/VibraCasinoGame.php` |
| Vip | vips | — | `app/Models/Vip.php` |
| VipUser | vip_users | — | `app/Models/VipUser.php` |
| Wallet | wallets | belongsTo:User | `app/Models/Wallet.php` |
| WalletChange | wallet_changes | — | `app/Models/WalletChange.php` |
| Withdrawal | withdrawals | belongsTo:User | `app/Models/Withdrawal.php` |

## Migrations (51)

| Table | Columns | File |
|---|---|---|
| websockets_statistics_entries | increments:id, string:app_id, integer:peak_connection_count, integer:websocket_message_count, integer:api_message_count | `database/migrations/0000_00_00_000000_create_websockets_statistics_entries_table.php` |
| users | string:name, string:email, timestamp:email_verified_at, string:password, string:avatar, tinyInteger:role_id | `database/migrations/2014_10_12_000000_create_users_table.php` |
| password_reset_tokens | string:email, string:token, timestamp:created_at | `database/migrations/2014_10_12_100000_create_password_reset_tokens_table.php` |
| failed_jobs | string:uuid, text:connection, text:queue, longText:payload, longText:exception, timestamp:failed_at | `database/migrations/2019_08_19_000000_create_failed_jobs_table.php` |
| personal_access_tokens | morphs:tokenable, string:name, string:token, text:abilities, timestamp:last_used_at, timestamp:expires_at | `database/migrations/2019_12_14_000001_create_personal_access_tokens_table.php` |
| wallet_changes | string:reason, string:change, decimal:value_bonus, decimal:value_total, decimal:value_roi, decimal:value_entry, decimal:refer_rewards, string:game, foreignId:user_id | `database/migrations/2023_09_27_214903_create_wallet_changes_table.php` |
| categories | string:name, string:description, string:image, string:slug | `database/migrations/2023_10_07_183920_create_categories_table.php` |
| providers | string:code, string:name, bigInteger:rtp, tinyInteger:status, bigInteger:views | `database/migrations/2023_10_07_183921_create_providers_table.php` |
| games | integer:provider_id, foreign:provider_id, string:game_server_url, string:game_id, string:game_name, string:game_code, string:game_type, string:description, string:cover, string:status, string:technology, tinyInteger:has_lobby, tinyInteger:is_mobile, tinyInteger:has_freespins, tinyInteger:has_tables, tinyInteger:only_demo, bigInteger:rtp, string:distribution, bigInteger:views, boolean:is_featured, boolean:show_home | `database/migrations/2023_10_07_183922_create_games_table.php` |
| game_exclusives | text:loseResults, text:demoWinResults, text:winResults, text:iconsJson, dropColumn:loseResults, dropColumn:demoWinResults, dropColumn:winResults, dropColumn:iconsJson | `database/migrations/2023_10_08_111755_add_fields_to_game_exclusives_table.php` |
| system_wallets | char:label, decimal:balance, decimal:balance_min, decimal:pay_upto_percentage, enum:mode | `database/migrations/2023_10_11_144956_create_system_wallets_table.php` |
| settings | string:software_name, string:software_description, string:software_favicon, string:software_logo_white, string:software_logo_black, string:currency_code, string:prefix, string:decimal_format, string:currency_position, string:storage, decimal:min_deposit, decimal:max_deposit, decimal:min_withdrawal, decimal:max_withdrawal, bigInteger:bonus_vip, boolean:activate_vip_bonus, bigInteger:ngr_percent, bigInteger:revshare_percentage, bigInteger:soccer_percentage, bigInteger:initial_bonus, bigInteger:rollover, bigInteger:rollover_deposit, boolean:suitpay_is_enable, boolean:stripe_is_enable, boolean:bspay_is_enable | `database/migrations/2023_10_30_034921_create_settings_table.php` |
| users | string:oauth_id, string:oauth_type, string:avatar, string:last_name, string:cpf, string:phone, tinyInteger:logged_in, tinyInteger:banned, integer:inviter, string:inviter_code, bigInteger:affiliate_revenue_share, decimal:affiliate_cpa, decimal:affiliate_baseline, tinyInteger:is_demo_agent, string:status, dropColumn:oauth_id, dropColumn:oauth_type, dropColumn:avatar, dropColumn:last_name, dropColumn:cpf, dropColumn:phone, dropColumn:logged_in, dropColumn:banned, dropColumn:inviter, dropColumn:affiliate_revenue_share, dropColumn:affiliate_cpa, dropColumn:affiliate_baseline, dropColumn:is_agent, dropColumn:status | `database/migrations/2023_11_04_213841_add_fields_to_users_table.php` |
| currencies | string:name, string:code, string:symbol | `database/migrations/2023_11_07_202919_create_currencies_table.php` |
| currency_alloweds | foreignId:currency_id, boolean:active | `database/migrations/2023_11_07_202919_create_currency_alloweds_table.php` |
| wallets | integer:user_id, foreign:user_id, string:currency, string:symbol, decimal:balance, decimal:balance_withdrawal, decimal:balance_bonus_rollover, decimal:balance_deposit_rollover, decimal:balance_bonus, decimal:balance_cryptocurrency, decimal:balance_demo, decimal:refer_rewards, boolean:hide_balance, boolean:active | `database/migrations/2023_11_07_210310_create_wallets_table.php` |
| withdrawals | string:payment_id, foreignId:user_id, decimal:amount, string:proof, tinyInteger:status, string:pix_key, string:pix_type, string:type, text:bank_info, string:currency, string:symbol | `database/migrations/2023_11_07_214236_create_withdrawals_table.php` |
| deposits | string:payment_id, foreignId:user_id, decimal:amount, string:type, string:proof, tinyInteger:status, string:currency, string:symbol | `database/migrations/2023_11_07_214240_create_deposits_table.php` |
| orders | foreignId:user_id, string:session_id, string:transaction_id, string:game, string:game_uuid, string:type, string:type_money, decimal:amount, string:providers, tinyInteger:refunded, tinyInteger:status, string:round_id | `database/migrations/2023_11_07_214244_create_orders_table.php` |
| notifications | uuid:id, string:type, morphs:notifiable, text:data, timestamp:read_at | `database/migrations/2023_11_07_215204_create_notifications_table.php` |
| transactions | string:payment_id, integer:user_id, foreign:user_id, string:payment_method, decimal:price, string:currency, tinyInteger:status | `database/migrations/2023_11_12_225424_create_transactions_table.php` |
| affiliate_histories | integer:user_id, foreign:user_id, integer:inviter, foreign:inviter, decimal:commission, string:commission_type, tinyInteger:status, tinyInteger:deposited, decimal:deposited_amount, bigInteger:losses, decimal:losses_amount, decimal:commission_paid | `database/migrations/2023_11_12_225431_create_affiliate_histories_table.php` |
| wallets | decimal:total_bet, bigInteger:total_won, bigInteger:total_lose, bigInteger:last_won, bigInteger:last_lose, dropColumn:total_bet, dropColumn:total_won, dropColumn:total_lose, dropColumn:last_won, dropColumn:last_lose | `database/migrations/2023_11_12_234643_add_field_to_wallet_table.php` |
| likes | unsignedBigInteger:user_id, unsignedBigInteger:liked_user_id, foreign:user_id, foreign:liked_user_id | `database/migrations/2023_11_14_203632_create_likes_table.php` |
| — | bigIncrements:id, string:name, string:guard_name, string:model_type | `database/migrations/2023_11_16_155140_create_permission_tables.php` |
| users | string:language, dropColumn:language | `database/migrations/2023_11_17_012533_add_language_to_users_table.php` |
| gateways | string:suitpay_uri, string:suitpay_cliente_id, string:suitpay_cliente_secret, tinyInteger:stripe_production, string:stripe_public_key, string:stripe_secret_key, string:stripe_webhook_key | `database/migrations/2023_11_30_195548_create_gateways_table.php` |
| games_keys | string:merchant_url, string:merchant_id, string:merchant_key, string:agent_code, string:agent_token, string:agent_secret_key, string:api_endpoint, string:salsa_base_uri, string:salsa_pn, string:salsa_key | `database/migrations/2023_11_30_195557_create_games_keys_table.php` |
| setting_mails | string:software_smtp_type, string:software_smtp_mail_host, string:software_smtp_mail_port, string:software_smtp_mail_username, string:software_smtp_mail_password, string:software_smtp_mail_encryption, string:software_smtp_mail_from_address, string:software_smtp_mail_from_name | `database/migrations/2023_11_30_195609_create_setting_mails_table.php` |
| banners | string:link, string:image, string:type, text:description | `database/migrations/2023_12_18_172721_create_banners_table.php` |
| custom_layouts | string:font_family_default, string:primary_color, string:primary_opacity_color, string:secundary_color, string:gray_dark_color, string:gray_light_color, string:gray_medium_color, string:gray_over_color, string:title_color, string:text_color, string:sub_text_color, string:placeholder_color, string:background_color, string:border_radius, string:background_base, string:input_primary_dark, string:input_primary, string:background_base_dark, string:carousel_banners, string:carousel_banners_dark, string:sidebar_color, string:sidebar_color_dark, string:navtop_color, string:navtop_color_dark, string:side_menu, string:side_menu_dark, string:card_color, string:card_color_dark, string:footer_color, string:footer_color_dark, text:custom_css, text:custom_js | `database/migrations/2023_12_31_121453_create_custom_layouts_table.php` |
| ggr_games_fivers | integer:user_id, foreign:user_id, string:provider, string:game, decimal:balance_bet, decimal:balance_win, string:currency | `database/migrations/2024_01_01_193712_create_g_g_r_games_fivers_table.php` |
| sub_affiliates | integer:affiliate_id, foreign:affiliate_id, integer:user_id, foreign:user_id, tinyInteger:status | `database/migrations/2024_01_10_001705_create_sub_affiliates_table.php` |
| vibra_casino_games | string:game_name, string:game_id, string:game_cover, boolean:status | `database/migrations/2024_01_11_231932_create_vibra_casino_games_table.php` |
| missions | string:challenge_name, text:challenge_description, text:challenge_rules, string:challenge_type, string:challenge_link, dateTime:challenge_start_date, dateTime:challenge_end_date, decimal:challenge_bonus, bigInteger:challenge_total, string:challenge_currency, string:challenge_provider, string:challenge_gameid | `database/migrations/2024_01_14_155144_create_missions_table.php` |
| mission_users | integer:user_id, foreign:user_id, integer:mission_id, foreign:mission_id, bigInteger:rounds, decimal:rewards, tinyInteger:status | `database/migrations/2024_01_14_155150_create_mission_users_table.php` |
| category_game | foreignId:category_id, foreignId:game_id | `database/migrations/2024_01_20_144529_create_category_games_table.php` |
| games_keys | string:vibra_site_id, string:vibra_game_mode, dropColumn:vibra_site_id, dropColumn:vibra_game_mode | `database/migrations/2024_01_20_182155_add_vibra_to_games_keys_table.php` |
| game_favorites | unsignedBigInteger:user_id, unsignedBigInteger:game_id, foreign:user_id, foreign:game_id | `database/migrations/2024_01_21_173742_create_game_favorites_table.php` |
| game_likes | unsignedBigInteger:user_id, unsignedBigInteger:game_id, foreign:user_id, foreign:game_id | `database/migrations/2024_01_21_173752_create_game_likes_table.php` |
| game_reviews | unsignedBigInteger:user_id, unsignedBigInteger:game_id, foreign:user_id, foreign:game_id, string:description, integer:rating | `database/migrations/2024_01_21_173803_create_game_reviews_table.php` |
| wallets | bigInteger:vip_level, bigInteger:vip_points, dropColumn:vip_level, dropColumn:vip_points | `database/migrations/2024_01_28_194456_add_vip_to_wallet_table.php` |
| vips | string:bet_symbol, bigInteger:bet_level, bigInteger:bet_required, string:bet_period, bigInteger:bet_bonus | `database/migrations/2024_01_28_194645_create_vips_table.php` |
| vip_users | integer:user_id, foreign:user_id, integer:vip_id, foreign:vip_id, bigInteger:level, bigInteger:points, tinyInteger:status | `database/migrations/2024_01_28_231843_create_vip_users_table.php` |
| settings | bigInteger:withdrawal_limit, string:withdrawal_period, dropColumn:withdrawal_limit, dropColumn:withdrawal_period | `database/migrations/2024_01_29_102939_add_paid_to_limits_table.php` |
| affiliate_withdraws | string:payment_id, foreignId:user_id, decimal:amount, string:proof, tinyInteger:status, string:pix_key, string:pix_type, string:type, text:bank_info, string:currency, string:symbol | `database/migrations/2024_01_30_120547_create_affiliate_withdraws_table.php` |
| games_keys | string:worldslot_agent_code, string:worldslot_agent_token, string:worldslot_agent_secret_key, string:worldslot_api_endpoint, dropColumn:worldslot_agent_code, dropColumn:worldslot_agent_token, dropColumn:worldslot_agent_secret_key, dropColumn:worldslot_api_endpoint | `database/migrations/2024_02_09_233936_add_worldslot_to_games_keys_table.php` |
| settings | boolean:disable_spin, dropColumn:disable_spin | `database/migrations/2024_02_10_191215_add_disable_spin_to_settings_table.php` |
| games_keys | string:games2_agent_code, string:games2_agent_token, string:games2_agent_secret_key, string:games2_api_endpoint, dropColumn:games2_agent_code, dropColumn:games2_agent_token, dropColumn:games2_agent_secret_key, dropColumn:games2_api_endpoint | `database/migrations/2024_02_17_210822_add_games2_to_games_keys_table.php` |
| settings | bigInteger:perc_sub_lv1, bigInteger:perc_sub_lv2, bigInteger:perc_sub_lv3, dropColumn:perc_sub_lv1, dropColumn:perc_sub_lv2, dropColumn:perc_sub_lv3 | `database/migrations/2024_02_20_004853_add_sub_to_settings_table.php` |
| ggr_games_world_slots | foreignId:user_id, string:provider, string:game, decimal:balance_bet, decimal:balance_win, string:currency | `database/migrations/2024_02_26_144235_create_ggr_games_world_slots_table.php` |

## SQL dump tables (0)

| Table | Columns | FKs | Indexes | File |
|---|---:|---:|---:|---|

## Jobs / commands / schedule

- Jobs: —
- Commands: `app/Console/Commands/Games/FiversGamesList.php`, `app/Console/Commands/Games/FiversProviderList.php`, `app/Console/Commands/Games/Games2ApiList.php`, `app/Console/Commands/Games/Games2ApiProviderList.php`, `app/Console/Commands/Games/SalsaGameList.php`, `app/Console/Commands/Games/WorldSlotGamesList.php`, `app/Console/Commands/Games/WorldSlotProviderList.php`
- Schedule entries: 1
  - `app/Console/Kernel.php:13` protected function schedule(Schedule $schedule): void

## Providers / integrations

- AppServiceProvider
- AuthServiceProvider
- BroadcastServiceProvider
- EventServiceProvider
- Filament
- FilamentServiceProvider
- RouteServiceProvider
- StripeService
- BsPayTrait
- StripeTrait
- SuitpayTrait
- FiversTrait
- Games2ApiTrait
- KaGamingTrait
- PrivateGamesTrait
- SalsaGamesTrait
- SlotegratorTrait
- VibraTrait
- WorldSlotTrait

## Env keys (values redacted)

- `APP_NAME` = `ViperPRO`
- `APP_ENV` = `local`
- `APP_KEY` = `***`
- `APP_DEBUG` = `true`
- `APP_DEMO` = `false`
- `APP_URL` = `https://viperpro.cloud`
- `VITE_BASE_URL` = `/`
- `LOG_CHANNEL` = `stack`
- `LOG_DEPRECATIONS_CHANNEL` = `null`
- `LOG_LEVEL` = `debug`
- `DB_CONNECTION` = `mysql`
- `DB_HOST` = `localhost`
- `DB_PORT` = `3306`
- `DB_DATABASE` = `seu-bandodados`
- `DB_USERNAME` = `seu-usuario`
- `DB_PASSWORD` = `***`
- `BROADCAST_DRIVER` = `pusher`
- `CACHE_DRIVER` = `file`
- `FILESYSTEM_DISK` = `local`
- `QUEUE_CONNECTION` = `sync`
- `SESSION_DRIVER` = `file`
- `SESSION_LIFETIME` = `120`
- `MEMCACHED_HOST` = `127.0.0.1`
- `REDIS_HOST` = `127.0.0.1`
- `REDIS_PASSWORD` = `***`
- `REDIS_PORT` = `6379`
- `MAIL_MAILER` = `smtp`
- `MAIL_HOST` = `sandbox.smtp.mailtrap.io`
- `MAIL_PORT` = `2525`
- `MAIL_USERNAME` = `cd7e378cb24f2d`
- `MAIL_PASSWORD` = `***`
- `MAIL_ENCRYPTION` = `tls`
- `MAIL_FROM_ADDRESS` = `hello@example.com`
- `MAIL_FROM_NAME` = `"${APP_NAME}"`
- `AWS_ACCESS_KEY_ID` = `***`
- `AWS_SECRET_ACCESS_KEY` = `***`
- `AWS_DEFAULT_REGION` = `us-east-1`
- `AWS_BUCKET` = ``
- `AWS_USE_PATH_STYLE_ENDPOINT` = `false`
- `PUSHER_APP_ID` = `6138611`
- `PUSHER_APP_KEY` = `***`
- `PUSHER_APP_SECRET` = `***`
- `PUSHER_HOST` = `credkbet.local`
- `PUSHER_PORT` = `6001`
- `PUSHER_SCHEME` = `http`
- `PUSHER_APP_CLUSTER` = `mt1`
- `VITE_APP_NAME` = `"${APP_NAME}"`
- `VITE_PUSHER_APP_KEY` = `***`
- `VITE_PUSHER_HOST` = `"${PUSHER_HOST}"`
- `VITE_PUSHER_PORT` = `"${PUSHER_PORT}"`
- `VITE_PUSHER_SCHEME` = `"${PUSHER_SCHEME}"`
- `VITE_PUSHER_APP_CLUSTER` = `"${PUSHER_APP_CLUSTER}"`
- `VITE_STRIPE_KEY` = `***`
- `JWT_SECRET` = `***`
- `JWT_TTL` = `6000000`
- `GOOGLE_RECAPTCHA_ENABLE` = ``
- `GOOGLE_RECAPTCHA_SITE_KEY` = `***`
- `GOOGLE_RECAPTCHA_SECRET_KEY` = `***`
- `GOOGLE_MAPS_ENABLE` = ``
- `GOOGLE_MAPS_KEY` = `***`
- `GOOGLE_ANALYTICS_ENABLE` = ``
- `GOOGLE_ANALYTICS_ID` = ``
- `TWITTER_API_KEY` = `***`
- `TWITTER_API_SECRET` = `***`
- `TWITTER_REDIRECT` = `"${APP_URL}/auth/callback/twitter"`
- `LINKEDIN_API_KEY` = `***`
- `LINKEDIN_API_SECRET` = `***`
- `LINKEDIN_REDIRECT` = `"${APP_URL}/auth/callback/linkedin"`
- `FACEBOOK_API_KEY` = `***`
- `FACEBOOK_API_SECRET` = `***`
- `FACEBOOK_REDIRECT` = `"${APP_URL}/auth/callback/facebook"`
- `GOOGLE_API_KEY` = `***`
- `GOOGLE_API_SECRET` = `***`
- `GOOGLE_REDIRECT` = `"${APP_URL}/auth/callback/google"`
- `STRIPE_ENABLED` = `on`
- `STRIPE_SUBSCRIPTION_ENABLED` = `on`
- `STRIPE_BASE_URI` = `https://api.stripe.com`
- `STRIPE_WEBHOOK_URI` = `"${APP_URL}//webhooks/stripe"`
- `STRIPE_WEBHOOK_SECRET` = `***`
- `STRIPE_KEY` = `***`
- `STRIPE_SECRET` = `***`

## Risk flags

- eval: 1 → `app/Filament/Resources/PermissionResource.php`
- base64: 3 → `app/Helpers/Core.php`, `app/Http/Controllers/Api/Auth/AuthController.php`, `app/Traits/Providers/SalsaGamesTrait.php`
- gzinflate: 0
- ioncube: 0
- hardcodedSecrets: 6 → `resources/js/Components/Nav/NavTopComponent.vue`, `resources/js/Pages/ApiData/DataPage.vue`, `resources/js/Pages/Auth/LoginPage.vue`, `resources/js/Pages/Auth/RegisterPage.vue`, `resources/js/Pages/Auth/ResetPassword.vue`, `resources/js/Pages/Sport/SportLiveGamesPage.vue`
- externalDomains: 43 → `viperpro.cloud`, `api.stripe.com`, `salsatechnology.com`, `vibragaming.com`, `www.googleapis.com`, `rmpstage.kaga88.com`, `assets.mick.vsslots.com`, `docs.guzzlephp.org`, `developer.mozilla.org`, `sqs.us-east-1.amazonaws.com`, `api.worldslotgame.com`, `registry.npmjs.org`
- missingMigrations: false

## Tests

- `tests/CreatesApplication.php`
- `tests/Feature/ExampleTest.php`
- `tests/TestCase.php`
- `tests/Unit/ExampleTest.php`
