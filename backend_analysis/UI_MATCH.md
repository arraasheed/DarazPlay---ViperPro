# UI_MATCH — DarazPlay আসল স্ট্যাক ও দেওয়া প্রজেক্টগুলোর UI মিল

> **প্রশ্ন ১:** বর্তমান DarazPlay কোন আর্কিটেকচারে?
> **প্রশ্ন ২:** দেওয়া ৬টি প্রজেক্টের frontend-এর সাথে আমাদের UI মেলে কি? মিললে নতুন করে না বানিয়ে ব্যবহার করা যায়?
> **পদ্ধতি:** লাইভ `darazplay.life`-এর SSR HTML, JS bundle নাম, meta, CSS variable + ৬টি প্রজেক্টের `package.json`/`resources` read-only পরীক্ষা।

---

## ১. আসল DarazPlay — প্রমাণসহ

| প্রমাণ | মানে |
|---|---|
| `<html ... data-beasties-container>` + `ng-app-id="serverApp"` + `_nghost-serverApp-*` | **Angular** (SSR/Universal) |
| `ng-version="21.2.9"` | **Angular 21** (সর্বশেষ প্রজন্ম) |
| `<base href="/">`, `<app-root>` | Angular bootstrap |
| `runtime.<hash>.js`, `polyfills.<hash>.js`, `main.<hash>.js` from `img.d4040p.com/dp/h5/` | CDN-served Angular bundle |
| CSS: `--primary`, `--surface-default`, `--header-home-bg-from`, `--leftmenu-category-bg`, `--radius-md` | **design-token driven** থিমিং |
| `<meta name="theme-color" content="#147B44">` | DarazPlay প্রাইমারি সবুজ |
| `apple-mobile-web-app-*`, PWA icon | PWA-enabled |
| একই DOM, ভিন্ন টোকেন: DarazPlay (সবুজ) / Khelaghor (কালো-লাল) / BetVisa (কালো-হলুদ) | **multi-brand একই কোডবেস** |

**সিদ্ধান্ত:** DarazPlay = **Angular 21 SPA + SSR**, token-based multi-brand UI। Node/Angular বলে backend-ও Node — এমন প্রমাণ **নেই**; API আলাদা (HTML-এ প্রকাশ পায় না)।

> **আমাদের ক্লোনও Angular-এ বানানো হচ্ছে** — এটাই সঠিক, কারণ স্ক্রিনশট/টোকেন Angular DOM-এর সাথে মাপা।

---

## ১.৫ তিন ব্র্যান্ড = একই ইঞ্জিন (২০২৬-১২-১৩ যাচাই)

| ব্র্যান্ড | URL | `ng-version` | theme-color | CDN বান্ডল | app title |
|---|---|---|---|---|---|
| DarazPlay | `darazplay.life` | **21.2.9** | `#147B44` | `img.d4040p.com/dp/h5/` | `DP` |
| Khelaghor88 | `khelabd88.com/bd/bn` | **21.2.9** | `#394D4C` | `img.k516g.com/kg/h5/` | `KG` |
| BetVisa | `betvisa22.com/bd/en` | **21.2.9** | `#181818` | `img.b5611vs.com/bvs/h5/` | — |

তিনটিতেই **হুবহু একই স্ট্রাকচার**:
- `data-beasties-container`, `ng-app-id="serverApp"`, `_nghost-serverApp-*`
- একই CSS ভেরিয়েবল: `--header-background`, `--leftmenu-category-bg`, `--leftmenu-head-bg`, `--layout-desktop-left-menu-min-width: 63px`, `--layout-desktop-left-menu-max-width: 250px`, `--header-desktop-height: 60px`, `--layout-desktop-content-max-width: 1200px`
- একই ক্লাস: `.layout-desktop__inner`, `.layout-desktop__menu`, `.left-menu--mini`, `.header-desktop__...`, `.carousel__...`, `.footer__...`
- একই `runtime.*.js` / `polyfills.*.js` / `main.*.js` ট্রিপলেট, শুধু ব্র্যান্ড-প্রিফিক্স আলাদা
- PWA icon + `apple-mobile-web-app-*`, JSON-LD (BetVisa-তে multi-country)

**অর্থ:** এটা একটা **white-label প্ল্যাটফর্ম**; ব্র্যান্ড বদল = CDN প্রিফিক্স + `--token` মান + লোগো/ফন্ট। আমাদের `23_BRAND_KIT.md` ঠিক এই মডেলই অনুসরণ করে।

---

## ২. দেওয়া ৬টি প্রজেক্টের frontend স্ট্যাক

