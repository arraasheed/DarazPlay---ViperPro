# 23 — Brand Kit (একই ক্লোন, নতুন ব্র্যান্ড — ৫ মিনিটে)

> **প্রমাণ:** DarazPlay (সবুজ) / Khelaghor (কালো-লাল) / BetVisa (কালো-হলুদ) — **একই লেআউট, একই DOM**, শুধু টোকেন বদল। লাইভ সাইট Angular 21 + CSS variables (`--primary`, `--surface-default`, `--header-home-bg`, `--leftmenu-category-bg`)।
> **নীতি:** ব্র্যান্ড = **লোগো + রঙ + ফন্ট + রেডিয়াস**। লেআউট, স্পেসিং, কম্পোনেন্ট জ্যামিতি, বাংলা কপি — **কখনো বদলাবে না**।

---

## ১. এক নজরে: ব্র্যান্ড বদলাতে কী লাগে

| বাধ্যতামূলক | ঐচ্ছিক |
|---|---|
| ব্র্যান্ড নাম | সেকেন্ডারি রঙ |
| লোগো (SVG/PNG) | অ্যাকসেন্ট (গোল্ড/নিয়ন) |
| প্রাইমারি রঙ (`#RRGGBB`) | ফন্ট (ডিফল্ট: Noto Sans Bengali + Inter) |
| dark / light | রেডিয়াস (ডিফল্ট ৮px) |

**ব্যস।** বাকি ২০+ টোকেন নিচের নিয়মে **derive** হবে।

---

## ২. টোকেন কনট্রাক্ট (১২টি কোর)

| টোকেন | কাজ | derive নিয়ম |
|---|---|---|
| `--brand-primary` | CTA, active, link | ইনপুট |
| `--brand-on-primary` | প্রাইমারির উপর টেক্সট | contrast ≥ 4.5 → `#FFFFFF`, নাহলে `#0B0B0B` |
| `--brand-primary-hover` | hover | primary ৮% গাঢ় |
| `--brand-primary-active` | pressed | primary ১৪% গাঢ় |
| `--brand-primary-soft` | ব্যাজ/chip bg | primary @ ১২% alpha |
| `--brand-secondary` | সেকেন্ডারি বাটন/হেডার অ্যাকসেন্ট | ইনপুট (ডিফল্ট: primary-এর কমplementারি) |
| `--brand-accent` | গোল্ড/হাইলাইট, VIP | ইনপুট (ডিফল্ট: `#F5C542`) |
| `--brand-bg` | পেজ ব্যাকগ্রাউন্ড | dark: `#0B0D0C`, light: `#F6F7F6` |
| `--brand-surface` | কার্ড/প্যানেল | bg ± ৬% lightness |
| `--brand-surface-2` | hover/সাব-কার্ড | surface ± ৪% |
| `--brand-text` | মূল টেক্সট | dark: `#F5F7F6`, light: `#121412` |
| `--brand-text-muted` | সেকেন্ডারি টেক্সট | text @ ৬৫% |
| `--brand-border` | বর্ডার/ডিভাইডার | text @ ১২% |
| `--brand-focus` | focus ring | accent (fallback primary), 2px offset |
| `--brand-radius` | কার্ড/বাটন | ইনপুট (৮px) |

> **কোথায় থাকে:** `--brand-primary` ও `--brand-accent` ছাড়া বাকিগুলো `03_TOKENS.css`-এর শেষে **alias** হিসেবে আছে (`--brand-bg: var(--bg-page)` ইত্যাদি) — নতুন ব্র্যান্ড শুধু `--bg-*`, `--text-*`, `--brand-primary*`, `--radius` সেট করলেই ১৪টি টোকেন নিজে থেকে মিলে যায়। কোনো কম্পোনেন্টে হেক্স লিখবেন না।

### ডেরিভেশন উদাহরণ

**Khelaghor** (সোর্স: `04_THEMES.json` — `khelaghor`)
```
primary   #E53935   on-primary #FFFFFF
hover     #D33330   active #C42C2A   soft #E539351F
secondary #1A0606   accent #FF5252
bg        #0B0B0B   surface #150C0C   surface-2 #1A1010
text      #F5F5F5   muted #B0A0A0     border #FFFFFF1F
```

**BetVisa** (সোর্স: `04_THEMES.json` — `betvisa`)
```
primary   #FFD400   on-primary #111111
hover     #E6BF00   active #CCAA00   soft #FFD4001F
secondary #000000   accent #FFD400
bg        #0A0A0A   surface #141414   surface-2 #181818
text      #F5F5F5   muted #A0A0A0     border #FFFFFF1A
```

