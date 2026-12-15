# 25 — আর্কিটেকচার সিদ্ধান্ত (লক করা)

> **প্রশ্ন:** DarazPlay-এর ব্যাকএন্ড Laravel না Node? আমরা Laravel রাখলে কি একইভাবে চলবে?
> **উত্তর:** ফ্রন্টএন্ড **Angular 21 SSR**, ব্যাকএন্ড **Laravel** — দুটো আলাদা প্রসেস, একটাই JSON চুক্তি। ওদের ব্যাকএন্ড কী, তা আমাদের সিদ্ধান্ত বদলায় না।

---

## ১. Target আর্কিটেকচার

```
Browser / PWA
   │  HTTPS
   ▼
CDN  (img.<brand>.com/<brand>/h5/  →  static JS/CSS/images)
   │
   ▼
Angular 21 SSR  (Node/Express — শুধু HTML render + hydrate)
   │  fetch  /api/v1/*  (internal URL, server-side)
   ▼
Laravel 10  (viperpro base)  ── MySQL
   │
   ├── WalletService + wallet_ledger (idempotent)
   ├── Deposit / Withdraw / KYC services
   ├── GameLaunchService → provider APIs
   ├── Tbs2Client → sportsbook
   └── Filament 3 admin
```

**কী কোথায় থাকে**

| স্তর | দায়িত্ব | নয় |
|---|---|---|
| Angular SSR | DOM, route, SEO meta, hydration, PWA | টাকা/ব্যালেন্স হিসাব নয় |
| Laravel | auth, wallet, ledger, deposit/withdraw, KYC, launch, admin | HTML render নয় |
| CDN | static assets, cache | business logic নয় |
| MySQL | source of truth | — |

---

## ২. প্রমাণ: তিন ব্র্যান্ড একই ইঞ্জিন

| ব্র্যান্ড | URL | Angular | theme-color | CDN প্রিফিক্স |
|---|---|---|---|---|
| DarazPlay | `darazplay.life` | 21.2.9 | `#147B44` | `img.d4040p.com/dp/h5/` |
| Khelaghor88 | `khelabd88.com/bd/bn` | 21.2.9 | `#394D4C` | `img.k516g.com/kg/h5/` |
| BetVisa | `betvisa22.com/bd/en` | 21.2.9 | `#181818` | `img.b5611vs.com/bvs/h5/` |

একই `data-beasties-container`, `ng-app-id="serverApp"`, `.layout-desktop__*`, `.left-menu--mini`,
`--layout-desktop-left-menu-min-width: 63px`, `--layout-desktop-left-menu-max-width: 250px`,
`--header-desktop-height: 60px`, `--layout-desktop-content-max-width: 1200px`।
**= white-label প্ল্যাটফর্ম; ব্র্যান্ড = টোকেন + লোগো + CDN প্রিফিক্স।**

---

## ৩. ওদের ব্যাকএন্ড কী — জানা দরকার?

**না।** কারণ:
- Angular শুধু HTTP JSON দেখে; Laravel/Node/PHP/Go — কোনোটাই UI জানে না।
- আমাদের সব স্ক্রিন/ফ্লো/ক্যালকুলেশন Laravel-এ হবে; Angular শুধু `ApiService` দিয়ে কথা বলবে।
- চুক্তি (`18`) আর অ্যাডাপ্টার (`ADAPTER_PLAN`) ঠিক থাকলে backend ভাষা বদলালেও UI অপরিবর্তিত।

> তবু জানতে চাইলে: লাইভ সাইটে ব্রাউজার Network ট্যাবে `laravel_session`/`XSRF-TOKEN`,
> ৪২২ validation shape, `/sanctum/csrf-cookie` — এগুলো Laravel-এর ফিঙ্গারপ্রিন্ট। Cloudflare
> সরাসরি curl আটকায়, তাই আসল ব্রাউজার সেশন লাগবে। এটা শুধু কৌতূহল, ব্লকার নয়।

---

## ৪. Laravel-এ যা যা যোগ হবে (ওদের আচরণের সমান)

| ক্ষেত্র | আমাদের সমাধান |
|---|---|
| Auth | JWT/Sanctum, `/api/v1/auth/*`, rate limit, session regenerate |
| Wallet | multi-wallet + `wallet_ledger`, `lockForUpdate`, string decimal |
| Deposit | manual bKash/Nagad + auto gateway adapter, trxId unique, poll |
| Withdraw | KYC/phone gate, hold, approve/reject + refund |
| KYC | NID + selfie upload, Filament review |
| Games | `/games/{id}/launch`, provider trait, no URL cache |
| Sports | TBS2 client (from `hoe`), callback → ledger |
| CMS | promotion/winner/VIP/referral, cache 60s |
| Admin | Filament 3 resources/actions |
| i18n | বাংলা locale + copy deck |

প্রতিটির বিস্তারিত: `18_BACKEND_INTEGRATION_CONTRACT.md`, `GAP_PLAN.md`, `ADAPTER_PLAN.md`।

---

## ৫. এক প্রম্পটে বিল্ড

ফ্রন্টএন্ড: `A0_ALL_IN_ONE.txt` (+ PDF) → ৯০% প্রথম পাস।
ব্যাকএন্ড: আলাদা চ্যাটে `B6_BACKEND.txt` → first slice।
নতুন কিছু লাগলে: `24_ONE_PROMPT_BUILD.md` §৩-এর ৮-ধাপের প্রম্পট।

> **লক:** ফ্রন্টএন্ড Angular 21 SSR, ব্যাকএন্ড Laravel, চুক্তি `/api/v1` + `{ok,data,meta}`। এই তিনটি বদলাবে না।
