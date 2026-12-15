# ADAPTER_PLAN — Angular (clone) ↔ Laravel (`viperpro`) চুক্তি ও ম্যাপিং

> **উদ্দেশ্য:** frontend (`18`-এর চুক্তি) আর backend (`viperpro` base) একই ভাষায় কথা বলবে — কোনো অনুমান, ভিন্ন নাম বা double mapping ছাড়াই।
> **নিয়ম:** Angular যা চায় ঠিক তা-ই backend দেবে; backend-এর পুরোনো `snake_case` DB/route ভাঙা যাবে না — মাঝে `app/Services/Frontend/*` + API Resource অ্যাডাপ্টার।
> **Envelope (অপরিবর্তনীয়):** `{ ok, data, meta }` / `{ ok:false, error:{code,message,field,details} }` — `18` §৫।
> **সব টাকা:** string decimal (`"1017.50"`), কখনো float/number নয়।

---

## ১. দায়িত্ব বিভাজন

| স্তর | কে | কী |
|---|---|---|
| UI + state | Angular 21 clone | শুধু `ApiService` দিয়ে কথা বলবে; balance/bonus নিজে হিসাব করবে না |
| Contract | `/api/v1/*` | `18`-এর endpoint + `{ok,data,meta}` |
| Adapter | `app/Http/Resources/*` + `app/Services/Frontend/*` | DB মডেল → contract DTO |
| Domain | `app/Http/Controllers/Api/*` (base) | auth, wallet, deposit, withdraw, games, profile |
| Ledger | `WalletService` | `lockForUpdate` + idempotency + `wallet_ledger` |
| Providers | `App\Traits\Providers\*` | গেম লঞ্চ + webhook |
| Admin | Filament 3 | deposit/withdraw/KYC approve |

**নীতি:** পুরোনো `/api/*` route alias হিসেবে থাকবে; নতুন Angular শুধু `/api/v1/*` ব্যবহার করবে।

---

## ২. কনভেনশন

| বিষয় | সিদ্ধান্ত |
|---|---|
| Field naming | API-তে **camelCase** (`totalBalance`, `perPage`, `createdAt`) |
| DB naming | `snake_case` (অপরিবর্তিত) |
| Money | string, ২ দশমিক (`"500.00"`), currency আলাদা |
| সময় | ISO-8601 UTC (`2026-12-13T09:40:00Z`); বাংলা ফরম্যাট client-এ |
| ID | সংখ্যা (int) — গেমের ক্ষেত্রে `id` + `slug` দুটোই |
| Pagination | `?page=1&perPage=20` (max 100) → `meta:{page,perPage,total}` |
| Sorting | `?sort=-createdAt` |
| Idempotency | `Idempotency-Key: <uuid>` — deposit/withdraw/launch |
| Auth | `Authorization: Bearer <jwt>` (base JWT) |
| Trace | response header `X-Request-Id` |
| Version | URL prefix `/api/v1` |
| Cache | `settings/categories/providers/home` = 60s; wallet = no-store |

---

## ৩. ফাইল ম্যাপ

### Angular (clone)
```
src/app/
├── core/
│   ├── api.service.ts          # baseUrl, envelope unwrap, error map
│   ├── auth.interceptor.ts     # Bearer + 401 refresh + retry once
│   ├── auth.service.ts         # login/register/me/logout, signal user
│   ├── money.pipe.ts           # "1017.5" -> ৳ 1,017.50
│   └── idempotency.ts          # crypto.randomUUID()
├── features/
│   ├── home/home.service.ts    # /home, /categories, /games
│   ├── game/game.service.ts    # detail + launch
│   ├── wallet/wallet.service.ts# wallet + transactions
│   ├── deposit/deposit.service.ts
│   ├── withdraw/withdraw.service.ts
│   ├── kyc/kyc.service.ts
│   ├── cms/cms.service.ts      # promotions, winners, vip, referral
│   └── sports/sports.service.ts# (phase 7)
└── shared/models/*.ts          # DTO interfaces (নিচে §৫)
```

