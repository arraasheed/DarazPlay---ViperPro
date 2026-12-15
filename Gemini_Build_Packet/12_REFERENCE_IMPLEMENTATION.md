# 12 — Reference Implementation (সবচেয়ে কঠিন ৯টি ফাইল)

> ⚠️ **এই ফাইলটি React (legacy)।** নতুন আর্কিটেকচার **Angular 21 SSR** — এটিকে কোড-রেফারেন্স হিসেবে ব্যবহার করবেন না।
> Angular প্যাটার্ন: `24_ONE_PROMPT_BUILD.md` + `01_MASTER_PROMPT.txt` §২; প্যাকেটের একমাত্র সত্য = `A0_ALL_IN_ONE.txt`।
> নিচের DOM/CSS অংশ (লোডার, মডাল, জ্যামিতি, টোকেন) এখনো মূল্যবান — শুধু ফ্রেমওয়ার্ক কোড বাদ দিন।

> এগুলো Gemini-কে **হুবহু** দিলে ভিত্তি (foundation) ১০০% ঠিক থাকবে। বাকি পেজগুলো এই প্যাটার্নেই।
> পাথগুলো প্রোজেক্ট রুট থেকে।

---

## 1) `src/theme/themes.ts`

```ts
export type ThemeId = 'darazplay' | 'tkbaazi' | 'joywin88' | 'betvisa' | 'khelaghor';

export type Theme = {
  id: ThemeId;
  name: string;
  layout: { radius: number; headerHeight: number; sidebarDefault: 'collapsed' | 'expanded'; navStyle: 'flat' | 'pill' | 'underline' };
};

export const THEMES: Record<ThemeId, Theme> = {
  darazplay: { id: 'darazplay', name: 'DarazPlay', layout: { radius: 4, headerHeight: 61, sidebarDefault: 'collapsed', navStyle: 'flat' } },
  tkbaazi:   { id: 'tkbaazi',   name: 'TKBaazi',   layout: { radius: 6, headerHeight: 64, sidebarDefault: 'expanded', navStyle: 'flat' } },
  joywin88:  { id: 'joywin88',  name: 'JoyWin88',  layout: { radius: 8, headerHeight: 64, sidebarDefault: 'expanded', navStyle: 'pill' } },
  betvisa:   { id: 'betvisa',   name: 'BetVisa',   layout: { radius: 8, headerHeight: 64, sidebarDefault: 'expanded', navStyle: 'pill' } },
  khelaghor: { id: 'khelaghor', name: 'Khelaghor', layout: { radius: 6, headerHeight: 64, sidebarDefault: 'expanded', navStyle: 'pill' } }
};

export const DEFAULT_THEME: ThemeId = 'darazplay';
```

---

## 2) `src/theme/ThemeProvider.tsx`

```tsx
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_THEME, THEMES, type ThemeId } from './themes';

type Ctx = { theme: ThemeId; setTheme: (t: ThemeId) => void };
const ThemeCtx = createContext<Ctx>({ theme: DEFAULT_THEME, setTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('dp.theme') as ThemeId | null;
    return saved && saved in THEMES ? saved : DEFAULT_THEME;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('dp.theme', theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme: setThemeState }), [theme]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export const useTheme = () => useContext(ThemeCtx);
```

---

## 3) `src/lib/geometry.ts`

```ts
// Single source for JS-side geometry (CSS stays in tokens.css).
export const GEO = {
  headerH: 61,
  sidebarW: 63,
  sidebarWExpanded: 250,
  containerW: 1200,
  mobileHeaderH: 56,
  tabletHeaderH: 84,
  bottomBarH: 60,
  gridCols: { desktop: 8, laptop: 6, tablet: 4, mobile: 4 },
  providerCols: { desktop: 6, tablet: 4, mobile: 2 },
  withdrawMin: 300,
  withdrawMax: 25000
} as const;

export function shellFor(width: number): 'desktop' | 'mobile' {
  return width >= 1024 ? 'desktop' : 'mobile'; // iPad 820 => mobile (matches live site)
}
```

---

## 4) `src/components/common/Loader.tsx` + CSS

