# 22 — GitHub import ছাড়া Gemini দিয়ে রিপো বিশ্লেষণ (Evidence Pack)

> **সমস্যা:** AI Studio শুধু **আপলোড করা ফাইল / পেস্ট করা টেক্সট** পড়তে পারে। GitHub import করলে রিপো আপনার প্রজেক্ট ওয়ার্কস্পেসে চলে আসে — ফাইল-লিমিট, সিক্রেট, কনটেক্সট ব্লোট এবং অনিচ্ছাকৃত পরিবর্তনের ঝুঁকি।
> **সমাধান:** রিপোকে **একটি "Evidence Pack"** ফাইলে নামিয়ে আনুন (read-only), তারপর সেটাই Gemini-কে দিন। রিপো কোথাও import হয় না।

---

## ১. চারটি উপায় — তুলনা

| উপায় | import লাগে? | নিরাপদ? | কখন ভালো |
|---|---|---|---|
| **A. Evidence Pack** (এই ডক + `pack_repo.js`) | ❌ | ✅ সবচেয়ে | বড় রিপো, বারবার প্রশ্ন, টিম-শেয়ার |
| B. Throwaway AI Studio project | ✅ (আলাদা প্রজেক্টে) | ⚠️ মাঝারি | একবারের গভীর কোড-রিভিউ |
| C. Gemini CLI / Code Assist (লোকাল) | ❌ | ✅ | পুরো রিপোতে ইটারেটিভ কোডিং |
| D. Raw GitHub URL পাঠানো | ❌ | ⚠️ অনির্ভরযোগ্য | শুধু publics ফাইল, ছোট প্রশ্ন |

### কেন B ঝুঁকিপূর্ণ
- import করলে রিপো **নতুন প্রজেক্ট হিসেবে** কপি হয়; build project-এ করলে ফাইল ওভাররাইট হতে পারে।
- `.env`, key, DB dump, ১,৩৯২টি গেম ফোল্ডার — সব কনটেক্সটে ঢুকে মডেল বিভ্রান্ত হয়।
- পরে ডিলিট করলেও ফাইল-লিমিট/কোটা খরচ হয়।

### কেন D কাজ করে না
- মডেল arbitrary `raw.githubusercontent.com` ফাইল **নিশ্চিতভাবে** পড়বে না; বড় রিপোতে URL-এর তালিকা দিলে অর্ধেক মিস হয়। Private repo-তে টোকেন দিলে সেটা লিকের ঝুঁকি।

---

## ২. Evidence Pack কী (স্ক্রিপ্ট)

`Gemini_Build_Packet/10_VERIFY/pack_repo.js` — read-only, npm/composer চালায় না।

```bash
node "C:\Users\arraa\Desktop\Daraz_Play_Discribe\Gemini_Build_Packet\10_VERIFY\pack_repo.js" ^
     "D:\path\to\repo" "viperpro-local" --max-kb=120 --focus=all
```

আউটপুট:
```
backend_analysis/pack-<slug>.md     ← Gemini-কে এটাই দিন
backend_analysis/pack-<slug>.json   ← manifest (hash, sections)
```

ভেতরে থাকে (priority ক্রমে):
1. Manifest — PHP/Laravel ভার্সন, key packages, node deps
2. Top-level inventory
3. **Routes** (route lines + controller@method)
4. **Migrations** — টেবিল + কলাম
5. **Models** — table, fillable, relations
6. **Controllers** — public method signature
7. Services/Traits/Jobs/Events ফাইল-তালিকা
8. **SQL dump** — টেবিল নাম (৪ MB cap)
9. Config surface — `.env.example`-এর **শুধু key**, config ফাইল
10. Frontend surface — Vue/TS পেজ
11. README (first 120 lines)

**বাদ যায়:** `vendor/`, `node_modules/`, `.git/`, `storage/`, images/fonts, `.env` (আসল), minified assets।
**বাজেট:** `--max-kb` (ডিফল্ট ১৪০)। ১২০ KB ≈ ৩০k টোকেন — Gemini-র জন্য আরামদায়ক।

### ৬টি রিপোর জন্য রেডি কমান্ড

```bash
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ALL_OLD_FILE__HEER\TODAY LARAGON BACKUP\laragon\www\viperpro" "viperpro-local" --max-kb=120
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\Viper_Pro_Download_12-12-26\ViperPro_Casino\codigo fonte" "viperpro-source" --max-kb=100
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\goldsvet-script-11.5-main" "goldsvet" --max-kb=100 --focus=backend
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\hoe\html" "hoe" --max-kb=90
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\Архив\golden-x-main" "goldenx" --max-kb=90
node Gemini_Build_Packet/10_VERIFY/pack_repo.js "D:\ONLINE CASINO PLATFROM___SOURCE CODE\REAL_LATEST_PREMIUM_SCRIPT___FROM---M\ALMAZ" "almaz" --max-kb=60 --focus=frontend
```