### Laravel (`viperpro`)
```
app/
├── Http/
│   ├── Controllers/Api/V1/           # thin: validate -> service -> resource
│   ├── Requests/Api/V1/*             # FormRequest
│   └── Resources/V1/*                # DTO shape
├── Services/Frontend/
│   ├── AuthService.php
│   ├── WalletService.php
│   ├── DepositService.php
│   ├── WithdrawService.php
│   ├── GameLaunchService.php
│   └── CmsService.php
├── Services/Sportsbook/Tbs2Client.php
└── Models/ (base 42 মডেল অপরিবর্তিত)
routes/api_v1.php                      # সব নতুন route
```

---

## ৪. Endpoint ↔ Angular ম্যাপ

| # | Endpoint | Angular consumer | base-এ | অ্যাকশন |
|---|---|---|---|---|
| ১ | `GET /api/v1/settings` | app boot, footer, limits | `GET /api/settings/data` + bonus/currency | ADAPT |
| ২ | `GET /api/v1/categories` | home icon strip | `GET /api/categories` | REUSE |
| ৩ | `GET /api/v1/providers` | provider rail | `GET /api/casinos/games` | ADAPT |
| ৪ | `GET /api/v1/games?category=&provider=&q=&page=` | hot grid, category pages | `/api/games/all`, `/api/search/games` | ADAPT |
| ৫ | `GET /api/v1/games/{id}` | game modal | `/api/games/single/{id}` | REUSE |
| ৬ | `POST /api/v1/games/{id}/launch` | Play button → iframe | trait methods, route নেই | **NEW** |
| ৭ | `GET /api/v1/home` | hero, marquee, sections | banners + featured | ADAPT |
| ৮ | `GET /api/v1/promotions?category=` | `/promotion` | নেই | **NEW** |
| ৯ | `GET /api/v1/winners?period=daily` | winner modal/board | `/api/spin/winners` | **NEW** |
| ১০ | `GET /api/v1/vip` | `/vip` | `/api/profile/vip` | ADAPT |
| ১১ | `GET /api/v1/referral` | `/referral` public | `/api/profile/affiliates` | ADAPT |
| ১২ | `GET /api/v1/referral/me` | referral dashboard | affiliate tables | ADAPT |
| ১৩ | `POST /api/v1/auth/login` | login modal | `POST /api/login` | ADAPT |
| ১৪ | `POST /api/v1/auth/register` | register modal | `POST /api/register` | ADAPT |
| ১৫ | `POST /api/v1/auth/logout` | header | `POST /api/logout` | REUSE |
| ১৬ | `GET /api/v1/auth/me` | app boot | `POST /api/me` | ADAPT |
| ১৭ | `GET /api/v1/wallet` | header balance | `GET /api/profile/wallet` | REUSE |
| ১৮ | `GET /api/v1/wallet/transactions` | statement | `wallet_changes`+deposits+withdrawals | **NEW** |
| ১৯ | `GET /api/v1/deposit/methods` | deposit page | settings/gateways | **NEW** |
| ২০ | `POST /api/v1/deposit` | amount → intent | Pix mock | ADAPT |
| ২১ | `GET /api/v1/deposit/{id}` | countdown/poll | list only | **NEW** |
| ২২ | `POST /api/v1/deposit/{id}/proof` | trxId submit | নেই | **NEW** |
| ২৩ | `GET /api/v1/withdraw/methods` | withdraw page | settings | **NEW** |
| ২৪ | `POST /api/v1/withdraw` | submit | `POST /api/wallet/withdraw/request` | ADAPT |
| ২৫ | `GET /api/v1/withdraw/{id}` | status timeline | list only | **NEW** |
| ২৬ | `GET /api/v1/kyc` | KYC gate | OTP/bind only | **NEW** |
| ২৭ | `POST /api/v1/kyc` | document upload | নেই | **NEW** |
| ২৮ | `GET /api/v1/notifications` | header bell | `notifications` table | **NEW** |
| ২৯ | `POST /api/v1/support/chat` | chat (phase 9) | নেই | **NEW** |

**গণনা:** REUSE ৪ · ADAPT ১২ · NEW ১৩।

---

## ৫. DTO (Angular interface + backend Resource)

### ৫.১ `GET /api/v1/settings`
```json
{ "ok": true, "data": {
  "brand": { "name": "DarazPlay", "logo": "/assets/brand/logo.svg", "themeColor": "#147B44" },
  "currency": { "code": "BDT", "symbol": "৳", "decimals": 2 },
  "limits": { "depositMin": "100.00", "depositMax": "50000.00",
              "withdrawMin": "200.00", "withdrawMax": "25000.00" },
  "footer": { "links": [], "payments": [], "socials": [] },
  "flags": { "sports": true, "kycRequired": true, "demo": true }
}}
```
> এক response-এ merge করুন; Angular ৫ বার call করবে না।

