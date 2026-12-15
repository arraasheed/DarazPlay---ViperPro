# 13 — Game Launch URLs (ডেমো ও রিয়েল)

> ⛔ **STATUS: DEFERRED (পরে)** — ব্যবহারকারীর সিদ্ধান্ত: সাইট রেডি হওয়ার আগে কোনো গেম URL ওয়্যার করা হবে না।
> Phase 5 এখন `getLaunchUrl()` placeholder + demo splash ব্যবহার করে। এই ফাইলটি শুধু ভবিষ্যতের রেফারেন্স;
> কোনো ডোমেইন কোডে হার্ডকোড করবেন না। সাইট রেডি হলে এখানকার প্যাটার্ন অনুযায়ী launch API যোগ করুন।
>
> **মূল কথা:** গেম কার্ডে ক্লিক করলে আর নিজের বানানো স্ক্রিন নয় — **সরাসরি aggregator URL** খুলবে। দুটো মোড:
> 1. **Read-only** — আসল গেম ওপেন হয়, খেলা যায় না।
> 2. **Demo** — একই গেম, কিন্তু **~US$1,000 ডেমো ব্যালেন্স** দিয়ে খেলা যায়।
>
> দুটোই লাইভ টেস্ট করা হয়েছে (স্ক্রিনশট: `Assets/demo-splash-wild-bounty.png`, `Assets/demo-gameplay-usd-1000.png`)।

---

## ১. যাচাই করা ফলাফল

| মোড | URL | ফল |
|---|---|---|
| Read-only | `m.p6iytzsxo.com/135/index.html?...` | PG Soft splash → `Loading resources[90%]` → গেম, কোনো ডেমো ক্রেডিট নেই |
| Demo | `m.rhzzzvqpd.com/135/index.html?...&f=https%3A%2F%2Ffreedemo.games%2Fen` | splash → **GET STARTED** → গেম, **$997.00 ব্যালেন্স** (প্রথম স্পিনের পর; শুরু ~$1,000) |

Demo গেমের নিচের বার: `$997.00` (ব্যালেন্স) · `$3.00` (win) · `$6.00` (bet) — সব **USD**, টাকা নয়।

---

## ২. URL-এর প্রতিটি প্যারামিটার

| প্যারাম | অর্থ | নোট |
|---|---|---|
| `ot` | one-time token | একবার ব্যবহারের পর invalid; reload করলে `Network is busy` |
| `btt=1` | mobile web shell | মোবাইল লঞ্চের জন্য |
| `ops` | operator+game descriptor | `pdp<ts>-pdpdppm<gameId>-<hash>` অথবা `v-<id>` |
| `l=en` | ভাষা | `bn`-ও হতে পারে |
| `f` | referrer / demo origin | ডেমোতে `https://freedemo.games/en` |
| `ao`, `or` | opaque payload | URL-encoded |
| `__hv`, `__sv` | signature | বদলে দিলে 403 |

**গুরুত্বপূর্ণ:** `ops`-এর ভেতরে গেম আইডি থাকে — Wild Bounty Showdown = `pdpdppm200023125290`।

---

## ৩. কোড: `src/lib/launch.ts`

```ts
import launchData from '../data/launch_urls.json';

export type LaunchMode = 'demo' | 'readonly';

type LaunchEntry = { demoUrl?: string; readOnlyUrl?: string; gameId?: string };
const GAMES = (launchData as { games: Record<string, LaunchEntry> }).games;

/** Env switch: VITE_DEMO_MODE=1 => demo (default in clone) */
export const DEMO_MODE = (import.meta.env.VITE_DEMO_MODE ?? '1') === '1';

export function getLaunchUrl(gameId: string, mode: LaunchMode = DEMO_MODE ? 'demo' : 'readonly'): string | null {
  const entry = GAMES[gameId];
  if (!entry) return null;
  return (mode === 'demo' ? entry.demoUrl : entry.readOnlyUrl) ?? entry.demoUrl ?? null;
}

/**
 * Open a game from a card click.
 * - desktop (>=1024): new tab
 * - mobile/tablet: full-screen branded overlay
 * - unknown game: call onFallback (demo splash)
 */
export function openGame(
  gameId: string,
  opts: {
    mode?: LaunchMode;
    forceOverlay?: boolean;
    onOverlay: (url: string) => void;
    onFallback: () => void;
  }
) {
  const url = getLaunchUrl(gameId, opts.mode);
  if (!url) return opts.onFallback();

  const isDesktop = window.innerWidth >= 1024 && !opts.forceOverlay;
  if (isDesktop) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  opts.onOverlay(url);
}
```