> GitHub-এ থাকা রিপোর জন্য: ZIP নামান → temp ফোল্ডারে extract → স্ক্রিপ্ট চালান → pack মুছুন। রিপো কোথাও import করতে হবে না।

---

## ৩. AI Studio-তে দেওয়ার নিয়ম

1. নতুন চ্যাট (backend chat) খুলুন।
2. `18` + `21` + pack ফাইলটি দিন (বা `B6` + pack)।
3. প্রথম মেসেজ:

```text
You are given an EVIDENCE PACK, not the repository.
Treat the pack as the only source of truth.
Do not assume anything outside it. Write ABSENT / UNKNOWN where evidence is missing.

Step 0: read the pack, then reply with:
- the pack sha256 (from "Pack manifest")
- the number of routes, migrations, models, and SQL tables you counted
- 5 things the pack does NOT contain
Stop. Do not analyse yet.
```

4. মডেল hash ফেরত দিলে বোঝা যায় সে সত্যিই ফাইলটা পড়েছে। hash না মিললে ভুল ফাইল আপলোড হয়েছে।

5. তারপর এক এক করে প্রশ্ন:

```text
TASK 1 — Inventory only (no scoring):
For AUTH / WALLET / DEPOSIT / WITHDRAW / KYC / GAME LAUNCH / ADMIN / CMS:
- what exists (cite section + exact file path from the pack)
- what is ABSENT
- what is UNKNOWN and what extra file would resolve it
Output a table. Do not invent features.
```

```text
TASK 2 — Verify against contract:
Compare the pack with 18_BACKEND_INTEGRATION_CONTRACT.md.
For each of the 29 endpoints: REUSE / ADAPT / NEW + evidence path.
Flag any conflict between the pack and 21_BACKEND_ANALYSIS.md.
```

```text
TASK 3 — Targeted dig:
Show every route that touches wallet balance, and every place balance is
incremented/decremented. List file + function. Mark any missing idempotency.
```

---

## ৪. প্যাক ভাগ করা (বড় রিপো)

150 KB-এর বেশি হলে `--focus=backend` দিন, অথবা দুইবার চালান:

```bash
node pack_repo.js "<repo>" "goldsvet-routes" --max-kb=60 --focus=backend
node pack_repo.js "<repo>" "hoe-sports" --max-kb=60 --focus=backend
```

বিকল্প: প্রথমে pack, তারপর যে ৫–১০টি ফাইল নিয়ে সন্দেহ, সেগুলো আলাদা আপলোড (path সহ)। ফাইল-লিমিট গুনে রাখুন।

---

## ৫. Gemini CLI (import ছাড়াই পুরো রিপো)

AI Studio-র বাইরে, রিপো লোকাল থাকলে:

```bash
cd "D:\path\to\repo"
gemini
> /init
> Summarise the auth, wallet, deposit, withdraw and game-launch modules. Cite files.
```

এটি ফাইল **জায়গায় পড়ে**, কিছু import/আপলোড করে না। আউটপুট markdown কপি করে AI Studio-তে দিতে পারেন। (Gemini CLI আলাদা ইনস্টল; `npm i -g @google/gemini-cli` — আপনার প্রজেক্ট ফোল্ডারে নয়, global।)

---

## ৬. যা প্যাক **পারবে না**

| সীমা | কারণ | বিকল্প |
|---|---|---|
| রানটাইম আচরণ | কোড স্ট্যাটিক | `php artisan route:list` আউটপুট আলাদা দিন |
| আসল DB ডেটা | PII/সিক্রেট | শুধু schema/টেবিল নাম |
| ছবি/স্ক্রিনশট | বাদ দেওয়া হয় | admin-এর ৫–১০ স্ক্রিনশট আলাদা |
| Private git history | pack-এ নেই | দরকার হলে commit list কপি |
| Frontend ভিজ্যুয়াল | শুধু ফাইল-তালিকা | PDF/স্ক্রিনশট |

---

## ৭. নিরাপত্তা

- `.env` **কখনো** প্যাক হয় না — শুধু `.env.example`-এর key নাম।
- `APP_KEY`, DB পাসওয়ার্ড, payment secret, SMTP পাসওয়ার্ড — pack-এ যাবে না।
- pack শেয়ার করার আগে `grep -i "password\|secret\|api_key"` করে দেখুন কিছু ঢুকেছে কি না।
- পাবলিক চ্যাটে আসল গ্রাহকের ডেটা/স্ক্রিনশট দেবেন না।

---

## ৮. প্রমাণ

| দাবি | ফাইল |
|---|---|
| স্ক্রিপ্ট read-only | `10_VERIFY/pack_repo.js` |
| viperpro pack | `backend_analysis/pack-viperpro-local.md` |
| goldsvet pack | `backend_analysis/pack-goldsvet.md` |
| লাইভ স্ট্যাক | `backend_analysis/UI_MATCH.md` §১ |
