# Backend inventory — viperpro-recommended

- Generated: 2026-12-12T01:20:04.715Z
- Root: `D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro`
- Framework: **Laravel ^10.10**
- PHP: `^8.1`
- Files scanned: 561 (PHP 444)
- Routes: 77 · Controllers: 32 · Models: 42 · Migrations: 68 · SQL tables: 101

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
    "ext-zip": "*",
    "althinect/filament-spatie-roles-permissions": "^2.2",
    "aymanalhattami/filament-page-with-sidebar": "*",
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
    "staudenmeir/eloquent-eager-limit": "^1.8",
    "stripe/stripe-php": "^13.6",
    "tymon/jwt-auth": "^2.0"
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
| auth | 128 | `app/Console/Kernel.php`, `app/Exceptions/Handler.php`, `app/Filament/Admin/Pages/AdvancedPage.php` |
| jwt | 13 | `app/Http/Controllers/Api/Auth/AuthController.php`, `app/Http/Kernel.php`, `app/Http/Middleware/JwtMiddleWare.php` |
| sanctum | 6 | `app/Models/User.php`, `bootstrap/cache/packages.php`, `bootstrap/cache/services.php` |
| twofa | 2 | `sql/viperpro.1.6.1.sql`, `sql/viperpro.sql` |
| wallet | 85 | `app/Enums/Games2ApiErrorsEnum.php`, `app/Enums/PlayGamingEnum.php`, `app/Filament/Admin/Pages/DashboardAdmin.php` |
| ledger | 41 | `app/Filament/Admin/Resources/OrderResource.php`, `app/Helpers/Core.php`, `app/Http/Controllers/Api/Wallet/DepositController.php` |
| deposit | 57 | `app/Filament/Admin/Pages/Settings.php`, `app/Filament/Admin/Resources/DepositResource.php`, `app/Filament/Admin/Resources/DepositResource/Pages/CreateDeposit.php` |
| withdraw | 65 | `app/Filament/Admin/Pages/DigitoPayPaymentPage.php`, `app/Filament/Admin/Pages/Settings.php`, `app/Filament/Admin/Resources/AffiliateWithdrawResource.php` |
| kyc | 81 | `app/Filament/Admin/Pages/AdvancedPage.php`, `app/Filament/Admin/Pages/DigitoPayPaymentPage.php`, `app/Filament/Admin/Pages/GamesKeyPage.php` |
| bonus | 61 | `app/Filament/Admin/Pages/Settings.php`, `app/Filament/Admin/Resources/MissionResource.php`, `app/Filament/Admin/Resources/SettingResource.php` |
| affiliate | 70 | `app/Filament/Admin/Resources/AffiliateWithdrawResource.php`, `app/Filament/Admin/Resources/AffiliateWithdrawResource/Pages/CreateAffiliateWithdraw.php`, `app/Filament/Admin/Resources/AffiliateWithdrawResource/Pages/EditAffiliateWithdraw.php` |
| vip | 17 | `app/Filament/Admin/Resources/SettingResource.php`, `app/Filament/Admin/Resources/SettingResource/Pages/BonusSetting.php`, `app/Filament/Admin/Resources/UserResource.php` |
| mission | 64 | `app/Filament/Admin/Resources/MissionResource.php`, `app/Filament/Admin/Resources/MissionResource/Pages/CreateMission.php`, `app/Filament/Admin/Resources/MissionResource/Pages/EditMission.php` |
| spin | 47 | `app/Filament/Admin/Pages/SettingSpin.php`, `app/Filament/Admin/Resources/GameResource.php`, `app/Filament/Admin/Resources/SettingResource/Pages/PaymentSetting.php` |
| sports | 38 | `app/Events/SportBetEvent.php`, `app/Events/SportFixtureEvent.php`, `app/Events/SportOddsEvent.php` |
| livecasino | 3 | `app/Traits/Providers/EvergameTrait.php`, `app/Traits/Providers/WorldSlotTrait.php`, `sql/viperpro.1.6.1.sql` |
| gameLaunch | 65 | `app/Filament/Admin/Pages/GamesKeyPage.php`, `app/Helpers/Core.php`, `app/Http/Controllers/Api/Auth/AuthController.php` |
| providers | 151 | `app/Console/Commands/Games/EverGamesList.php`, `app/Console/Commands/Games/EverProviderList.php`, `app/Console/Commands/Games/FiversGamesList.php` |
| gateway | 62 | `app/Filament/Admin/Pages/DigitoPayPaymentPage.php`, `app/Filament/Admin/Pages/GatewayPage.php`, `app/Filament/Admin/Resources/AffiliateWithdrawResource.php` |
| pix | 14 | `app/Filament/Admin/Pages/DigitoPayPaymentPage.php`, `app/Filament/Admin/Resources/AffiliateWithdrawResource.php`, `app/Filament/Admin/Resources/WithdrawalResource.php` |
| crypto | 19 | `app/Models/Wallet.php`, `database/migrations/2023_11_07_210310_create_wallets_table.php`, `package-lock.json` |
| webhook | 35 | `app/Exceptions/Handler.php`, `app/Http/Controllers/Api/Games/GameController.php`, `app/Http/Controllers/Api/Profile/WalletController.php` |
| queue | 4 | `app/Jobs/DownloadVenixCGGameImageJob.php`, `app/Notifications/NewDepositNotification.php`, `app/Notifications/NewWithdrawalNotification.php` |
| scheduler | 1 | `app/Console/Kernel.php` |
| admin | 158 | `app/Filament/Admin/Pages/AdvancedPage.php`, `app/Filament/Admin/Pages/DashboardAdmin.php`, `app/Filament/Admin/Pages/DigitoPayPaymentPage.php` |
| cms | 174 | `app/Filament/Admin/Pages/AdvancedPage.php`, `app/Filament/Admin/Pages/DashboardAdmin.php`, `app/Filament/Admin/Pages/DigitoPayPaymentPage.php` |
| tournament | 4 | `config/app.php`, `config/jwt.php`, `config/logging.php` |
| chatbot | 188 | `app/Filament/Admin/Pages/AdvancedPage.php`, `app/Filament/Admin/Pages/DashboardAdmin.php`, `app/Filament/Admin/Pages/GamesKeyPage.php` |
| i18n | 38 | `app/Filament/Admin/Pages/LayoutCssCustom.php`, `app/Helpers/Core.php`, `app/Http/Controllers/Api/Profile/ProfileController.php` |
| bengali | 0 | — |