### ব্যবহার (কার্ডে)

```tsx
<GameCard
  game={game}
  onLaunch={(g) =>
    openGame(g.id, {
      onOverlay: (url) => setLaunchUrl(url),
      onFallback: () => setShowDemoSplash(true)
    })
  }
/>
```

---

## ৪. কোড: `src/pages/game/GameLaunchOverlay.tsx`

```tsx
import { useEffect } from 'react';

export function GameLaunchOverlay({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[1100] flex flex-col bg-black">
      <header className="flex h-11 shrink-0 items-center justify-between bg-[var(--bg-header)] px-3">
        <img src="/assets/brand/darazplay-logo.svg" alt="DarazPlay" className="h-6" />
        <button type="button" onClick={onClose} aria-label="বন্ধ করুন" className="text-2xl leading-none text-white">
          ✕
        </button>
      </header>
      <iframe
        src={src}
        title="গেম"
        className="h-full w-full flex-1 border-0"
        allow="fullscreen; autoplay; clipboard-write; accelerometer; gyroscope"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
```

**নিয়ম:**
- `sandbox` দেবেন **না** — দিলে গেম ভেঙে যাবে।
- overlay খোলার পর **reload করবেন না**; টোকেন একবারই।
- বন্ধ করলে iframe unmount; আবার খেললে নতুন টোকেন/URL লাগবে।
- iframe blocked হলে (X-Frame-Options) → নতুন ট্যাবে fallback।

---

## ৫. আরও গেমের লিংক যোগ করা

`07_DATA/launch_urls.json` → `games` অবজেক্টে key = `games.json`-এর `id`:

```json
"fortune-gems-500": {
  "name": "Fortune Gems 500",
  "provider": "JILI",
  "gameId": "pdpdppm...",
  "readOnlyUrl": "https://m.<domain>/135/index.html?...",
  "demoUrl": "https://m.<domain>/135/index.html?...&f=https%3A%2F%2Ffreedemo.games%2Fen"
}
```

শুধু `demoUrl` দিলেও চলবে — রিয়েল URL না থাকলে ডেমোতেই খুলবে।

---

## ৬. প্রোডাকশনে (আসল সাইটের মতো)

```
GameCard click
  → POST /api/games/launch { gameId, vendor, mode, locale, platform }
  → { launchUrl, expiresInSec }
  → ডেস্কটপ: নতুন ট্যাব | মোবাইল/iPad: overlay iframe
```

- URL **প্রতি ক্লিকে নতুন** — পুরোনো টোকেন কাজ করবে না।
- ডোমেইন রোটেট করে (`m.p6iytzsxo.com`, `m.rhzzzvqpd.com`, …); কোডে একটাই ডোমেইন লিখবেন না।
- ডেমো URL শুধু ডেমো/স্টেজিং/স্ক্রিনশটের জন্য; আসল টাকা এর ভেতরে নেই।

---

## ৭. ডেমো মোড চালু/বন্ধ

`.env`:
```env
VITE_DEMO_MODE=1          # সব গেম ডেমো URL দিয়ে খুলবে
VITE_LAUNCH_API=/api/games/launch   # প্রোডাকশনে আসল এন্ডপয়েন্ট
```

- `VITE_DEMO_MODE=1` → `demoUrl` (US$1000 ডেমো)।
- `VITE_DEMO_MODE=0` → `readOnlyUrl` / API-প্রাপ্ত URL।
- কোনো URL না থাকলে → Phase 5-এর ডেমো splash (`GET STARTED`)।

---

## ৮. টেস্ট চেকলিস্ট

- [ ] PG → Wild Bounty Showdown কার্ডে ক্লিক → নতুন ট্যাবে/overlay-তে গেম ওপেন।
- [ ] demo ইউআরএলে `GET STARTED` → গেম, ব্যালেন্স ~$1000।
- [ ] ৩৯০px মোবাইলে overlay header ৪৪px + X; iPad-এও একই (মোবাইল শেল)।
- [ ] রিলোড করলে টোকেন expire — নতুন টোকেন লাগবে (এটা স্বাভাবিক)।
- [ ] overlay বন্ধ করলে body scroll ফিরে আসে; আবার খুললে নতুন URL।
- [ ] কোনো গেমে URL না থাকলে ডেমো splash খোলে, ক্র্যাশ করে না।

