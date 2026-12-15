# ০৬ — ALMAZ — আর্কিটেকচার রিপোর্ট (Vue frontend only)

> **স্ট্যাটাস:** **backend নেই** — base candidate নয়; শুধু UI/UX রেফারেন্স।
> **রুট:** `D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\ALMAZ`
> **অটো-ইনভেন্টরি:** `almaz-frontend.json` / `almaz-frontend.md`

---

## ১. এক নজরে

| বিষয় | মান |
|---|---|
| ধরন | Vue SPA (Vite) — `src/` |
| PHP / Laravel | **০ ফাইল** |
| Routes / Controllers / Models / Migrations | **০ / ০ / ০ / ০** |
| SQL dump | নেই |
| ফাইল স্ক্যান | ৬৪ |
| Framework | Vue (package.json) |
| বহিঃডোমেইন | `friends-casino36.com`, `friends-casino.onl` |
| License | UNKNOWN |

---

## ২. কী আছে

- `src/components/modals/` — SignIn, SignUp, Forgot, Wallet, Confirm, TwoFactorSettings, FriendsClub।
- `src/components/layout/` — Header, Leftside, MobileMenu, Footer (ভাষা নির্বাচক সহ)।
- `src/views/` — Main, Lobby,game/Index, Wallet, Promo, Fair, Help, Loyalty।
- `src/components/pages/` — settings/**, partner/stats, help, loyalty।
- থিমিং/CSS, i18n (একাধিক ভাষা), crypto/currency UI, VIP/loyalty UI, sports/live-casino মেনু (শুধু UI)।

## ৩. কী নেই (এবং তাই গুরুত্বপূর্ণ)

| নেই | প্রভাব |
|---|---|
| Laravel backend | কোনো API/DB/auth server নেই |
| `gameLaunch` কোড | গেম URL/টোকেন নেই |
| Payment/gateway | ডিপোজিট/উইথড্র API নেই |
| Admin panel | নেই |
| Sportsbook | শুধু মেনু/লেবেল |
| Ledger/wallet server | শুধু UI state |

---

## ৪. উপযোগিতা

1. **ডিজাইন রেফারেন্স:** আমাদের DarazPlay ক্লোনের তুলনায় ভিন্ন লেআউট/মডাল প্যাটার্ন; শুধু অনুপ্রেরণা।
2. **i18n প্যাটার্ন:** ভাষা সুইচার ও অনুবাদ ফাইল গঠন।
3. **VIP/loyalty/help সেন্টার UI:** ধারণা নেওয়া যেতে পারে।
4. **backend হিসেবে ব্যবহার করা যাবে না** — কোনো সার্ভার লজিক নেই।

> **সতর্কতা:** frontend-টি কোনো এজেন্সি/ডেমোর হতে পারে; কোনো API base URL বা secret ব্যবহার করবেন না।

---

## ৫. স্কোর

| ক্ষেত্র | ওজন | স্কোর |
|---|---:|---:|
| সব backend ক্ষেত্র | ৯৬ | ০ |
| Code structure (frontend) | ৬ | ১.০ |
| i18n | ৪ | ১.০ |
| **মোট** | **১০০** | **২.০** |

**রায়:** backend base নয়। packet-এ শুধু "UI reference, no backend" হিসেবে উল্লেখ থাকবে।