```tsx
import { useEffect, useRef, useState } from 'react';
import './loader.css';

export function Loader({ done = false }: { done?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [videoOk, setVideoOk] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setHidden(true), 300);
    return () => clearTimeout(t);
  }, [done]);

  if (hidden) return null;

  return (
    <div className={`boot-mask${done ? ' is-done' : ''}`} role="status" aria-label="লোড হচ্ছে">
      <div className="boot-logo">
        {videoOk ? (
          <video
            ref={videoRef}
            className="boot-video"
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoOk(false)}
            poster="/assets/animation/loader-frame-01.png"
          >
            <source src="/assets/animation/loader.webm" type="video/webm" />
          </video>
        ) : (
          <>
            <img className="boot-fallback-logo" src="/assets/brand/darazplay-loader.svg" alt="daraz play" />
            <div className="boot-track" aria-hidden="true">
              <span className="boot-fill" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
```

```css
/* src/components/common/loader.css */
.boot-mask {
  position: fixed; inset: 0; z-index: var(--z-loader);
  background: #DFDBDA;
  display: grid; place-items: center;
  opacity: 1; transition: opacity 300ms ease;
}
.boot-mask.is-done { opacity: 0; pointer-events: none; }

.boot-logo { width: 70px; display: flex; flex-direction: column; align-items: center; }
.boot-video { width: 70px; height: 73px; object-fit: contain; }
.boot-fallback-logo { width: 70px; height: 52px; object-fit: contain; }

.boot-track {
  width: 64px; height: 9px; margin-top: 6px;
  border-radius: 999px; background: #2B2B2B;
  box-shadow: inset 0 1px 3px rgba(0,0,0,.8);
  overflow: hidden;
}
.boot-fill {
  display: block; height: 100%; width: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #0B5D33, #22C55E 55%, #7CF7A8);
  animation: bootFill .96s cubic-bezier(.4,0,.2,1) infinite;
}
@keyframes bootFill {
  0% { width: 0; }
  80% { width: 100%; }
  100% { width: 100%; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .boot-fill { animation: none; width: 100%; }
}
```

---

## 5) `src/components/layout/DesktopShell.tsx`

```tsx
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function DesktopShell() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="layout-desktop">
      <Sidebar expanded={expanded} onToggle={() => setExpanded((v) => !v)} />
      <Header sidebarW={expanded ? 250 : 63} />
      <div className="layout-desktop__body">
        <div className="layout-desktop__content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
```

```css
/* src/components/layout/desktop-shell.css */
.layout-desktop { min-height: 100vh; background: var(--bg-page); }

.layout-desktop__body {
  margin-left: 63px;
  padding-top: 61px;
  height: 100vh;
  overflow-y: auto;
  transition: margin-left 220ms ease-out;
}
.layout-desktop__content {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding: 0 16px;
}

@media (min-width: 1024px) {
  .layout-desktop__body { margin-left: 63px; }
}
/* expansion is applied inline by Sidebar via data attribute on root */
.layout-desktop[data-expanded="true"] .layout-desktop__body { margin-left: 250px; }
```

> **ক্যাপচার/দেখার ট্রিক:** full-page দেখতে `.layout-desktop__body{height:auto;overflow:visible}` — `verify.js` এটা নিজেই করে।

---

## 6) `src/components/layout/MobileShell.tsx`

```tsx
import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { MobileHeader } from './MobileHeader';
import { MobileDrawer } from './MobileDrawer';
import { BottomBar } from './BottomBar';

export function MobileShell() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="layout-mobile">
      <MobileHeader onMenu={() => setOpen(true)} />
      <MobileDrawer open={open} onClose={() => setOpen(false)} />
      <main className="layout-mobile__body">
        <Outlet />
      </main>
      <BottomBar pathname={pathname} />
    </div>
  );
}
```

```css
.layout-mobile { min-height: 100dvh; background: var(--bg-page); }
.layout-mobile__body { padding-top: 56px; padding-bottom: 60px; }
@media (min-width: 768px) {
  .layout-mobile__body { padding-top: 84px; padding-bottom: 76px; }
}
```

---

## 7) `src/components/game/GameCard.tsx`

