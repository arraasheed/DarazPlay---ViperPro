# Brand Assets / Brand Kit

> DarazPlay-এর লোগো আসল স্ক্রিনশট থেকে কাটা (`../extracted/desktop/brand-logo.png`)।
> বাকি ৪টি ব্র্যান্ডের লোগো/লোডার **প্লেসহোল্ডার SVG** — নিজের ব্র্যান্ডের আসল লোগো দিয়ে বদলে দিন।

## ফাইল

| ফাইল | ব্যবহার |
|---|---|
| `darazplay-loader.svg` | DarazPlay লোডিং রিং (থিম `loader`) |
| `tkbaazi-logo.svg` / `tkbaazi-loader.svg` | TKBaazi |
| `joywin88-logo.svg` / `joywin88-loader.svg` | JoyWin88 |
| `betvisa-logo.svg` / `betvisa-loader.svg` | BetVisa |
| `khelaghor-logo.svg` / `khelaghor-loader.svg` | Khelaghor |

DarazPlay-এর মূল লোগো: `../extracted/desktop/brand-logo.png` (PNG, 120×29)।

## প্রজেক্টে বসানো

```
public/assets/
├── brand/                 ← এই ফোল্ডারের সব SVG
├── desktop/brand-logo.png ← DarazPlay লোগো
└── ...
```

`04_THEMES.json`-এর `logo.light` / `logo.dark` / `logo.loader` path ইতিমধ্যে `/assets/brand/...` ও `/assets/desktop/brand-logo.png` — ফাইলগুলো ঠিক জায়গায় রাখলেই কাজ করবে।

## নতুন ব্র্যান্ড যোগ করা

1. `Assets/brand/<id>-logo.svg` + `<id>-loader.svg` বানান (viewBox `0 0 360 80`)।
2. `04_THEMES.json`-এ একটি নতুন থিম অবজেক্ট যোগ করুন।
3. `03_TOKENS.css`-এ `[data-theme="<id>"] { ... }` ওভাররাইড দিন।
4. `06_COPY_DECK.bn.json`-এর `brand` ও ফুটারের `copyright` বদলান।
5. লেআউট **বদলাবে না** — শুধু রঙ, radius, sidebar default।

## নোট

- এই SVG-গুলো official logo নয়; ট্রেডমার্ক ব্যবহারের আগে অনুমতি নিন।
- লোগোর `aria-label` ব্র্যান্ড নাম দিয়ে সেট করা আছে।
- লোডার SVG-তে SMIL animation আছে; `prefers-reduced-motion` হলে থামিয়ে দিতে CSS/JS ব্যবহার করুন।
