# 09 — Acceptance & Pixel-Diff Protocol

> লক্ষ্য: প্রতিটি স্ক্রিনে **গড় পিক্সেল ডিফারেন্স < 2%** (dynamic/নিচের masked এলাকা বাদে)।
> মাপার ক্রম: geometry → copy → color → states → pixel diff।

---

## 1. পাস/ফেল থ্রেশহোল্ড

| মেট্রিক | সহনশীলতা |
|---|---|
| Layout ব্লকের x/y/w/h | ±2 px |
| রঙ (solid area) | ΔE ≤ 2 (hex practically equal) |
| টেক্সট কনটেন্ট | ০ mismatch |
| Grid columns | exact |
| গড় পিক্সেল ভুল (MAE) | < 2% |
| বড় এলাকার ভুল (>32px block) | ০ |

## 2. যেসব এলাকা diff-এ বাদ দেওয়া যাবে (mask)

- হিরো/জ্যাকপট ব্যানার আর্ট (রোটেট হয় বা লাইভ কাউন্টার বসে) → কিন্তু **frame, size** মিলতে হবে।
- লাইভ কাউন্টার (jackpot, countdown), লাইভ চ্যাট unread, তারিখ/সময়।
- লোডিংয়ের মাঝের ফ্রেম (animation চলমান) → শুধু **প্রথম ফ্রেম** মেলান।
- অ্যাড/ট্র্যাকিং পিক্সেল, ফিক্সড চ্যাট/PWA উইজেট (প্রথম ভিউপোর্টে)।

**গেম থাম্বনেইল mask করা হয় না** — ক্লোনে `Assets/extracted/`-এর আসল ক্রপ বসছে, তাই সেগুলো মিলতেই হবে।

Mask ফাইল: `10_VERIFY/masks.json` (শতাংশে; `compare.js` নিজেই প্রয়োগ করে, আলাদা কিছু করতে হয় না)। `report.csv`-তে `masked_percent` কলামে কতটা বাদ গেল দেখা যায়।

## 3. চালানোর ধাপ

```bash
# ১. ক্লোন প্রজেক্টে
npm i -D playwright jimp
npx playwright install chromium

# ২. ক্লোন রান করুন (Angular dev = http://localhost:4200, SSR = http://localhost:4000)
npm start
# অথবা SSR যাচাই: npm run build && npm run serve:ssr

# ৩. স্ক্রিনশট নিন (৩টি ভিউপোর্ট, ১৫টি রুট)
BASE_URL=http://localhost:4200 node 10_VERIFY/verify.js

# ৪. আসল ছবির সাথে তুলনা (masks স্বয়ংক্রিয়ভাবে প্রয়োগ হয়)
node 10_VERIFY/compare.js

# ৫. শুধু একটি স্ক্রিন/ভিউপোর্ট দেখতে
ONLY=provider-pg node 10_VERIFY/compare.js   # or ONLY=desktop, ONLY=home
```

আউটপুট:
- `verify-out/<screen>__<viewport>.png` — ক্লোনের স্ক্রিনশট
- `verify-out/diff/<screen>__<viewport>.diff.png` — লাল = ভুল
- `verify-out/report.csv` — প্রতি স্ক্রিনে MAE %

## 4. ম্যানুয়াল overlay

`10_VERIFY/compare.html` ব্রাউজারে খুলুন → আসল ছবি + ক্লোনের ছবি ড্রপ করুন → slider দিয়ে opacity/50% blend → চোখে মিলিয়ে নিন। এটা দ্রুততম উপায়।

## 5. স্টেট চেকলিস্ট (প্রতি কম্পোনেন্ট)

- [ ] default
- [ ] hover
- [ ] focus-visible (কীবোর্ড)
- [ ] active/pressed
- [ ] selected (chip/tab/card)
- [ ] disabled (opacity .45 + cursor not-allowed)
- [ ] loading (skeleton/spinner)
- [ ] error (border `--input-error` + helper text)
- [ ] empty (illustration + message)

## 6. Accessibility

- [ ] প্রতি ইন্টারঅ্যাকটিভে accessible name
- [ ] modal: `role="dialog"`, `aria-modal="true"`, focus trap, Esc close
- [ ] contrast ≥ 4.5:1 (টেক্সট), ≥ 3:1 (বড় টেক্সট/আইকন)
- [ ] keyboard-only পুরো ফ্লো করা যায়
- [ ] `prefers-reduced-motion` মানা হয়

## 7. রেসপন্সিভ ম্যাট্রিক্স (পাস মানে)

| Width | Shell | Header | Sidebar | Home cols | Provider cols |
|---|---|---|---|---|---|
| 1920 | desktop | 61 | 63/250 | 8 | 6 |
| 1440 | desktop | 61 | 63/250 | 8 | 6 |
| 1280 | desktop | 61 | 63/250 | 8 | 6 |
| 1024 | desktop | 61 | 63/250 | 6 | 5 |
| 820 | mobile | 84 | — | 4 | 4 |
| 768 | mobile | 72 | — | 4 | 4 |
| 430 | mobile | 56 | — | 4 | 2 |
| 390 | mobile | 56 | — | 4 | 2 |
| 360 | mobile | 56 | — | 4 | 2 |

## 8. ফ্লো ক্যাপচার (flows.js)

`10_VERIFY/flows.js` চালান (কোনো আসল টাকা সাবমিট করে না):

```bash
BASE_URL=http://localhost:4200 TEST_USER=... TEST_PASS=... \
  node Gemini_Build_Packet/10_VERIFY/flows.js
```

- [ ] home → login popup → funds → withdraw → KYC gate ক্যাপচার হয়েছে
- [ ] `verify-out/flows/report.json`-এ `errors.length === 0`
- [ ] প্রতি ভিউপোর্টে console error নেই
- [ ] withdraw-এর শেষ submit **করা হয়নি** (স্টেট পর্যন্ত)

## 9. ফাইনাল সাইন-অফ

1. `report.csv`-এ সব MAE < 2%।
2. copy diff = 0।
3. ৩টি ভিউপোর্টে manual overlay-এ চোখে মিল।
4. ৫টি থিম সুইচ করে layout অপরিবর্তিত।
5. Lighthouse: Perf ≥ 85 (mobile), A11y ≥ 95, SEO ≥ 95।
6. `flows.js`-এ কোনো console error নেই।