```tsx
import { useState } from 'react';
import type { Game } from '../../data/types';

export function GameCard({ game, onLaunch }: { game: Game; onLaunch: (g: Game) => void }) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <button
      type="button"
      className="game-card"
      onClick={() => onLaunch(game)}
      aria-label={`${game.name} খেলুন`}
    >
      <span className="game-card__thumb">
        {imgOk ? (
          <img
            src={`/assets/games/${game.id}.webp`}
            alt={game.name}
            loading="lazy"
            onError={() => setImgOk(false)}
          />
        ) : (
          <span className="game-card__placeholder" aria-hidden="true">
            <span className="game-card__code">{game.provider}</span>
          </span>
        )}
        <span className="game-card__provider">{game.provider}</span>
        <span className="game-card__heart" aria-hidden="true">♡</span>
      </span>
      <span className="game-card__title">{game.name}</span>
    </button>
  );
}
```

```css
/* src/components/game/game-card.css */
.game-card {
  display: flex; flex-direction: column; width: 100%;
  background: var(--card-bg); border: 1px solid var(--card-border);
  border-radius: var(--radius); overflow: hidden;
  padding: 0; text-align: left; cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;
}
.game-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-card); }
.game-card__thumb {
  position: relative; display: block; width: 100%; aspect-ratio: 193 / 115;
  background: var(--brand-primary-deep); overflow: hidden;
}
.game-card__thumb img { width: 100%; height: 100%; object-fit: cover; }
.game-card__placeholder {
  position: absolute; inset: 0; display: grid; place-items: center;
  background: var(--card-bg);
}
.game-card__code { font-size: 24px; font-weight: 700; color: rgba(255,255,255,.35); letter-spacing: .08em; }
.game-card__provider {
  position: absolute; left: 6px; bottom: 6px;
  font-size: 10px; font-weight: 700; color: #fff;
  background: rgba(0,0,0,.35); border-radius: 3px; padding: 1px 5px;
}
.game-card__heart { position: absolute; right: 6px; top: 6px; color: #fff; font-size: 16px; opacity: .9; }
.game-card__title {
  display: block; padding: 6px 8px; font-size: 13px;
  line-height: 1.25; color: var(--text-on-card);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
```

---

## 8) `src/components/game/GameGrid.tsx`

```tsx
import type { Game } from '../../data/types';
import { GameCard } from './GameCard';

export function GameGrid({
  games, variant = 'home', onLaunch
}: { games: Game[]; variant?: 'home' | 'provider'; onLaunch: (g: Game) => void }) {
  return (
    <div className={`game-grid game-grid--${variant}`}>
      {games.map((g) => <GameCard key={g.id} game={g} onLaunch={onLaunch} />)}
    </div>
  );
}
```

```css
.game-grid { display: grid; gap: 12px; }
.game-grid--home { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.game-grid--provider { grid-template-columns: repeat(2, minmax(0, 1fr)); }

@media (min-width: 768px) {
  .game-grid { gap: 16px; }
  .game-grid--home, .game-grid--provider { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .game-grid { gap: 12px; }
  .game-grid--home { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .game-grid--provider { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
@media (min-width: 1200px) {
  .game-grid--home { grid-template-columns: repeat(8, minmax(0, 1fr)); }
  .game-grid--provider { grid-template-columns: repeat(6, minmax(0, 1fr)); }
}
```

---

## 9) `src/pages/wallet/WithdrawModal.tsx`