## Routes (77)

| Method | Path | File:Line |
|---|---|---|
| GET | `/{view}` | routes/groups/layouts/app.php:7 |
| POST | `/api/bind-withdrawal-phone` | routes/groups/api/auth/auth.php:23 |
| GET | `/api/casinos/games` | routes/groups/api/games/index.php:30 |
| GET | `/api/categories` | routes/groups/api/categories/index.php:6 |
| POST | `/api/digitopay/consult-status-transaction` | routes/groups/api/gateways/digitopay.php:10 |
| POST | `/api/digitopay/qrcode-pix` | routes/groups/api/gateways/digitopay.php:9 |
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
| POST | `/api/profile/getLanguage` | routes/api.php:75 |
| POST | `/api/profile/like/{user}` | routes/groups/api/profile/likes.php:7 |
| GET | `/api/profile/mywallet` | routes/groups/api/profile/wallet.php:15 |
| POST | `/api/profile/mywallet/{id}` | routes/groups/api/profile/wallet.php:16 |
| GET | `/api/profile/recents` | routes/groups/api/profile/recents.php:9 |
| PUT | `/api/profile/updateLanguage` | routes/api.php:76 |
| POST | `/api/profile/updateName` | routes/groups/api/profile/profile.php:9 |
| POST | `/api/profile/upload-avatar` | routes/groups/api/profile/profile.php:8 |
| GET | `/api/profile/vip` | routes/groups/api/profile/vip.php:9 |
| GET | `/api/profile/wallet` | routes/groups/api/profile/wallet.php:9 |
| POST | `/api/refresh` | routes/groups/api/auth/auth.php:16 |
| POST | `/api/register` | routes/groups/api/auth/auth.php:9 |
| POST | `/api/reset-password/{token}` | routes/groups/api/auth/auth.php:12 |
| GET | `/api/search/games` | routes/groups/api/search/search.php:6 |
| POST | `/api/send-email-otp` | routes/groups/api/auth/auth.php:22 |
| POST | `/api/send-whatsapp-otp` | routes/groups/api/auth/auth.php:21 |
| GET | `/api/settings/banners` | routes/groups/api/settings/banners.php:10 |
| GET | `/api/settings/bonus` | routes/groups/api/settings/bonus.php:9 |
| GET | `/api/settings/currency` | routes/groups/api/settings/currency.php:10 |
| GET | `/api/settings/data` | routes/groups/api/settings/settings.php:6 |
| POST | `/api/sharkpay/consult-status-transaction` | routes/groups/api/gateways/sharkpay.php:10 |
| POST | `/api/sharkpay/qrcode-pix` | routes/groups/api/gateways/sharkpay.php:9 |
| GET | `/api/spin/prizes` | routes/groups/api/spin/index.php:7 |
| POST | `/api/spin/result` | routes/groups/api/spin/index.php:8 |
| GET | `/api/spin/winners` | routes/groups/api/spin/index.php:9 |
| GET | `/api/verify` | routes/groups/api/auth/auth.php:15 |
| POST | `/api/verify-email-otp` | routes/groups/api/auth/auth.php:24 |
| ANY | `/api/vgames/{token}/{action}` | routes/groups/api/games/index.php:24 |
| GET | `/api/wallet/deposit` | routes/groups/api/wallet/deposit.php:9 |
| POST | `/api/wallet/deposit/payment` | routes/groups/api/wallet/deposit.php:10 |
| GET | `/api/wallet/withdraw` | routes/groups/api/wallet/withdraw.php:10 |
| POST | `/api/wallet/withdraw/request` | routes/groups/api/wallet/withdraw.php:11 |
| GET | `/auth/callback/{driver}` | routes/groups/auth/social.php:11 |
| GET | `/auth/redirect/{driver}` | routes/groups/auth/social.php:10 |
| GET | `/clear` | routes/web.php:24 |
| POST | `/cron/salsa/webhook` | routes/groups/provider/salsa.php:10 |
| POST | `/digitopay/callback` | routes/groups/gateways/digitopay.php:10 |
| GET | `/digitopay/cancelwithdrawal/{id}/{action}` | routes/groups/gateways/digitopay.php:16 |
| GET | `/digitopay/withdrawal/{id}/{action}` | routes/groups/gateways/digitopay.php:15 |
| POST | `/ever` | routes/groups/provider/games.php:8 |
| POST | `/gold_api` | routes/groups/provider/games.php:7 |
| POST | `/gold_api/game_callback` | routes/groups/provider/games.php:10 |
| POST | `/gold_api/money_callback` | routes/groups/provider/games.php:11 |
| POST | `/gold_api/user_balance` | routes/groups/provider/games.php:9 |
| GET | `/kagaming/webhooks` | routes/groups/provider/kagaming.php:11 |
| POST | `/playgaming` | routes/groups/provider/games.php:6 |
| POST | `/sharkpay/callback` | routes/groups/gateways/sharkpay.php:10 |
| GET | `/sharkpay/cancelwithdrawal/{id}/{action}` | routes/groups/gateways/sharkpay.php:16 |
| GET | `/sharkpay/withdrawal/{id}/{action}` | routes/groups/gateways/sharkpay.php:15 |
| GET | `/test` | routes/web.php:17 |
| POST | `/venixcg/webhook` | routes/groups/provider/venix.php:6 |
| ANY | `/vgames/{token}/{action}` | routes/web.php:42 |
| GET | `/vibra/webhooks/{parameters?}` | routes/groups/provider/vibra.php:10 |
| POST | `/webhooks/stripe` | routes/groups/gateways/stripe.php:10 |
| ANY | `/webservice/event/{action}` | routes/web.php:50 |

