# 🚀 AI Studio — এখান থেকে শুরু করুন

> পুরো প্যাকেটে ১০৩টি ছবি + ১৭টি ডকুমেন্ট + ১২টি ডেটা JSON আছে, কিন্তু **AI Studio-তে সব দিতে হবে না**।
> শুধু **৩টি PDF + ৫টি টেক্সট ব্লক**। বাকিগুলো আপনার প্রজেক্টের অ্যাসেট।

## ৬০ সেকেন্ডে ক্রম

| ধাপ | কী করবেন |
|---|---|
| ১ | AI Studio → নতুন Chat/Build → **Gemini 2.5 Pro**, temperature ~0.3 |
| ২ | `Assets/pdf/desktop.pdf` আপলোড + `Gemini_Build_Packet/16_PASTE_BLOCKS/B1_SYSTEM.txt` পেস্ট |
| ৩ | `B2_DESIGN.txt` পেস্ট |
| ৪ | `B3_DATA.txt` পেস্ট |
| ৫ | `B4_COPY.txt` পেস্ট |
| ৬ | `B5_PHASES.txt` পেস্ট |
| ৭ | লিখুন: **“Phase 1 শুরু করো”** |
| ৮ | Phase 2-এ `mobile.pdf` + `ipad.pdf` আপলোড |
| ৯ | Phase 9 পর্যন্ত এক ফেজ করে এগোন |

প্রতিটির পরে মডেলের উত্তর: `BLOCK n OK`।

## তারপর

1. কোড ডাউনলোড করুন।
2. `Assets/extracted/*` → `public/assets/` (ফোল্ডার structure রেখে)।
3. `Assets/brand/*` → `public/assets/brand/`।
4. `Assets/fonts/noto-sans-bengali/*` → `public/assets/fonts/noto-sans-bengali/`।
5. `index.html`-এ:
   ```html
   <link rel="stylesheet" href="/assets/fonts/noto-sans-bengali/fonts.css" />
   ```

## বিস্তারিত

- **ধাপে ধাপে গাইড + correction prompt:** `Gemini_Build_Packet/15_AI_STUDIO_GUIDE.md`
- **৫ ব্লকের ব্যাখ্যা:** `Gemini_Build_Packet/16_PASTE_BLOCKS/README.md`
- **মাস্টার স্পেক:** `DarazPlay_Clone_Spec.md`
- **কী ১০০% হবে না:** `Gemini_Build_Packet/11_KNOWN_GAPS.md`
- **ব্যাকএন্ড (আলাদা চ্যাট):** `18_BACKEND_INTEGRATION_CONTRACT.md`, `19_BACKEND_COMPARISON_TEMPLATE.md`, `20_BACKEND_GEMINI_PROMPT.md`

## মনে রাখুন

- AI Studio-র জেমিনাই লাইভ সাইট ব্রাউজ করে না; **PDF + JSON-ই আপনার “চোখ”**।
- গেম লঞ্চ URL **ইচ্ছাকৃতভাবে বাদ** — Phase 5-এ `getLaunchUrl()` placeholder; সাইট রেডি হলে পরে ভরবেন।
- ছবি/ফন্ট AI Studio বানাতে পারে না — সেগুলো প্রজেক্টে কপি করতেই হবে।