```tsx
import { useState } from 'react';
import './funds.css';

const METHODS = ['নগদ', 'বিকাশ', 'রকেট', 'UPay', 'Tunepay'];
const PRESETS = [
  { bn: '৩০০', value: 300 }, { bn: '১,০০০', value: 1000 },
  { bn: '২,০০০', value: 2000 }, { bn: '৫,০০০', value: 5000 },
  { bn: '১০,০০০', value: 10000 }, { bn: '১৫,০০০', value: 15000 },
  { bn: '২০,০০০', value: 20000 }, { bn: '২৫,০০০', value: 25000 }
];
const PHONE = '+880 1994339725';
const MIN = 300, MAX = 25000;

export function WithdrawPanel({ balance = 0 }: { balance?: number }) {
  const [method, setMethod] = useState('নগদ');
  const [amount, setAmount] = useState(0);
  const [phone, setPhone] = useState(true);
  const [notice, setNotice] = useState(false);

  function submit() {
    if (amount < MIN || amount > MAX) { setNotice(true); return; }
    if (amount > balance) { setNotice(true); return; }
    // POST /api/withdraw ...
  }

  return (
    <div className="funds">
      <header className="funds__head">
        <h2>ফান্ডস</h2>
        <button className="funds__close" aria-label="বন্ধ করুন">✕</button>
      </header>

      <div className="funds__tabs" role="tablist">
        <button role="tab" aria-selected="false" className="funds__tab">ডিপোজিট</button>
        <button role="tab" aria-selected="true" className="funds__tab is-active">উইথড্র</button>
      </div>

      <div className="funds__wallet">
        <span className="funds__wallet-label">মেইন ওয়ালেট ⟳</span>
        <strong className="funds__balance">৳ {balance.toLocaleString('en-US')}</strong>
      </div>

      <div className="funds__body">
        <section className="funds__card">
          <h3 className="funds__section-title">পেমেন্ট পদ্ধতি</h3>
          <div className="funds__methods">
            {METHODS.map((m) => (
              <button
                key={m}
                type="button"
                className={`funds__method${method === m ? ' is-selected' : ''}`}
                onClick={() => setMethod(m)}
              >
                <span className="funds__method-logo" data-logo={m} />
                <span>{m}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="funds__card">
          <div className="funds__section-row">
            <h3 className="funds__section-title">এমাউন্ট</h3>
            <span className="funds__range">৳ ৩০০.০০ - ৳ ২৫,০০০.০০</span>
          </div>
          <div className="funds__presets">
            {PRESETS.map((p) => (
              <button
                key={p.bn}
                type="button"
                className={`funds__preset${amount === p.value ? ' is-selected' : ''}`}
                onClick={() => setAmount(p.value)}
              >
                {p.bn}
              </button>
            ))}
          </div>
          <input
            className="funds__amount-input"
            inputMode="numeric"
            placeholder="0.00"
            aria-label="উইথড্র পরিমাণ"
            value={amount || ''}
            onChange={(e) => setAmount(Number(e.target.value.replace(/[^\d]/g, '')) || 0)}
          />
        </section>

        <section className="funds__card">
          <h3 className="funds__section-title">ফোন নম্বর নির্বাচন করুন</h3>
          <button
            type="button"
            className={`funds__phone${phone ? ' is-selected' : ''}`}
            onClick={() => setPhone(true)}
          >
            <span className="funds__phone-check">✓</span>
            <span>{PHONE}</span>
          </button>
          <p className="funds__phone-help">－Support up to 5 phone number－</p>
          <button type="button" className="funds__add-phone">+ Add Phone Number</button>
        </section>

        <button type="button" className="funds__submit" onClick={submit}>সাবমিট</button>
      </div>

      {notice && (
        <div className="dialog-backdrop" role="presentation" onClick={() => setNotice(false)}>
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="notice-title">
            <header className="dialog__head">
              <h4 id="notice-title">নোটিফিকেশন</h4>
              <button aria-label="বন্ধ করুন" onClick={() => setNotice(false)}>✕</button>
            </header>
            <div className="dialog__body">প্রধান মানিব্যাগ পরিমাণ যথেষ্ট নয়</div>
          </div>
        </div>
      )}
    </div>
  );
}
```