**DarazPlay** (সোর্স: `04_THEMES.json` — `darazplay`, light theme)
```
primary   #147B44   on-primary #FFFFFF
hover     #12713E   active #0E6436   soft #147B441F
secondary #DFDBDA   accent #FFD400
bg        #DFDBDA   surface #FFFFFF   surface-2 #F3F1F0
text      #1A1A1A   muted #8A8A8A     border #0000001F
```

> বাকি ২টি ব্র্যান্ড (`tkbaazi`, `joywin88`) ইতিমধ্যে `04_THEMES.json`-এ আছে — নাম/লোগো/hex বদলালেই হবে।

---

## ৩. `brand.json` (এক ফাইল = এক ব্র্যান্ড)

```json
{
  "id": "khelaghor",
  "name": "Khelaghor",
  "tagline": "একসাথে জিতি",
  "logo": {
    "wordmark": "/assets/brands/khelaghor/logo.svg",
    "mark": "/assets/brands/khelaghor/mark.svg",
    "favicon": "/assets/brands/khelaghor/favicon.png"
  },
  "colors": {
    "primary": "#E53935",
    "secondary": "#1A0606",
    "accent": "#FF5252",
    "bg": "#0B0B0B",
    "text": "#F5F5F5"
  },
  "radius": 6,
  "font": { "latin": "Inter", "bengali": "Noto Sans Bengali" },
  "flags": { "dark": true, "gradientHeader": true }
}
```

স্কিমা নিয়ম:
- `id` lowercase, `[a-z0-9-]`, ফোল্ডার নামের সমান।
- `colors`-এ শুধু **৫টি**; বাকি টোকেন কোড derive করবে।
- কোনো `#hex` কম্পোনেন্ট ফাইলে থাকবে না — শুধু `var(--brand-*)`।

---

## ৪. Angular-এ প্রয়োগ (একবার লিখলেই সব ব্র্যান্ড)

```ts
// core/brand.service.ts
@Injectable({ providedIn: 'root' })
export class BrandService {
  async load(): Promise<void> {
    const brand = await fetch('/assets/brands/active.json').then(r => r.json());
    const root = document.documentElement;
    const c = brand.colors;

    root.style.setProperty('--brand-primary', c.primary);
    root.style.setProperty('--brand-on-primary', contrastOn(c.primary));
    root.style.setProperty('--brand-primary-hover', shade(c.primary, -8));
    root.style.setProperty('--brand-primary-active', shade(c.primary, -14));
    root.style.setProperty('--brand-primary-soft', alpha(c.primary, 0.12));
    root.style.setProperty('--brand-secondary', c.secondary);
    root.style.setProperty('--brand-accent', c.accent ?? '#F5C542');
    root.style.setProperty('--brand-bg', c.bg);
    root.style.setProperty('--brand-surface', shade(c.bg, 6));
    root.style.setProperty('--brand-surface-2', shade(c.bg, 10));
    root.style.setProperty('--brand-text', c.text);
    root.style.setProperty('--brand-text-muted', alpha(c.text, 0.65));
    root.style.setProperty('--brand-border', alpha(c.text, 0.12));
    root.style.setProperty('--brand-focus', c.accent ?? c.primary);
    root.style.setProperty('--brand-radius', brand.radius + 'px');

    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', c.primary);
    document.title = `${brand.name} | অনলাইন ক্যাসিনো ও স্পোর্টস`;
    document.getElementById('brand-mark')?.setAttribute('src', brand.logo.mark);
  }
}

// app.config.ts
provideAppInitializer(() => inject(BrandService).load())
```

**ব্র্যান্ড বদল:** শুধু `public/assets/brands/active.json` → নতুন ব্র্যান্ডের ফাইল। একই বিল্ড, একই কোড।
**মাল্টি-ডোমেইন:** subdomain → `GET /api/v1/settings`-এ `brandId` → ওই ব্র্যান্ডের `brand.json`। (একই backend, আলাদা CSS।)

---

## ৫. অ্যাসেট ফোল্ডার (প্রতি ব্র্যান্ড)

```
public/assets/brands/<id>/
├── logo.svg            # ২৪০×৪৮, transparent
├── logo-light.svg      # সাদা ব্যাকগ্রাউন্ডের জন্য
├── mark.svg            # ৪৮×৪৮ (রেল/ফ্যাভিকন)
├── favicon.png         # ১৯২×১৯২
├── loader.svg          # ৭০×৭০, প্রাইমারি রঙে
├── hero-placeholder.webp   # ১২০০×৩২০
├── game-placeholder.webp   # ৩২০×৪২০
└── og-image.jpg        # ১২০০×৬৩০
```

- অ্যাসেট না থাকলে: প্রাইমারি রঙে **SVG wordmark placeholder** (ব্র্যান্ড নাম টেক্সট) — AI Studio এটাই বানাবে।
- গেম থাম্বনেইল ব্র্যান্ড-নিরপেক্ষ (প্রোভাইডারের)।
- লোগোতে ছবি/মুখ/অন্য ব্র্যান্ডের নাম **নয়**।