## Controllers (32)

| Class | Methods | File |
|---|---|---|
| AuthController | verify, login, register, createWallet, me, logout, refresh, submitForgetPassword, submitResetPassword, respondWithToken | `app/Http/Controllers/Api/Auth/AuthController.php` |
| VerificationController | sendWhatsAppOTP, sendEmailOTP, bindWithdrawalPhone, verifyEmailOTP | `app/Http/Controllers/Api/Auth/VerificationController.php` |
| CategoryController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Categories/CategoryController.php` |
| GameController | index, featured, sourceProvider, toggleFavorite, toggleLike, show, allGames, webhookGoldApiMethod, webhookUserBalanceMethod, webhookGameCallbackMethod, webhookMoneyCallbackMethod, webhookVibraMethod, webhookKaGamingMethod, webhookSalsaMethod, webhookVeniXMethod, webhookEvergameMethod, webhookPlayGamingMethod | `app/Http/Controllers/Api/Games/GameController.php` |
| LandingSpinController | Index, Spin, Winners, Prizes | `app/Http/Controllers/Api/Landing/LandingSpinController.php` |
| MissionController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Missions/MissionController.php` |
| MissionUserController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Missions/MissionUserController.php` |
| AffiliateController | index, generateCode, gencode, makeRequest | `app/Http/Controllers/Api/Profile/AffiliateController.php` |
| FavoriteController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/FavoriteController.php` |
| LikeController | likeUser, index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/LikeController.php` |
| ProfileController | index, updateName, uploadAvatar, updateLanguage, getLanguage | `app/Http/Controllers/Api/Profile/ProfileController.php` |
| RecentsController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Profile/RecentsController.php` |
| VipController | index | `app/Http/Controllers/Api/Profile/VipController.php` |
| WalletController | index, myWallet, setWalletActive, requestWithdrawal | `app/Http/Controllers/Api/Profile/WalletController.php` |
| SearchGameController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Search/SearchGameController.php` |
| BannerController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/BannerController.php` |
| BonusController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/BonusController.php` |
| CurrencyController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/CurrencyController.php` |
| SettingController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Api/Settings/SettingController.php` |
| DepositController | submitPayment, consultStatusTransactionPix, index | `app/Http/Controllers/Api/Wallet/DepositController.php` |
| WithdrawController | index | `app/Http/Controllers/Api/Wallet/WithdrawController.php` |
| SocialAuthController | redirectToProvider, handleProviderCallback | `app/Http/Controllers/Auth/SocialAuthController.php` |
| Controller | — | `app/Http/Controllers/Controller.php` |
| Fortune_Gems_2Controller | session, spin, freenum, generateReelResult, getMultiplierSymbolId | `app/Http/Controllers/Games/Fortune_Gems_2Controller.php` |
| DigitoPayController | callbackMethodPayment, callbackMethod, getQRCodePix, consultStatusTransactionPix, confirmWithdrawalUser, confirmWithdrawalAffiliate, withdrawalFromModal, cancelWithdrawalFromModal, cancelWithdrawalAffiliate, cancelWithdrawalUser | `app/Http/Controllers/Gateway/DigitoPayController.php` |
| SharkPayController | callbackMethod, consultStatusTransactionPix, confirmWithdrawalUser, confirmWithdrawalAffiliate, withdrawalFromModal, cancelWithdrawalFromModal, cancelWithdrawalAffiliate, cancelWithdrawalUser | `app/Http/Controllers/Gateway/SharkPayController.php` |
| ApplicationController | index, create, store, show, edit, update, destroy | `app/Http/Controllers/Layouts/ApplicationController.php` |
| SalsaController | webhookMethod | `app/Http/Controllers/Provider/SalsaController.php` |
| SlotegratorController | index, selfValidationMethod, webhookMethod, limitMethod, show, edit, update, destroy | `app/Http/Controllers/Provider/SlotegratorController.php` |
| VibraController | start, show, edit, update, destroy | `app/Http/Controllers/Provider/VibraController.php` |
| SystemWalletController | Bet, Pay, Balance, CanPay, Config | `app/Http/Controllers/SystemWalletController.php` |
| TestController | test | `app/Http/Controllers/TestController.php` |

## Models (42)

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
| DigitoPayPayment | digitopay_payments | belongsTo:User | `app/Models/DigitoPayPayment.php` |
| Game | games | belongsTo:Provider, belongsToMany:Category, hasMany:GameFavorite, hasMany:GameLike, hasMany:GameReview | `app/Models/Game.php` |
| GameFavorite | game_favorites | belongsTo:User, belongsTo:Game | `app/Models/GameFavorite.php` |
| GameLike | game_likes | belongsTo:User, belongsTo:Game | `app/Models/GameLike.php` |
| GameReview | game_reviews | belongsTo:User, belongsTo:Game | `app/Models/GameReview.php` |
| GamesKey | games_keys | — | `app/Models/GamesKey.php` |
| Gateway | gateways | — | `app/Models/Gateway.php` |
| GGRGames | ggr_games | belongsTo:User | `app/Models/GGRGames.php` |
| GGRGamesFiver | ggr_games_fivers | belongsTo:User | `app/Models/GGRGamesFiver.php` |
| GgrGamesWorldSlot | ggr_games_world_slots | belongsTo:User | `app/Models/GgrGamesWorldSlot.php` |
| Like | likes | belongsTo:User | `app/Models/Like.php` |
| Mission | missions | hasMany:MissionUser | `app/Models/Mission.php` |
| MissionUser | mission_users | belongsTo:User, belongsTo:Mission | `app/Models/MissionUser.php` |
| Order | orders | belongsTo:User | `app/Models/Order.php` |
| Permission | — | — | `app/Models/Permission.php` |
| Provider | providers | hasMany:Game | `app/Models/Provider.php` |
| Report | reports | belongsTo:User | `app/Models/Report.php` |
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

## Migrations (68)

| Table | Columns | File |
|---|---|---|
| websockets_statistics_entries | increments:id, string:app_id, integer:peak_connection_count, integer:websocket_message_count, integer:api_message_count | `database/migrations/0000_00_00_000000_create_websockets_statistics_entries_table.php` |
| users | string:name, string:email, timestamp:email_verified_at, string:password, string:avatar, tinyInteger:role_id | `database/migrations/2014_10_12_000000_create_users_table.php` |
| password_reset_tokens | string:email, string:token, timestamp:created_at | `database/migrations/2014_10_12_100000_create_password_reset_tokens_table.php` |
| failed_jobs | string:uuid, text:connection, text:queue, longText:payload, longText:exception, timestamp:failed_at | `database/migrations/2019_08_19_000000_create_failed_jobs_table.php` |
| personal_access_tokens | morphs:tokenable, string:name, string:token, text:abilities, timestamp:last_used_at, timestamp:expires_at | `database/migrations/2019_12_14_000001_create_personal_access_tokens_table.php` |
| wallet_changes | string:reason, string:change, decimal:value_bonus, decimal:value_total, decimal:value_roi, decimal:value_entry, decimal:refer_rewards, string:game, foreignId:user_id | `database/migrations/2023_09_27_214903_create_wallet_changes_table.php` |
| game_exclusives | bigInteger:game_id | `database/migrations/2023_10_07_183919_create_game_exclusives_table.php` |
| categories | string:name, string:description, string:image, string:slug | `database/migrations/2023_10_07_183920_create_categories_table.php` |
| providers | string:code, string:name, bigInteger:rtp, tinyInteger:status, bigInteger:views | `database/migrations/2023_10_07_183921_create_providers_table.php` |
| games | bigInteger:provider_id, foreign:provider_id, string:game_server_url, string:game_id, string:game_name, string:game_code, string:game_type, string:description, string:cover, string:status, string:technology, tinyInteger:has_lobby, tinyInteger:is_mobile, tinyInteger:has_freespins, tinyInteger:has_tables, tinyInteger:only_demo, bigInteger:rtp, string:distribution, bigInteger:views, boolean:is_featured, boolean:show_home | `database/migrations/2023_10_07_183922_create_games_table.php` |
| game_exclusives | text:loseResults, text:demoWinResults, text:winResults, text:iconsJson, dropColumn:loseResults, dropColumn:demoWinResults, dropColumn:winResults, dropColumn:iconsJson | `database/migrations/2023_10_08_111755_add_fields_to_game_exclusives_table.php` |
| system_wallets | char:label, decimal:balance, decimal:balance_min, decimal:pay_upto_percentage, enum:mode | `database/migrations/2023_10_11_144956_create_system_wallets_table.php` |
| settings | string:software_name, string:software_description, string:software_favicon, string:software_logo_white, string:software_logo_black, string:currency_code, string:prefix, string:decimal_format, string:currency_position, string:storage, decimal:min_deposit, decimal:max_deposit, decimal:min_withdrawal, decimal:max_withdrawal, bigInteger:bonus_vip, boolean:activate_vip_bonus, bigInteger:ngr_percent, bigInteger:revshare_percentage, bigInteger:soccer_percentage, bigInteger:initial_bonus, bigInteger:rollover, bigInteger:rollover_deposit, boolean:suitpay_is_enable, boolean:stripe_is_enable, boolean:bspay_is_enable, tinyInteger:disable_rollover | `database/migrations/2023_10_30_034921_create_settings_table.php` |
| users | string:oauth_id, string:oauth_type, string:last_name, string:cpf, string:phone, tinyInteger:logged_in, tinyInteger:banned, integer:inviter, string:inviter_code, bigInteger:affiliate_revenue_share, decimal:affiliate_cpa, decimal:affiliate_baseline, tinyInteger:is_demo_agent, string:status, dropColumn:oauth_id, dropColumn:oauth_type, dropColumn:avatar, dropColumn:last_name, dropColumn:cpf, dropColumn:phone, dropColumn:logged_in, dropColumn:banned, dropColumn:inviter, dropColumn:affiliate_revenue_share, dropColumn:affiliate_cpa, dropColumn:affiliate_baseline, dropColumn:is_agent, dropColumn:status | `database/migrations/2023_11_04_213841_add_fields_to_users_table.php` |
| currencies | string:name, string:code, string:symbol | `database/migrations/2023_11_07_202919_create_currencies_table.php` |
| currency_alloweds | foreignId:currency_id, boolean:active | `database/migrations/2023_11_07_202919_create_currency_alloweds_table.php` |
| wallets | bigInteger:user_id, foreign:user_id, string:currency, string:symbol, decimal:balance, decimal:balance_withdrawal, decimal:balance_bonus_rollover, decimal:balance_deposit_rollover, decimal:balance_bonus, decimal:balance_cryptocurrency, decimal:balance_demo, decimal:refer_rewards, boolean:hide_balance, boolean:active | `database/migrations/2023_11_07_210310_create_wallets_table.php` |
| withdrawals | string:payment_id, foreignId:user_id, decimal:amount, string:proof, tinyInteger:status, string:pix_key, string:pix_type, string:type, text:bank_info, string:currency, string:symbol | `database/migrations/2023_11_07_214236_create_withdrawals_table.php` |
| deposits | string:payment_id, foreignId:user_id, decimal:amount, string:type, string:proof, tinyInteger:status, string:currency, string:symbol | `database/migrations/2023_11_07_214240_create_deposits_table.php` |
| orders | foreignId:user_id, string:session_id, string:transaction_id, string:game, string:game_uuid, string:type, string:type_money, decimal:amount, string:providers, tinyInteger:refunded, tinyInteger:status, string:round_id | `database/migrations/2023_11_07_214244_create_orders_table.php` |
| notifications | uuid:id, string:type, morphs:notifiable, text:data, timestamp:read_at | `database/migrations/2023_11_07_215204_create_notifications_table.php` |
| transactions | string:payment_id, bigInteger:user_id, foreign:user_id, string:payment_method, decimal:price, string:currency, tinyInteger:status | `database/migrations/2023_11_12_225424_create_transactions_table.php` |
| affiliate_histories | bigInteger:user_id, foreign:user_id, bigInteger:inviter, foreign:inviter, decimal:commission, string:commission_type, tinyInteger:status, tinyInteger:deposited, decimal:deposited_amount, bigInteger:losses, decimal:losses_amount, decimal:commission_paid | `database/migrations/2023_11_12_225431_create_affiliate_histories_table.php` |
| wallets | decimal:total_bet, bigInteger:total_won, bigInteger:total_lose, bigInteger:last_won, bigInteger:last_lose, dropColumn:total_bet, dropColumn:total_won, dropColumn:total_lose, dropColumn:last_won, dropColumn:last_lose | `database/migrations/2023_11_12_234643_add_field_to_wallet_table.php` |
| likes | unsignedBigInteger:user_id, unsignedBigInteger:liked_user_id, foreign:user_id, foreign:liked_user_id | `database/migrations/2023_11_14_203632_create_likes_table.php` |
| — | bigIncrements:id, string:name, string:guard_name, string:model_type | `database/migrations/2023_11_16_155140_create_permission_tables.php` |
| users | string:language, dropColumn:language | `database/migrations/2023_11_17_012533_add_language_to_users_table.php` |
| gateways | string:suitpay_uri, string:suitpay_cliente_id, string:suitpay_cliente_secret, tinyInteger:stripe_production, string:stripe_public_key, string:stripe_secret_key, string:stripe_webhook_key | `database/migrations/2023_11_30_195548_create_gateways_table.php` |
| games_keys | string:merchant_url, string:merchant_id, string:merchant_key, string:agent_code, string:agent_token, string:agent_secret_key, string:api_endpoint, string:salsa_base_uri, string:salsa_pn, string:salsa_key, string:venixcg_api_url, string:venixcg_agent_token, string:venixcg_agent_secret | `database/migrations/2023_11_30_195557_create_games_keys_table.php` |
| setting_mails | string:software_smtp_type, string:software_smtp_mail_host, string:software_smtp_mail_port, string:software_smtp_mail_username, string:software_smtp_mail_password, string:software_smtp_mail_encryption, string:software_smtp_mail_from_address, string:software_smtp_mail_from_name | `database/migrations/2023_11_30_195609_create_setting_mails_table.php` |
| banners | string:link, string:image, string:type, text:description | `database/migrations/2023_12_18_172721_create_banners_table.php` |
| custom_layouts | string:font_family_default, string:primary_color, string:primary_opacity_color, string:secundary_color, string:gray_dark_color, string:gray_light_color, string:gray_medium_color, string:gray_over_color, string:title_color, string:text_color, string:sub_text_color, string:placeholder_color, string:background_color, string:border_radius, string:background_base, string:input_primary_dark, string:input_primary, string:background_base_dark, string:carousel_banners, string:carousel_banners_dark, string:sidebar_color, string:sidebar_color_dark, string:navtop_color, string:navtop_color_dark, string:side_menu, string:side_menu_dark, string:card_color, string:card_color_dark, string:footer_color, string:footer_color_dark, text:custom_css, text:custom_js | `database/migrations/2023_12_31_121453_create_custom_layouts_table.php` |
| ggr_games_fivers | bigInteger:user_id, foreign:user_id, string:provider, string:game, decimal:balance_bet, decimal:balance_win, string:currency | `database/migrations/2024_01_01_193712_create_g_g_r_games_fivers_table.php` |
| sub_affiliates | bigInteger:affiliate_id, foreign:affiliate_id, bigInteger:user_id, foreign:user_id, tinyInteger:status | `database/migrations/2024_01_10_001705_create_sub_affiliates_table.php` |
| vibra_casino_games | string:game_name, string:game_id, string:game_cover, boolean:status | `database/migrations/2024_01_11_231932_create_vibra_casino_games_table.php` |
| missions | string:challenge_name, text:challenge_description, text:challenge_rules, string:challenge_type, string:challenge_link, dateTime:challenge_start_date, dateTime:challenge_end_date, decimal:challenge_bonus, bigInteger:challenge_total, string:challenge_currency, string:challenge_provider, string:challenge_gameid | `database/migrations/2024_01_14_155144_create_missions_table.php` |
| mission_users | bigInteger:user_id, foreign:user_id, bigInteger:mission_id, foreign:mission_id, bigInteger:rounds, decimal:rewards, tinyInteger:status | `database/migrations/2024_01_14_155150_create_mission_users_table.php` |
| category_game | foreignId:category_id, foreignId:game_id | `database/migrations/2024_01_20_144529_create_category_games_table.php` |
| games_keys | string:vibra_site_id, string:vibra_game_mode, dropColumn:vibra_site_id, dropColumn:vibra_game_mode | `database/migrations/2024_01_20_182155_add_vibra_to_games_keys_table.php` |
| game_favorites | unsignedBigInteger:user_id, unsignedBigInteger:game_id, foreign:user_id, foreign:game_id | `database/migrations/2024_01_21_173742_create_game_favorites_table.php` |
| game_likes | unsignedBigInteger:user_id, unsignedBigInteger:game_id, foreign:user_id, foreign:game_id | `database/migrations/2024_01_21_173752_create_game_likes_table.php` |
| game_reviews | unsignedBigInteger:user_id, unsignedBigInteger:game_id, foreign:user_id, foreign:game_id, string:description, integer:rating | `database/migrations/2024_01_21_173803_create_game_reviews_table.php` |
| wallets | bigInteger:vip_level, bigInteger:vip_points, dropColumn:vip_level, dropColumn:vip_points | `database/migrations/2024_01_28_194456_add_vip_to_wallet_table.php` |
| vips | string:bet_symbol, bigInteger:bet_level, bigInteger:bet_required, string:bet_period, bigInteger:bet_bonus | `database/migrations/2024_01_28_194645_create_vips_table.php` |
| vip_users | bigInteger:user_id, foreign:user_id, bigInteger:vip_id, foreign:vip_id, bigInteger:level, bigInteger:points, tinyInteger:status | `database/migrations/2024_01_28_231843_create_vip_users_table.php` |
| settings | bigInteger:withdrawal_limit, string:withdrawal_period, dropColumn:withdrawal_limit, dropColumn:withdrawal_period | `database/migrations/2024_01_29_102939_add_paid_to_limits_table.php` |
| affiliate_withdraws | string:payment_id, foreignId:user_id, decimal:amount, string:proof, tinyInteger:status, string:pix_key, string:pix_type, string:type, text:bank_info, string:currency, string:symbol | `database/migrations/2024_01_30_120547_create_affiliate_withdraws_table.php` |
| games_keys | string:worldslot_agent_code, string:worldslot_agent_token, string:worldslot_agent_secret_key, string:worldslot_api_endpoint, dropColumn:worldslot_agent_code, dropColumn:worldslot_agent_token, dropColumn:worldslot_agent_secret_key, dropColumn:worldslot_api_endpoint | `database/migrations/2024_02_09_233936_add_worldslot_to_games_keys_table.php` |
| settings | boolean:disable_spin, dropColumn:disable_spin | `database/migrations/2024_02_10_191215_add_disable_spin_to_settings_table.php` |
| games_keys | string:games2_agent_code, string:games2_agent_token, string:games2_agent_secret_key, string:games2_api_endpoint, dropColumn:games2_agent_code, dropColumn:games2_agent_token, dropColumn:games2_agent_secret_key, dropColumn:games2_api_endpoint | `database/migrations/2024_02_17_210822_add_games2_to_games_keys_table.php` |
| settings | bigInteger:perc_sub_lv1, bigInteger:perc_sub_lv2, bigInteger:perc_sub_lv3, dropColumn:perc_sub_lv1, dropColumn:perc_sub_lv2, dropColumn:perc_sub_lv3 | `database/migrations/2024_02_20_004853_add_sub_to_settings_table.php` |
| ggr_games_world_slots | foreignId:user_id, string:provider, string:game, decimal:balance_bet, decimal:balance_win, string:currency | `database/migrations/2024_02_26_144235_create_ggr_games_world_slots_table.php` |
| games_keys | string:evergame_agent_code, string:evergame_agent_token, string:evergame_api_endpoint, dropColumn:evergame_agent_code, dropColumn:evergame_agent_token, dropColumn:evergame_api_endpoint | `database/migrations/2024_03_01_172613_add_evergame_to_games_keys_table.php` |
| games_keys | string:venix_agent_code, string:venix_agent_token, string:venix_agent_secret, dropColumn:venix_agent_code, dropColumn:venix_agent_token, dropColumn:venix_agent_secret | `database/migrations/2024_03_03_201700_add_venixkey_to_games_keys_table.php` |
| games_keys | string:play_gaming_hall, string:play_gaming_key, string:play_gaming_login, dropColumn:play_gaming_hall, dropColumn:play_gaming_key, dropColumn:play_gaming_login | `database/migrations/2024_03_08_201557_add_play_gaming_to_games_keys_table.php` |
| custom_layouts | longText:custom_header, longText:custom_body, dropColumn:custom_header, dropColumn:custom_body | `database/migrations/2024_03_21_154342_add_headerbody_to_custom_layouts_table.php` |
| gateways | string:public_key, string:private_key, dropColumn:public_key, dropColumn:private_key | `database/migrations/2024_03_21_223739_add_sharkpay_to_gateways_table.php` |
| transactions | string:reference, dropColumn:reference | `database/migrations/2024_03_21_230017_add_reference_to_transactions_table.php` |
| settings | bigInteger:rollover_protection, dropColumn:rollover_protection | `database/migrations/2024_03_24_125025_add_rollver_protection_to_settings_table.php` |
| transactions | boolean:accept_bonus, dropColumn:accept_bonus | `database/migrations/2024_03_24_134101_add_accept_bonus_to_transactions_table.php` |
| affiliate_histories | decimal:receita, dropColumn:receita | `database/migrations/2024_03_24_172243_add_receita_to_affiliate_histories_table.php` |
| gateways | string:mp_client_id, string:mp_client_secret, string:mp_public_key, string:mp_access_token, dropColumn:mp_client_id, dropColumn:mp_client_secret, dropColumn:mp_public_key, dropColumn:mp_access_token | `database/migrations/2024_03_25_231103_add_mercado_pago_column_to_gateways_table.php` |
| settings | decimal:cpa_value, decimal:cpa_baseline, dropColumn:cpa_value, dropColumn:cpa_baseline | `database/migrations/2024_03_26_161932_add_baseline_column_to_settings_table.php` |
| games_keys | string:pig_agent_code, string:pig_agent_token, string:pig_agent_secret, dropColumn:pig_agent_code, dropColumn:pig_agent_token, dropColumn:pig_agent_secret | `database/migrations/2024_03_26_234226_add_playigaming_column_to_games_key_table.php` |
| settings | boolean:sharkpay_is_enable, boolean:digitopay_is_enable, boolean:mercadopago_is_enable, boolean:turn_on_football, boolean:revshare_reverse, boolean:maintenance_mode, bigInteger:withdrawal_limit, string:withdrawal_period, decimal:cpa_baseline, decimal:cpa_value, string:software_background | `database/migrations/2024_03_31_124211_add_digitopay_to_settings_table.php` |
| reports | bigInteger:user_id, string:description, string:page_url, string:page_action | `database/migrations/2024_08_05_170433_create_reports_table.php` |
| jobs | bigIncrements:id, string:queue, longText:payload, unsignedTinyInteger:attempts, unsignedInteger:reserved_at, unsignedInteger:available_at, unsignedInteger:created_at | `database/migrations/2025_01_15_134307_create_jobs_table.php` |
| users | string:withdrawal_phone, timestamp:phone_verified_at | `database/migrations/2026_06_15_071431_add_withdrawal_phone_to_users_table.php` |

## SQL dump tables (101)

| Table | Columns | FKs | Indexes | File |
|---|---:|---:|---:|---|
| affiliate_histories | 14 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| affiliate_withdraws | 14 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| banners | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| categories | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| category_game | 2 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| currencies | 6 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| currency_alloweds | 5 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| custom_layouts | 43 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| debug | 1 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| deposits | 11 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| digito_pay_payments | 11 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| failed_jobs | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| game_favorites | 5 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| game_likes | 4 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| game_reviews | 6 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| games | 23 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| games_keys | 39 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| gateways | 24 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| ggds_spin_config | 4 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| ggds_spin_runs | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| ggr_games | 11 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| ggr_games_world_slots | 9 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| jobs | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| likes | 5 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| migrations | 3 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| mission_users | 8 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| missions | 15 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| model_has_permissions | 3 | 1 | 0 | `sql/viperpro.1.6.1.sql` |
| model_has_roles | 3 | 1 | 0 | `sql/viperpro.1.6.1.sql` |
| notifications | 8 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| orders | 16 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| password_reset_tokens | 3 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| permissions | 5 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| personal_access_tokens | 10 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| providers | 10 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| reports | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| role_has_permissions | 2 | 2 | 0 | `sql/viperpro.1.6.1.sql` |
| roles | 5 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| setting_mails | 11 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| settings | 44 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| sub_affiliates | 6 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| suit_pay_payments | 11 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| system_wallets | 8 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| transactions | 11 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| users | 26 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| vip_users | 8 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| vips | 8 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| wallet_changes | 12 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| wallets | 23 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| websockets_statistics_entries | 7 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| withdrawals | 14 | 0 | 0 | `sql/viperpro.1.6.1.sql` |
| affiliate_histories | 14 | 0 | 0 | `sql/viperpro.sql` |
| affiliate_withdraws | 14 | 0 | 0 | `sql/viperpro.sql` |
| banners | 7 | 0 | 0 | `sql/viperpro.sql` |
| categories | 7 | 0 | 0 | `sql/viperpro.sql` |
| category_game | 2 | 0 | 0 | `sql/viperpro.sql` |
| currencies | 6 | 0 | 0 | `sql/viperpro.sql` |
| currency_alloweds | 5 | 0 | 0 | `sql/viperpro.sql` |
| custom_layouts | 43 | 0 | 0 | `sql/viperpro.sql` |
| debug | 1 | 0 | 0 | `sql/viperpro.sql` |
| deposits | 11 | 0 | 0 | `sql/viperpro.sql` |
| digito_pay_payments | 11 | 0 | 0 | `sql/viperpro.sql` |
| failed_jobs | 7 | 0 | 0 | `sql/viperpro.sql` |
| game_favorites | 5 | 0 | 0 | `sql/viperpro.sql` |
| game_likes | 4 | 0 | 0 | `sql/viperpro.sql` |
| game_reviews | 6 | 0 | 0 | `sql/viperpro.sql` |
| games | 23 | 0 | 0 | `sql/viperpro.sql` |
| games_keys | 35 | 0 | 0 | `sql/viperpro.sql` |
| gateways | 22 | 0 | 0 | `sql/viperpro.sql` |
| ggds_spin_config | 4 | 0 | 0 | `sql/viperpro.sql` |
| ggds_spin_runs | 7 | 0 | 0 | `sql/viperpro.sql` |
| ggr_games | 11 | 0 | 0 | `sql/viperpro.sql` |
| ggr_games_world_slots | 9 | 0 | 0 | `sql/viperpro.sql` |
| likes | 5 | 0 | 0 | `sql/viperpro.sql` |
| migrations | 3 | 0 | 0 | `sql/viperpro.sql` |
| mission_users | 8 | 0 | 0 | `sql/viperpro.sql` |
| missions | 15 | 0 | 0 | `sql/viperpro.sql` |
| model_has_permissions | 3 | 1 | 0 | `sql/viperpro.sql` |
| model_has_roles | 3 | 1 | 0 | `sql/viperpro.sql` |
| notifications | 8 | 0 | 0 | `sql/viperpro.sql` |
| orders | 16 | 0 | 0 | `sql/viperpro.sql` |
| password_reset_tokens | 3 | 0 | 0 | `sql/viperpro.sql` |
| permissions | 5 | 0 | 0 | `sql/viperpro.sql` |
| personal_access_tokens | 10 | 0 | 0 | `sql/viperpro.sql` |
| providers | 10 | 0 | 0 | `sql/viperpro.sql` |
| reports | 7 | 0 | 0 | `sql/viperpro.sql` |
| role_has_permissions | 2 | 2 | 0 | `sql/viperpro.sql` |
| roles | 5 | 0 | 0 | `sql/viperpro.sql` |
| setting_mails | 11 | 0 | 0 | `sql/viperpro.sql` |
| settings | 44 | 0 | 0 | `sql/viperpro.sql` |
| sub_affiliates | 6 | 0 | 0 | `sql/viperpro.sql` |
| suit_pay_payments | 11 | 0 | 0 | `sql/viperpro.sql` |
| system_wallets | 8 | 0 | 0 | `sql/viperpro.sql` |
| transactions | 11 | 0 | 0 | `sql/viperpro.sql` |
| users | 26 | 0 | 0 | `sql/viperpro.sql` |
| vip_users | 8 | 0 | 0 | `sql/viperpro.sql` |
| vips | 8 | 0 | 0 | `sql/viperpro.sql` |
| wallet_changes | 12 | 0 | 0 | `sql/viperpro.sql` |
| wallets | 23 | 0 | 0 | `sql/viperpro.sql` |
| websockets_statistics_entries | 7 | 0 | 0 | `sql/viperpro.sql` |
| withdrawals | 14 | 0 | 0 | `sql/viperpro.sql` |

## Jobs / commands / schedule

- Jobs: `app/Jobs/DownloadVenixCGGameImageJob.php`
- Commands: `app/Console/Commands/Games/EverGamesList.php`, `app/Console/Commands/Games/EverProviderList.php`, `app/Console/Commands/Games/FiversGamesList.php`, `app/Console/Commands/Games/FiversProviderList.php`, `app/Console/Commands/Games/Games2ApiList.php`, `app/Console/Commands/Games/Games2ApiProviderList.php`, `app/Console/Commands/Games/PlayGamingGamesList.php`, `app/Console/Commands/Games/SalsaGameList.php`, `app/Console/Commands/Games/VenixGamesList.php`, `app/Console/Commands/Games/VenixProviderList.php`, `app/Console/Commands/Games/WorldSlotGamesList.php`, `app/Console/Commands/Games/WorldSlotProviderList.php`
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
- DigitoPayTrait
- SharkPayTrait
- EvergameTrait
- FiversTrait
- Games2ApiTrait
- PlayGamingTrait
- PrivateGamesTrait
- SalsaGamesTrait
- SlotegratorTrait
- VenixCGTrait
- VeniXTrait
- VibraTrait
- WorldSlotTrait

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
- `FILESYSTEM_DISK` = `local`
- `QUEUE_CONNECTION` = `sync`
- `SESSION_DRIVER` = `file`
- `SESSION_LIFETIME` = `120`
- `MEMCACHED_HOST` = `127.0.0.1`
- `REDIS_HOST` = `127.0.0.1`
- `REDIS_PASSWORD` = `***`
- `REDIS_PORT` = `6379`
- `MAIL_MAILER` = `smtp`
- `MAIL_HOST` = `mailpit`
- `MAIL_PORT` = `1025`
- `MAIL_USERNAME` = `null`
- `MAIL_PASSWORD` = `***`
- `MAIL_ENCRYPTION` = `null`
- `MAIL_FROM_ADDRESS` = `"hello@example.com"`
- `MAIL_FROM_NAME` = `"${APP_NAME}"`
- `AWS_ACCESS_KEY_ID` = `***`
- `AWS_SECRET_ACCESS_KEY` = `***`
- `AWS_DEFAULT_REGION` = `us-east-1`
- `AWS_BUCKET` = ``
- `AWS_USE_PATH_STYLE_ENDPOINT` = `false`
- `PUSHER_APP_ID` = ``
- `PUSHER_APP_KEY` = `***`
- `PUSHER_APP_SECRET` = `***`
- `PUSHER_HOST` = ``
- `PUSHER_PORT` = `443`
- `PUSHER_SCHEME` = `https`
- `PUSHER_APP_CLUSTER` = `mt1`
- `VITE_APP_NAME` = `"${APP_NAME}"`
- `VITE_PUSHER_APP_KEY` = `***`
- `VITE_PUSHER_HOST` = `"${PUSHER_HOST}"`
- `VITE_PUSHER_PORT` = `"${PUSHER_PORT}"`
- `VITE_PUSHER_SCHEME` = `"${PUSHER_SCHEME}"`
- `VITE_PUSHER_APP_CLUSTER` = `"${PUSHER_APP_CLUSTER}"`

## Risk flags

- eval: 0
- base64: 3 → `app/Helpers/Core.php`, `app/Http/Controllers/Api/Auth/AuthController.php`, `app/Traits/Providers/SalsaGamesTrait.php`
- gzinflate: 0
- ioncube: 0
- hardcodedSecrets: 6 → `resources/js/Components/Nav/NavTopComponent.vue`, `resources/js/Pages/ApiData/DataPage.vue`, `resources/js/Pages/Auth/LoginPage.vue`, `resources/js/Pages/Auth/RegisterPage.vue`, `resources/js/Pages/Auth/ResetPassword.vue`, `resources/js/Pages/Sport/SportLiveGamesPage.vue`
- externalDomains: 45 → `venix.games`, `www.sharkpay.com.br`, `www.googleapis.com`, `sharkpay.com.br`, `tbs2api.aslot.net`, `sharkconnect.com.br`, `assets.mick.vsslots.com`, `docs.guzzlephp.org`, `developer.mozilla.org`, `sqs.us-east-1.amazonaws.com`, `api.worldslotgame.com`, `viperpro.test`
- missingMigrations: false

## Tests

- `tests/CreatesApplication.php`
- `tests/Feature/ExampleTest.php`
- `tests/TestCase.php`
- `tests/Unit/ExampleTest.php`
