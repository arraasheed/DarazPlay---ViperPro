# 08 — Screen Map (ছবি ↔ সেকশন ↔ রুট ↔ যাচাই)

> প্রতিটি ফেজে Gemini-কে বলুন: **"Reference = <এই টেবিলের ফাইল নাম>"**।
> `D` = Desktop, `M` = Mobile (390×844), `T` = iPad (820×1180, mobile shell)।

| # | Screen | Desktop file | Mobile file | iPad file | Route | Shell |
|---|---|---|---|---|---|---|
| A | Home | `01 - Home.jpeg` (+17,18) | `01 - Home.jpeg` | `01/02 - Home (Top/Full)` | `/` | D / M |
| A2 | Menu Drawer | — | `00 - Menu Drawer.jpeg` | `03 - Menu Drawer.jpeg` | overlay | M |
| B | Hot Games | `02 - Hot Games.jpeg` | `02 - Hot Games.jpeg` | — | `/hot-games` | D/M |
| C | Slots | `03 - Slots.jpeg` | `03 - Slots.jpeg` | `04/05 - Slots Page` | `/slot` | D/M |
| D | Crash | `04 - Crash.jpeg` | `04 - Crash.jpeg` | — | `/crash` | D/M |
| E | Casino | `05 - Casino.jpeg` | `05 - Casino.jpeg` | — | `/casino` | D/M |
| F | Sport | `06 - Sport.jpeg` | `06 - Sport.jpeg` | — | `/sport` | D/M |
| G | Arcade | `07 - Arcade.jpeg` | `07 - Arcade.jpeg` | — | `/arcade` | D/M |
| H | Table | `08 - Table.jpeg` | `08 - Table.jpeg` | — | `/table` | D/M |
| I | Lottery | `09 - Lottery.jpeg` | `09 - Lottery.jpeg` | — | `/lottery` | D/M |
| J | Fishing | `10 - Fishing.jpeg` | `10 - Fishing.jpeg` | — | `/fishing` | D/M |
| K | Promotion | `11 - Promotion.jpeg` | `11 - Promotion.jpeg` | — | `/promotion` | D/M |
| L | Winner Board | `12 - Winner Board (Popup).jpeg` | `12 - Winner Board (Popup).jpeg` | — | modal | D/M |
| M | VIP (guide) | `13 - VIP Program (Guide).jpeg` | `14 - VIP Program (Guide).jpeg` | — | `/vip` | D/M |
| N | Referral (guide) | `14 - Referral (Guide).jpeg` | `13 - Referral (Guide).jpeg` | — | `/referral` | D/M |
| O | Chat Widget | `15 - Chat Widget (Popup).jpeg` | `16 - Chat Widget (Popup).jpeg` | — | floating | D/M |
| P | 404 | `16 - 404 Page.jpeg` | `15 - 404 Page.jpeg` | — | `/not-found` | D/M |
| Q | Login | `19 - Login (Popup).jpeg` | `17 - Login.jpeg` | `10 - Login.jpeg` | modal | D/M |
| R | Signup | `20/21 - Signup...` | `18/19 - Signup...` | `11/12 - Signup` | modal | D/M |
| S | Deposit | `22 - Method & Channel`, `23 - Amount Selected` | `20/21 - Deposit...` | — | modal | D/M |
| S2 | AutoPay | `24/25/26 - Payment Page...` | `22/23 - Payment Page...` | — | `/pay/:id` | D/M |
| T | Withdraw (blocked) | `27 - Verification Required` | `24 - Verification Required` | — | modal | D/M |
| T2 | Withdraw (verified) | `41 - Methods & Amount`, `42 - Phone & Submit`, `43 - Amount Selected`, `44 - Phone Selected`, `45 - Insufficient Dialog`, `46 - Full Modal` | `33/34 - Withdraw - Verified` | `14/15 - Withdraw - Verified` | modal | D/M |
| U | KYC | `28 - KYC Verification` | `25 - KYC Verification` | — | modal | D/M |
| V | Provider (PG) | `29 - Slots - PG Provider.jpeg` | `26 - Slots - PG Provider.jpeg` | `06/07 - PG Provider` | `/slot?vendor=awcv2_pg` | D/M |
| W | Game Launch | `30 - Splash`, `31 - Gameplay` | `27 - Splash`, `28 - Gameplay` | `08 - Splash`, `09 - Gameplay` | real URL (demo $1000 / read-only) | D/M |
| X | Loading | `32/33/34` + `35–40` | `29–32` | — | boot | all |
| Y | Logged-in home | — | — | `13 - Home (Logged In)` | `/` | M |

---

## প্রতি স্ক্রিনের গ্রহণযোগ্যতা (সংক্ষেপ)

### A. Home
- [ ] সেকশন ক্রম: hero → marquee → category bar → হট গেম (32) → প্রিয় (৩টি match) → জনপ্রিয় (৬) → footer।
- [ ] Desktop: hero 1200×342 at x=389,y=61; cat bar 76; grid 8; card 193×156।
- [ ] Mobile: header 56, chips scroll, grid 4, bottom bar; hero full-bleed।
- [ ] iPad: **mobile shell**, header 84, grid 4, gap 16, bottom bar 76 → **কোনো সাইডবার নেই**।
- [ ] Footer: ৪ ব্লক + SEO প্যারাগ্রাফ + copyright।

### C/V. Slots & Provider
- [ ] Jackpot banner (1200×250) MINI/GRAND/MAJOR কাউন্টার।
- [ ] Tabs: `সব` + providers.json order, scroll-x, active pill।
- [ ] Sort `সুপারিশ করা` ডান পাশে।
- [ ] Provider grid: 6-col D, 4-col T, 2-col M। `?vendor=awcv2_pg` ফিল্টার করে।
- [ ] Provider card-এ watermark + heart।

### S. Deposit
- [ ] Legend: promotion → method (৫) → channel (৬) → amount (৮ প্রিসেট) → submit.
- [ ] Submit → `/pay/:orderId`; countdown 20:00; agent number; `ক্যাশ আউট ফ্রম`; TrxID।
- [ ] Notes block হুবহু (funds.json)।

### T2. Withdraw (verified)
- [ ] শিরোনাম `ফান্ডস`; ট্যাব `ডিপোজিট` (গাঢ় সবুজ) / `উইথড্র` (হলুদ `#F2C200`)।
- [ ] `মেইন ওয়ালেট` + ব্যালেন্স; methods ৩+২; রেঞ্জ ৩০০–২৫,০০০; ৪×২ প্রিসেট।
- [ ] `ফোন নম্বর নির্বাচন করুন` + সবুজ টাইল `+880 1994339725` + helper + বেগুনি add।
- [ ] `সাবমিট` full width; balance কম হলে `নোটিফিকেশন` dialog verbatim।
- [ ] Desktop 375×700; mobile/iPad full sheet + bottom nav দৃশ্যমান।

### X. Loading
- [ ] `#DFDBDA` full mask, centered 70×73, 0.96s loop, green pill bar।
- [ ] Fade-out 300ms; reduced-motion স্ট্যাটিক।

### Cross-screen
- [ ] প্রতিটি বাংলা স্ট্রিং copy deck-এর সাথে হুবহু (diff = ০)।
- [ ] কোনো literal hex কম্পোনেন্টে নেই।
- [ ] ৫ থিমে লেআউট অপরিবর্তিত, শুধু রঙ/radius।