| প্রজেক্ট | frontend | প্রমাণ |
|---|---|---|
| `viperpro` (লোকাল) | **Vue 3 + Vite** + jQuery | `package.json`: `vue@^3.3.7`, `vite@^4.5.2` |
| `ViperPro_Casino` (স্টক) | Vue 3 + Vite | একই |
| `goldsvet 11.5` | **Blade + jQuery + Bootstrap + DataTables** | `laravel-mix@4`, `resources/views/frontend/Default` |
| `hoe` | **Blade + jQuery/AJAX** | `laravel-mix@6`, `resources/views/pages/*` |
| `goldenx` | **Blade + Vue 2 (partial) + jQuery** | `vue@^2.5.17`, `laravel-mix@5` |
| `ALMAZ` | **Vue 2 SPA** | `vue@^2.6.11` |

**কোনোটিই Angular বা React নয়।** কোনো `@angular/core`, `next`, `react` নেই।

---

## ৩. UI মিল — সৎ স্কোর

| দিক | viperpro (Vue3) | almaz (Vue2) | goldsvet/hoe/goldenx (Blade) |
|---|---|---|---|
| আইকন রেল | ❌ (২৫৬px টেক্সট সাইডবার) | ✅ **৭৫px আইকন রেল, hover-এ ১৮০px** (`_leftside.scss`) | ❌ |
| হেডার (লোগো + Sign up/Login) | ✅ কাছাকাছি | ✅ | ⚠️ ভিন্ন |
| হিরো ক্যারোসেল | ✅ | ✅ | ✅ |
| আইকন ক্যাটাগরি স্ট্রিপ | ⚠️ ছবি+টেক্সট কার্ড | ✅ ফিল্টার-মেনু আইকন | ❌ |
| ৮-কলাম গেম গ্রিড | ❌ (২/৬ কলাম) | ⚠️ ৭-কলাম ক্যারোসেল | ⚠️ |
| গেম কার্ড স্টাইল | ⚠️ | ⚠️ | ⚠️ |
| থিম টোকেন | ⚠️ Tailwind+CSS | ❌ hardcoded SCSS | ❌ hardcoded |
| PWA/লোডার | ⚠️ | ❌ | ❌ |
| **সামগ্রিক মিল** | **~৫৫% (pattern)** | **~৫০% (shell)** | **~২০–৩০%** |
| স্ট্যাক মিল | ❌ Vue 3 | ❌ Vue 2 | ❌ Blade |

**পাঠ:** দুটোই *কাছাকাছি ধারণা* দেয় — viperpro সেকশন/প্রোভাইডার রেল/ডিপোজিট ফ্লো-তে, almaz শেল-এ (আইকন রেল + প্রতি-ক্যাটাগরি ক্যারোসেল)। কিন্তু **মার্কআপ, স্টাইল, টোকেন, ফ্রেমওয়ার্ক — সব আলাদা**। এগুলোকে DarazPlay বানাতে হলে কার্যত প্রতিটি কম্পোনেন্ট রিরাইট — pixel-clone হবে না।

---

## ৪. সিদ্ধান্ত

1. **Player UI:** নতুন Angular clone (এই প্যাকেটের স্ক্রিনশট + টোকেন + JSON-ই সত্য)। কোনো Vue/Blade টেমপ্লেট base নয়।
2. **Backend:** `viperpro` Laravel base (আগের সিদ্ধান্ত) — UI-এর সাথে সম্পর্ক নেই, API দিয়েই যুক্ত।
3. **Admin panel:** `viperpro` Filament 3 **reuse** করা যাবে — এটা player UI নয়, তাই মিলের প্রশ্ন নেই।
4. **অংশ হিসেবে নেওয়া যেতে পারে (কোড নয়, আইডিয়া):**
   - viperpro: provider rail, mission/VIP কার্ড, deposit widget-এর interaction pattern।
   - almaz: **আইকন-রেল শেল** (৭৫px → hover ১৮০px), প্রতি-ক্যাটাগরি ক্যারোসেল, মডাল/ভাষা সুইচার প্যাটার্ন।
   - goldsvet: tournament/progress স্ক্রিনের information architecture।

> **সতর্কতা:** DarazPlay-এর লোগো/আর্ট/গেম থাম্বনেইল অন্যের সম্পত্তি হতে পারে — নতুন ব্র্যান্ডে নিজের লাইসেন্সড অ্যাসেট ব্যবহার করুন।

---

## ৫. প্রমাণ কোথায়

- লাইভ HTML: `darazplay.life` (SSR, Angular 21.2.9) — ২০২৬-১২-১৩ পরীক্ষিত।
- মার্কেটিং সাইট `darazplay.com` আলাদা (WordPress) — অ্যাপ নয়।
- ৬ প্রজেক্টের `package.json` ও `resources/` — উপরের টেবিল।