### ৫.২ `GET /api/v1/home`
```json
{ "ok": true, "data": {
  "hero": [ { "id": 1, "image": "...", "title": "...", "cta": { "label": "DETAILS", "href": "/promotion/1" } } ],
  "marquee": "Customer Support & Payouts Anytime!",
  "sections": [
    { "id": "hot", "title": "HOT GAMES", "layout": "grid8", "gameIds": [11,12] },
    { "id": "favourites", "title": "Favourites", "layout": "grid8", "gameIds": [] }
  ]
}}
```

### ৫.৩ `GET /api/v1/games`
```json
{ "ok": true,
  "data": [ { "id": 11, "slug": "super-ace", "name": "Super Ace", "nameBn": "সুপার এস",
              "provider": { "id": 2, "name": "JILI" }, "category": "slots",
              "thumb": "https://.../super-ace.webp", "badge": "HOT",
              "demo": true, "launchable": true } ],
  "meta": { "page": 1, "perPage": 40, "total": 320 }
}
```

### ৫.৪ `GET /api/v1/wallet`
```json
{ "ok": true, "data": {
  "currency": "BDT",
  "totalBalance": "1017.50",
  "wallets": [
    { "type": "main", "label": "Main", "balance": "1000.00", "withdrawable": true },
    { "type": "bonus", "label": "Bonus", "balance": "17.50", "withdrawable": false,
      "rollover": { "required": "3500.00", "done": "1200.00" } }
  ]
}}
```
> `totalBalance` = server-হিসাব; Angular যোগ-বিয়োগ করবে না।

### ৫.৫ `GET /api/v1/wallet/transactions`
```json
{ "ok": true,
  "data": [ { "id": 9001, "type": "deposit", "direction": "credit", "amount": "500.00",
              "balanceAfter": "1017.50", "status": "approved",
              "reference": "DP-2026-000123", "createdAt": "2026-12-13T09:40:00Z" } ],
  "meta": { "page": 1, "perPage": 20, "total": 42 }
}
```

### ৫.৬ `GET /api/v1/deposit/methods`
```json
{ "ok": true, "data": { "methods": [
  { "id": "bkash", "name": "bKash", "kind": "manual",
    "min": "100.00", "max": "50000.00", "bonusPercent": 0,
    "channels": [ { "id": "personal", "label": "Personal", "account": "01XXXXXXXXX" } ],
    "instructions": ["Send Money করুন", "TrxID দিন"] }
]}}
```

### ৫.৭ `POST /api/v1/deposit` (header `Idempotency-Key`)
```json
// request
{ "method": "bkash", "channel": "personal", "amount": "500.00", "acceptBonus": false }
// 201
{ "ok": true, "data": {
  "id": 123, "status": "pending", "amount": "500.00", "bonus": "0.00",
  "payableAmount": "500.00", "expiresAt": "2026-12-13T10:00:00Z",
  "payment": { "kind": "manual", "account": "01XXXXXXXXX", "reference": "DP-2026-000123" }
}}
```
- একই key → **একই** response (200), নতুন deposit নয়।
- pending থাকলে নতুন request → `409 DEPOSIT_PENDING_EXISTS`।

### ৫.৮ `POST /api/v1/deposit/{id}/proof`
```json
{ "trxId": "9F7A2C1B", "senderNumber": "017XXXXXXXX" }
// 200 → { "ok": true, "data": { "id": 123, "status": "reviewing" } }
```
- `trxId` uniqueness: `(method, trxId)` unique — duplicate → `409 TRX_ALREADY_USED`।

### ৫.৯ `GET /api/v1/withdraw/methods`
```json
{ "ok": true, "data": { "methods": [
  { "id": "bkash", "name": "bKash", "kind": "manual",
    "min": "200.00", "max": "25000.00", "fee": "0.00",
    "requires": ["kyc", "verifiedPhone"] }
]}}
```