```css
/* src/pages/wallet/funds.css */
.funds {
  position: fixed; inset: 0; z-index: var(--z-popup);
  background: var(--bg-page); display: flex; flex-direction: column;
}
@media (min-width: 1024px) {
  .funds {
    position: relative; inset: auto; width: 375px; height: 700px;
    margin: 40px auto; border-radius: var(--radius-lg); overflow: hidden;
    box-shadow: var(--shadow-modal);
  }
}
.funds__head {
  height: 48px; background: var(--brand-primary); color: #fff;
  display: flex; align-items: center; justify-content: center; position: relative;
}
.funds__head h2 { margin: 0; font-size: 16px; font-weight: 600; }
.funds__close { position: absolute; right: 12px; top: 8px; background: none; border: 0; color: #fff; font-size: 18px; cursor: pointer; }

.funds__tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 8px 12px; background: var(--brand-primary); }
.funds__tab { height: 40px; border: 0; border-radius: 4px; background: var(--brand-primary-deep); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
.funds__tab.is-active { background: #F2C200; color: #1A1A1A; }

.funds__wallet { background: var(--brand-primary); color: #fff; padding: 8px 16px 20px; }
.funds__wallet-label { display: block; font-size: 13px; opacity: .9; }
.funds__balance { display: block; margin-top: 12px; font-size: 28px; }

.funds__body { flex: 1; overflow-y: auto; background: var(--bg-page); padding: 12px; }
.funds__card { background: #fff; border-radius: 4px; padding: 16px; margin-bottom: 12px; }
.funds__section-title { margin: 0 0 12px; font-size: 16px; font-weight: 700; color: var(--brand-primary); border-left: 4px solid var(--brand-primary); padding-left: 8px; }
.funds__section-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.funds__range { font-size: 11px; color: var(--brand-primary); font-weight: 600; }

.funds__methods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.funds__method { position: relative; height: 72px; border: 1px solid #E3E3E3; border-radius: 4px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 13px; cursor: pointer; }
.funds__method.is-selected { border-color: var(--brand-primary); }
.funds__method.is-selected::after { content: "✓"; position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; background: var(--brand-primary); color: #fff; font-size: 12px; display: grid; place-items: center; border-top-left-radius: 4px; }
.funds__method-logo { width: 32px; height: 32px; border-radius: 6px; background: #F3F3F3; }

.funds__presets { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 8px; }
.funds__preset { height: 40px; border: 1px solid #E3E3E3; border-radius: 4px; background: #fff; font-size: 13px; color: var(--brand-primary); cursor: pointer; }
.funds__preset.is-selected { border-color: var(--brand-primary); background: #F2FBF6; }
.funds__amount-input { width: 100%; height: 44px; border: 0; border-radius: 4px; background: #F1F1F1; text-align: right; padding: 0 12px; font-size: 15px; }

.funds__phone { width: 100%; height: 56px; border: 0; border-radius: 8px; background: linear-gradient(135deg, #0E6436, #1E9E58); color: #fff; display: flex; align-items: center; gap: 10px; padding: 0 14px; font-size: 18px; cursor: pointer; }
.funds__phone-check { width: 24px; height: 24px; border-radius: 50%; background: #34C759; display: grid; place-items: center; font-size: 14px; }
.funds__phone-help { text-align: center; color: #8A8A8A; font-size: 13px; margin: 10px 0; }
.funds__add-phone { width: 100%; height: 44px; border: 0; border-radius: 4px; background: #6C63D9; color: #fff; font-size: 15px; cursor: pointer; }

.funds__submit { width: 100%; height: 48px; border: 0; border-radius: 4px; background: var(--brand-primary); color: #fff; font-size: 16px; font-weight: 600; cursor: pointer; }

.dialog-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: grid; place-items: center; z-index: var(--z-modal); padding: 16px; }
.dialog { width: min(420px, 100%); background: #fff; border-radius: 8px; overflow: hidden; }
.dialog__head { background: var(--brand-primary); color: #fff; display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; }
.dialog__head h4 { margin: 0; font-size: 16px; font-weight: 600; }
.dialog__head button { background: none; border: 0; color: #fff; font-size: 18px; cursor: pointer; }
.dialog__body { padding: 20px 16px; font-size: 14px; color: var(--text-primary); }
```

---

## ব্যবহারের নিয়ম

1. এই ৯টি ফাইল আগে বসান (Phase 1–2, 7)। এগুলো ঠিক থাকলে বাকি কাজ ৭০% সহজ।
2. তারপর `01_MASTER_PROMPT.txt` + ফেজ প্রম্পট দিয়ে বাকি পেজ।
3. প্রতিটি ফেজের পর `verify.js` চালান — ভুল থাকলে correction prompt দিন।
