# 10_VERIFY — যাচাই ও পুনরুৎপাদন স্ক্রিপ্ট

> এখানকার সব স্ক্রিপ্ট **রিড-অনলি** (শুধু পড়ে/লেখে নিজের আউটপুট ফোল্ডারে), কোনোটাই আসল সাইটে টাকা/ডেটা বদলায় না।

## ১. কোনটা কী করে

| ফাইল | কাজ | ইনপুট | আউটপুট |
|---|---|---|---|
| `crop_assets.js` | স্ক্রিনশট থেকে ১০৩টি আসল অ্যাসেট ক্রপ | `Screenshot */` | `Assets/extracted/**` |
| `build_manifest.js` | অ্যাসেটের তালিকা + সোর্স rect | `Assets/extracted/**` | `07_DATA/asset_manifest.json` |
| `build_paste_blocks.js` | `A0` + `B1`–`B7` রিজেনারেট | `00`–`24` ফাইল + `07_DATA` | `16_PASTE_BLOCKS/A0*.txt`, `B*.txt` |
| `verify.js` | ক্লোনের ৩টি ভিউপোর্টে ১৫ রুটের স্ক্রিনশট | `BASE_URL` | `verify-out/<slug>__<vp>.png` |
| `compare.js` | আসল ছবির সাথে MAE + diff | `verify-out/*.png` + masks | `verify-out/report.csv`, `diff/*.png` |
| `masks.json` | ডাইনামিক এলাকার শতাংশ mask | — | `compare.js` পড়ে |
| `flows.js` | লগইন → ফান্ডস → উইথড্র → KYC গেট ক্যাপচার (submit নয়) | `BASE_URL`, `TEST_USER/PASS` | `verify-out/flows/**` |
| `inspect_laravel.js` | Laravel স্ক্রিপ্টের ইনভেন্টরি (routes/tables/models/domains) | স্ক্রিপ্ট ফোল্ডার | `backend_analysis/<name>.json|.md` |
| `pack_repo.js` | রিপোকে **এক ফাইলের Evidence Pack** (Gemini import-মুক্ত বিশ্লেষণ) | রিপো রুট + slug | `backend_analysis/pack-<slug>.md|.json` |
| `compare.html` | ম্যানুয়াল overlay (ব্রাউজারে) | দুটি ছবি ড্রপ | চোখে মিলানো |

> `compare.html` আলাদা ফাইল; ব্রাউজারে খুলে আসল ও ক্লোনের ছবি পাশাপাশি/ওভারলেপ দেখুন।

## ২. একবারের সেটআপ (ক্লোন প্রজেক্টে)

```bash
npm i -D playwright jimp
npx playwright install chromium
```

## ৩. দৈনিক ক্রম

```bash
# ১) ক্লোন চালু
npm run dev

# ২) স্ক্রিনশট
BASE_URL=http://localhost:4200 node 10_VERIFY/verify.js

# ৩) তুলনা (mask স্বয়ংক্রিয়)
node 10_VERIFY/compare.js

# ৪) একটি স্ক্রিন দ্রুত দেখতে
ONLY=home node 10_VERIFY/compare.js
ONLY=desktop node 10_VERIFY/compare.js
```

## ৪. ফলাফল পড়া

`verify-out/report.csv`:

```csv
screen,viewport,mae_percent,masked_percent,compared_w,compared_h,status
home,desktop,1.42,13.4,1915,1664,PASS
```

- `mae_percent` < 2 = PASS।
- `masked_percent` বেশি (যেমন ১৩%) মানে শুধু হিরো/উইজেট বাদ গেছে — বাকি ৮৭% মিলেছে।
- `MISSING` = ক্লোন স্ক্রিনশট নেই (আগে `verify.js` চালান)।
- তুলনা ভিউপোর্ট অনুযায়ী হয়: desktop 1920×1080, mobile 390×844@2x, iPad 820×1180@2x।

## ৫. Mask কখন বদলাবেন

`masks.json`-এ প্রতিটি এন্ট্রি শতাংশে। নতুন ডাইনামিক ব্লক (যেমন লাইভ জ্যাকপট) যোগ হলে সেই rect যোগ করুন; **পুরো সেকশন mask করবেন না** — তাহলে আসল ভুল লুকিয়ে যাবে।

`globalMasks` (`relativeTo: viewport`) ফিক্সড চ্যাট/PWA উইজেটের জন্য; `mask.y` ভিউপোর্টের উচ্চতার শতাংশ, পেজের নয়।

## ৬. ফ্লো ক্যাপচার

```bash
BASE_URL=http://localhost:4200 TEST_USER=... TEST_PASS=... node 10_VERIFY/flows.js
```

`flows.js` শেষ submit চাপে না — শুধু state পর্যন্ত যায়। `verify-out/flows/report.json`-এ `errors` খালি থাকলে ঠিক।

## ৭. ব্যাকএন্ড ইনভেন্টরি

```bash
node 10_VERIFY/inspect_laravel.js "C:\path\to\laravel"
```

`backend_analysis/<folder>.md` তৈরি হবে; সেটি `19_BACKEND_COMPARISON_TEMPLATE.md`-এ বসিয়ে তুলনা করুন।

## ৮. GitHub import ছাড়া Gemini বিশ্লেষণ

```bash
node 10_VERIFY/pack_repo.js "D:\path\to\repo" "viperpro-local" --max-kb=120
```

আউটপুট `backend_analysis/pack-viperpro-local.md` — এটাই AI Studio-তে আপলোড করুন। পদ্ধতি, ধাপ ও প্রম্পট: `22_REPO_ANALYSIS_WITHOUT_IMPORT.md`।