### ৫.১০ `POST /api/v1/withdraw`
```json
{ "method": "bkash", "amount": "1000.00", "phone": "017XXXXXXXX", "acceptTerms": true }
// 201
{ "ok": true, "data": { "id": 77, "status": "pending", "amount": "1000.00",
  "fee": "0.00", "netAmount": "1000.00", "createdAt": "..." } }
```
- gate fail → `403 KYC_REQUIRED` / `403 PHONE_UNVERIFIED` / `422 INSUFFICIENT_BALANCE` / `422 LIMIT_EXCEEDED` / `409 WITHDRAW_PENDING_EXISTS`।

### ৫.১১ `POST /api/v1/games/{id}/launch`
```json
// request (header Idempotency-Key)
{ "mode": "real" }        // বা "demo"
// 200
{ "ok": true, "data": { "url": "https://provider/.../launch?token=...",
  "expiresAt": "2026-12-13T09:45:00Z", "mode": "real" } }
```
- provider down → `503 GAME_UNAVAILABLE`; Angular demo splash দেখাবে।
- URL **cache করবেন না**; প্রতি ক্লিকে নতুন।

### ৫.১২ `GET /api/v1/auth/me`
```json
{ "ok": true, "data": {
  "user": { "id": 7, "username": "arabir", "phone": "+8801...", "currency": "BDT", "status": "active" },
  "wallets": [ { "type": "main", "balance": "1000.00" } ],
  "kyc": { "status": "approved" },
  "vip": { "level": "silver", "points": 1240 },
  "unreadNotifications": 2
}}
```

### ৫.১৩ ত্রুটি কোড (Angular map করবে)
`VALIDATION_ERROR` `UNAUTHENTICATED` `FORBIDDEN` `NOT_FOUND` `INSUFFICIENT_BALANCE` `LIMIT_EXCEEDED` `KYC_REQUIRED` `PHONE_UNVERIFIED` `DEPOSIT_PENDING_EXISTS` `WITHDRAW_PENDING_EXISTS` `TRX_ALREADY_USED` `IDEMPOTENCY_CONFLICT` `GAME_UNAVAILABLE` `PROVIDER_TIMEOUT` `RATE_LIMITED` `SERVER_ERROR`।

---

## ৬. Auth সিকোয়েন্স (JWT base)

```
Angular                     Laravel
  │ POST /auth/login           │
  │ {username,password}       │ attempt + JWT
  │<── {ok,data:{token,       │
  │      refreshToken,user}}  │
  │ localStorage: token       │
  │ GET /auth/me (Bearer)     │
  │<── user+wallets+kyc+vip   │
  │ ... 401 on expiry ...     │
  │ POST /auth/refresh        │
  │<── নতুন token             │
```
- interceptor: 401 → একবার refresh → মূল request retry; ব্যর্থ হলে logout + login modal।
- **টোকেন URL-এ নয়**, query string-এ নয়, log-এ নয়।
- logout → server token invalidate + local clear।
- login rate limit 5/min/IP; `429` → `RATE_LIMITED`।

---

## ৭. Deposit সিকোয়েন্স (manual + auto)

```
1. GET /deposit/methods
2. POST /deposit            (Idempotency-Key)  → pending, expiresAt
3. UI: account + amount + reference দেখাও, countdown 20:00
4. POST /deposit/{id}/proof (trxId, senderNumber) → reviewing
5. poll GET /deposit/{id} প্রতি ৫s (ব্যাকঅফ 5→10→20s)
6. admin approve → approved; wallet credit (একবারই)
7. rejected → reason দেখাও, re-submit অনুমতি
8. expired → job; UI "সময় শেষ"
```
- auto gateway হলে ২–৪ ধাপ বাদ; `payment.kind="auto"` + `qr/url`।
- Angular কখনো নিজে balance বাড়াবে না; approve-এর পরে `GET /wallet`।
- `Idempotency-Key` = `deposit:create:<uuid>`; proof submit-এ নতুন key।

---

## ৮. Withdraw সিকোয়েন্স

```
1. GET /withdraw/methods (+ requirements)
2. pre-check (client, শুধু UX): kyc/phone/limit
3. POST /withdraw (Idempotency-Key) → pending, balance hold
4. GET /withdraw/{id} poll → pending|paid|rejected
5. rejected → reason + refund; UI wallet refresh
6. paid → receipt
```
- server gate-ই আসল; client pre-check শুধু দ্রুততার জন্য।
- `amount` ≤ withdrawable balance; bonus wallet withdrawable নয়।

