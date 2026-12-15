# 14 — Fonts (Noto Sans Bengali, self-hosted)

> বাংলা টেক্সটের প্রস্থ, লাইন-হাইট, বেসলাইন — সব ফন্টের উপর নির্ভর করে। বান্ডল করা ফন্ট না থাকলে Windows-এ "Helvetica Neue" পাওয়া যায় না, তাই গ্লিফ বদলে গিয়ে pixel-diff বেড়ে যায়।

## ১. ফাইল

```
Assets/fonts/noto-sans-bengali/
├── fonts.css                 # @font-face (3টি subset, variable weights)
├── noto-sans-bengali-1.woff2 # bengali       (107 KB)
├── noto-sans-bengali-2.woff2 # latin-ext     ( 13 KB)
├── noto-sans-bengali-3.woff2 # latin         ( 25 KB)
├── OFL.txt                   # SIL Open Font License 1.1
└── _google.css               # মূল Google CSS (রেফারেন্স, প্রোডাকশনে দরকার নেই)
```

লাইসেন্স: **OFL 1.1** — বাণিজ্যিক সাইটে বান্ডল করা অনুমোদিত; `OFL.txt` রাখতে হবে।

## ২. লোড করার নিয়ম

`<head>`-এ, `03_TOKENS.css`-এর **আগে**:

```html
<link rel="stylesheet" href="/assets/fonts/noto-sans-bengali/fonts.css" />
<!-- সবচেয়ে বেশি ব্যবহৃত subset আগে প্রিলোড করুন -->
<link rel="preload" as="font" type="font/woff2" crossorigin
      href="/assets/fonts/noto-sans-bengali/noto-sans-bengali-1.woff2" />
```

`03_TOKENS.css`-এ ইতিমধ্যে:

```css
--font-sans: "Noto Sans Bengali", "Helvetica Neue", "Hind Siliguri", Arial, sans-serif;
--font-bn:   "Noto Sans Bengali", "Hind Siliguri", "SolaimanLipi", sans-serif;
--font-ui:   "Helvetica Neue", "Noto Sans Bengali", Arial, sans-serif;
--line-bn:   1.6;
```

- বাংলা বডি/হেডিং → `var(--font-bn)`
- ইংরেজি/সংখ্যা-প্রধান UI (লোগো, জ্যাকপট কাউন্টার) → `var(--font-ui)`

## ৩. টাইপ স্কেল (কম্পোনেন্ট অনুযায়ী)

| জায়গা | Size | Weight | Line-height |
|---|---|---|---|
| হেডার মেনু | 14 | 500 | 1.4 |
| ক্যাটাগরি চিপ | 12 | 500 | 1.2 |
| সেকশন টাইটেল | 18 | 700 | 1.3 |
| গেম কার্ড টাইটেল | 13 | 500 | 1.25 |
| প্রোভাইডার ট্যাব | 13 | 500 | 1.2 |
| বাটন (সাবমিট/লগইন) | 14–16 | 600 | 1.2 |
| ফুটার টাইটেল | 16 | 600 | 1.4 |
| ফুটার লিংক | 14 | 400 | 1.5 |
| SEO প্যারাগ্রাফ | 14 | 400 | 1.6 |
| মডাল টাইটেল | 16 | 600 | 1.4 |
| ব্যালেন্স | 28 | 700 | 1.1 |
| কপিরাইট | 13 | 400 | 1.5 |

> সংখ্যা/কারেন্সি (৳, ২৫,০০০) বাংলা অঙ্কে দেখাতে হবে — `Intl.NumberFormat('bn-BD')`, ফন্টে বাংলা অঙ্ক আছে।

## ৪. মেট্রিক মেলানোর চেকলিস্ট

- [ ] `font-display: swap` — FOUT হবে, FOIT নয় (স্ক্রিনশটে টেক্সট সবসময় দেখা যাবে)।
- [ ] `letter-spacing: 0` (বাংলায় `letter-spacing` দিলে যুক্তাক্ষর ভাঙে)।
- [ ] `font-synthesis: none` — নকল বোল্ড বন্ধ; 600/700 আসল ভ্যারিয়েবল অক্ষর।
- [ ] হেডিং-এ `line-height` ১.৩–১.৪; বডিতে ১.৬।
- [ ] টেক্সট ব্লক মাপার সময় `getBoundingClientRect()` দিয়ে যাচাই — ফন্ট বদলালে প্রস্থ ±২px-এর মধ্যে থাকা দরকার।

## ৫. ৫ ব্র্যান্ডে

লেআউট/সাইজ একই থাকবে; শুধু ফ্যামিলি বদলাতে পারেন:

| ব্র্যান্ড | Bangla font | UI font |
|---|---|---|
| DarazPlay | Noto Sans Bengali | Helvetica Neue / Inter |
| TKBaazi | Noto Sans Bengali | Inter |
| JoyWin88 | Hind Siliguri | Poppins |
| BetVisa | Noto Sans Bengali | Roboto |
| Khelaghor | Noto Sans Bengali | Inter |

ফন্ট বদলালে **স্ক্রিনশটের সাথে মিলিয়ে** `--fs-*` ও `line-height` ±১px ঠিক করুন — লেআউট ব্লক বদলাবে না, শুধু টেক্সট মেট্রিক্স।

## ৬. যাচাই

```bash
# ব্রাউজারে ফন্ট লোড হয়েছে কি না
document.fonts.check('16px "Noto Sans Bengali"')   // true হওয়া চাই
```

ডেভটুলস → Network → `noto-sans-bengali-1.woff2` **200** এবং `font-display: swap`।