---

## ৯. দ্বিতীয় প্যাটার্ন: FC provider — `web.fcg666.net` (`Params`)

> **সংশোধন:** এই ডোমেইনটি parked নয়। শুধু `/game/22055/en` রুটটি পুরোনো; আসল রুট **`/index?Params=...`**।

### ৯.১ যাচাই-ফল (2026-12-11)

| রিকোয়েস্ট | ফল |
|---|---|
| `/game/22055/en` | **404** — পুরোনো/ভুল রুট |
| `/game/22055` | 404 → parked redirect (Agoda) |
| `/index` (Params ছাড়া) | → `/close` — `You are not connected` |
| `/index?Params=test` | → `/clientError` — `Error code: 401` |
| **`/index?Params=eyJpdiI6Ik...`** | ✅ **গেম খোলে** — `SuperElements`, `2000 WAYS`, `DEMO`, balance `2,000.00`, `ver. 515a229` |

### ৯.২ টোকেনের গঠন

`Params` = base64( JSON ) যার ভেতরে `iv` + ciphertext থাকে → **AES এনক্রিপ্টেড**। শুরুতে ডিকোড করলে দেখা যায়:

```json
{ "iv": "...", "...": "..." }
```

**এর মানে:** ক্লায়েন্ট কোড থেকে `Params` বানানো **অসম্ভব**। প্রতিবার provider/পার্টনার API থেকেই নতুন URL আসতে হবে। ক্লোনে শুধু **opaque string** হিসেবে রাখুন — ভাঙার/বানানোর চেষ্টা করবেন না।

### ৯.৩ URL ম্যাপিং টেবিল

| Provider | Host | Route pattern | Token |
|---|---|---|---|
| PG (awcv2) | `m.<rotate>.com` | `/135/index.html?ot={ot}&btt=1&ops={ops}&l={lang}&ao={ao}&or={or}&__hv={hv}&__sv={sv}` | `ot` (plain) |
| FC | `web.fcg666.net` | `/index?Params={params}` | `Params` (AES base64) |

### ৯.৪ কোডে হ্যান্ডেল

`launch_urls.json`-এ ইতিমধ্যে `providers["fc-params"]` ও `games_fc["super-elements-fc"]` আছে। `launch.ts`-এ শুধু `launchUrl` সরাসরি ব্যবহার করুন — প্যাটার্ন আলাদা করে চেনার দরকার নেই:

```ts
// সব provider-এ একই: backend যে URL দেয়, সেটাই খুলুন
const url = await fetchLaunchUrl(gameId, mode); // { launchUrl }
window.open(url, '_blank', 'noopener,noreferrer'); // বা মোবাইলে iframe overlay
```

### ৯.৫ "প্রতিবার ডেমো" আসলে কী

- আসল সাইট/পার্টনার লিংকে ঢুকলে provider **ডেমো সেশন** ইস্যু করে → `DEMO` ব্যাজ + `2,000.00` ব্যালেন্স।
- এই `Params` সাধারণত **স্বল্পস্থায়ী/সেশন-বাউন্ড**। পুরোনো URL পরে কাজ না-ও করতে পারে।
- তাই প্রোডাকশনে: **প্রতি ক্লিকে নতুন `Params`** — হয় provider API, নয়তো আপনার পার্টনার লিংক রিজলভার থেকে।

### ৯.৬ ডেমো লিংক স্থায়ী করতে

1. ব্রাউজারে গেম খুলুন (যেমনটি আপনি করেছেন)।
2. **অ্যাড্রেস বার থেকে পুরো URL কপি করুন** (খুব লম্বা — `Params=` সহ)।
3. `07_DATA/launch_urls.json` → `games_fc["super-elements-fc"].params`-এ পেস্ট করুন, অথবা `demoUrl` কী যোগ করুন।
4. তারপর `verify` চালিয়ে দেখুন রি-ওপেনে কাজ করে কি না — কাজ করলে সেটাই ডিফল্ট ডেমো সিড।