---

## ৯. KYC

```
GET /kyc → {status: not_submitted|pending|approved|rejected, fields, rejectReason?}
POST /kyc (multipart) → {status:"pending"}
```
- ফিল্ড: `fullName, dob, nidNumber, docFront, docBack, selfie`।
- ফাইল: jpeg/png, ≤5MB, private disk, `nidNumber` encrypted।
- approved না হলে withdraw button disabled + `KYC_REQUIRED`।

---

## ১০. Angular service skeletons

```ts
// core/api.service.ts
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBase; // https://api.example.com/api/v1
  constructor(private http: HttpClient) {}

  get<T>(path: string, params?: Record<string, unknown>) {
    return this.http.get<Envelope<T>>(this.base + path, { params: params as any })
      .pipe(map(unwrap), catchError(toApiError));
  }
  post<T>(path: string, body: unknown, idempotent = false) {
    const headers = idempotent ? { 'Idempotency-Key': crypto.randomUUID() } : undefined;
    return this.http.post<Envelope<T>>(this.base + path, body, { headers })
      .pipe(map(unwrap), catchError(toApiError));
  }
}
```

```ts
// core/auth.interceptor.ts (ফাংশনাল)
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  return next(authReq).pipe(
    catchError(err => err.status === 401 && token
      ? inject(AuthService).refresh().pipe(switchMap(() => next(withAuth(authReq))))
      : throwError(() => err))
  );
};
```

```ts
// money.pipe.ts — float নয়
@Pipe({ name: 'money', standalone: true })
export class MoneyPipe implements PipeTransform {
  transform(value: string | null, symbol = '৳'): string {
    if (!value) return `${symbol} 0.00`;
    const [i, d = '00'] = value.split('.');
    return `${symbol} ${i.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${d.padEnd(2, '0').slice(0, 2)}`;
  }
}
```

---

## ১১. Contract test (backend slice শেষে)

| # | টেস্ট | প্রত্যাশা |
|---|---|---|
| ১ | login সঠিক/ভুল | 200 token / 401 `UNAUTHENTICATED` |
| ২ | `/auth/me` টোকেন ছাড়া | 401 |
| ৩ | `/wallet` | সব string decimal; `totalBalance` = main+bonus |
| ৪ | deposit একই `Idempotency-Key` দুইবার | একই body, একটাই row |
| ৫ | deposit approve দুইবার | দ্বিতীয়বার credit নয় |
| ৬ | deposit pending অবস্থায় নতুন | 409 |
| ৭ | withdraw KYC pending | 403 `KYC_REQUIRED` |
| ৮ | withdraw balance-এর বেশি | 422 `INSUFFICIENT_BALANCE` |
| ৯ | withdraw reject | ফেরত + ledger debit/credit |
| ১০ | launch provider down | 503 `GAME_UNAVAILABLE` |
| ১১ | launch দুইবার | আলাদা URL, একই key-তে একই URL |
| ১২ | pagination | `meta.perPage/total` সঠিক |
| ১৩ | টাকা কখনো number নয় | schema assert string |

---

## ১২. রোলআউট ক্রম

1. `api_v1.php` skeleton + `Envelope` helper + exception handler map।
2. `AuthService` + `/auth/me` + `/wallet` (Angular boot হলে চলে)।
3. `GET /home`, `/categories`, `/games`, `/games/{id}` (browse কাজ করে)।
4. `GameLaunchService` + `/games/{id}/launch` (Play বাটন)।
5. Deposit methods → create → proof → poll।
6. Withdraw methods → create → status।
7. KYC + gate।
8. CMS (promotions/winners/vip/referral) + notifications।
9. Sportsbook (TBS2) + bets।
10. OpenAPI + contract tests + load।

---

## ১৩. যা করবেন না

- Angular-এ DB/পুরোনো `snake_case` field ধরে কোড লেখা।
- দুই জায়গায় টাকা হিসাব (client + server) — serverই একমাত্র সত্য।
- launch URL/টোকেন cache বা log করা।
- পুরোনো `/api/*` route ভেঙে ফেলা (alias রাখুন)।
- `{data}` আর `{ok,data}` মিশিয়ে ফেলা — একটাই envelope।