---

## ৬. শর্ট প্রম্পট (এটাই আসল ডেলিভারেবল)

নতুন ব্র্যান্ড বানাতে AI Studio-তে শুধু এটুকু:

```text
Create a new brand using 23_BRAND_KIT.md. Do not change layout, spacing, copy or components.

Brand name: <নাম>
Logo: <attached / path>
Primary colour: #RRGGBB
Mode: dark

Output:
1) public/assets/brands/<id>/brand.json  (exact schema)
2) public/assets/brands/<id>/theme.css   (all --brand-* tokens, derived)
3) extend 04_THEMES.json with this brand
4) logo/loader/favicon SVG placeholders in the brand colours
5) update active.json
6) a 10-row QA table (contrast, focus, hover, header, tabs, game card, modal, footer, meta theme-color, loader)

Do not invent new sections. Do not change Bengali strings.
```

**উদাহরণ ১ — Khelaghor:**
```text
Create a new brand per 23_BRAND_KIT.md.
Brand name: Khelaghor
Primary colour: #E53935
Mode: dark
Logo: use the attached Khelaghor wordmark; generate SVG placeholders for mark/favicon/loader.
```

**উদাহরণ ২ — BetVisa:**
```text
Create a new brand per 23_BRAND_KIT.md.
Brand name: BetVisa
Primary colour: #FFD400
Mode: dark
Accent: #FF5252
Logo: use the attached BETVISA wordmark; generate SVG placeholders.
```

> একই প্রম্পটে ৪র্থ, ৫ম, ১০ম ব্র্যান্ড — শুধু নাম/লোগো/হেক্স বদলান। সময় ~৫–১০ মিনিট, কোড পরিবর্তন শূন্য।

---

## ৭. ব্র্যান্ড QA (১০ পয়েন্ট)

| # | চেক | পাস শর্ত |
|---|---|---|
| ১ | প্রাইমারি বাটনে টেক্সট contrast | ≥ 4.5:1 |
| ২ | বডি টেক্সট contrast | ≥ 4.5:1 |
| ৩ | focus ring দৃশ্যমান | ২px, অফসেট ≥ 2px |
| ৪ | hover/active আলাদা বোঝা যায় | ΔL ≥ ৬% |
| ৫ | হেডার গ্রেডিয়েন্ট/লোগো | লোগো কাটা যায় না |
| ৬ | আইকন রেল | আইকন প্রাইমারি/টেক্সটে readable |
| ৭ | গেম কার্ড টাইটেল | নাম ellipsis ঠিক, contrast ঠিক |
| ৮ | মডাল/ড্রয়ার overlay | bg @ ≥ ৬০% alpha |
| ৯ | `meta theme-color` + PWA icon | নতুন রঙ |
| ১০ | লোডার + og-image | নতুন ব্র্যান্ডের |

---

## ৮. যা **বদলাবে না**

- গ্রিড ৮ কলাম, কার্ড height, gap, header height, rail width।
- থিম `layout` কী (`headerHeight: 61`, `sidebarDefault: collapsed`, `navStyle: flat`) — শুধু `radius` বদলাতে পারে।
- বাংলা কপি (`06_COPY_DECK.bn.json`) — একটি অক্ষরও নয়।
- রুট/ফ্লো (login → funds → withdraw → KYC)।
- গেমের নাম/প্রোভাইডার/ক্রম।
- সংখ্যা/মুদ্রা ফরম্যাট (`৳ 1,017.38`)।

**কারণ:** এগুলো বদলালে এটা "নতুন ব্র্যান্ড" নয়, "নতুন ডিজাইন" হয়ে যাবে — pixel-clone ভেঙে যাবে।

---

## ৯. প্রমাণ

| দাবি | প্রমাণ |
|---|---|
| একই DOM, ৩ ব্র্যান্ড | DarazPlay `darazplay.life` / Khelaghor88 `khelabd88.com/bd/bn` / BetVisa `betvisa22.com/bd/en` — তিনটিই `ng-version="21.2.9"`, একই `--leftmenu-*` টোকেন (২০২৬-১২-১৩) |
| Angular + CSS variables | `darazplay.life` SSR: `ng-version="21.2.9"`, `--header-home-bg`, `--leftmenu-category-bg` |
| DarazPlay প্রাইমারি | `meta name="theme-color" content="#147B44"` |
| Khelaghor / BetVisa প্রাইমারি | `#394D4C` / `#181818` (একই `theme-color` মেটা) |
| টোকেন প্যাক | `04_THEMES.json` (৫টি ব্র্যান্ড), `03_TOKENS.css` |
