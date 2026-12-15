# DarazPlay Architecture & Codebase Analysis

## 1. Executive Summary
- **Purpose**: Provide a high-level architectural overview of the DarazPlay gaming platform, outline the technology stack, data flow, and key components.
- **Scope**: Front-end UI, back-end services, API design, database schema, security, deployment, and future roadmap.

## 2. System Overview
- **Domain**: Online casino/gaming platform serving users in Bangladesh (Bengali UI) with real-money gaming.
- **Core Modules**:
  1. **User Management** – registration, login, KYC, profile, balance.
  2. **Game Catalog** – listing of games, provider metadata, game details.
  3. **Game Engine** – integration with game providers (e.g., PG Soft) for RNG, betting, payout logic.
  4. **Payment & Wallet** – deposit/withdraw methods, transaction history.
  5. **Notification & Gamification** – daily rewards, pop-ups, leaderboards.
- **User Flow** (high-level):
  1. Landing page → select game category → choose game → place bet → play → win/loss → balance update → optional pop-up (rewards, leaderboard).

## 3. Front-End Architecture
### 3.1 Technology Stack
| Layer | Technology |
|-------|------------|
| UI Framework | Angular (SSR, serverApp) + TypeScript |
| Styling | Angular component styles + CSS custom properties (--is-desktop, --spacing-base, etc.) |
| State Management | Angular services + RxJS observables |
| Routing | Angular Router (nested routes for categories) |
| Build Tool | Angular CLI (SSR build) |
| Language | Bengali (bn) + English (en) - Angular i18n |
| Testing | Jasmine/Karma + Cypress (e2e) |

### 3.2 Folder Structure (src/)
```
src/
├─ app/
│  ├─ core/               # services, guards, interceptors, models
│  ├─ shared/             # reusable components (Button, Card, Modal, Sidebar)
│  ├─ features/           # route-level pages (Home, GameList, GameDetail, Profile)
│  ├─ layouts/            # layout components (AppLayout, MainLayout)
│  └─ app.component.ts / app.routes.ts
├─ assets/                # images, icons, videos
└─ environments/          # environment configs (dev, prod)
```

### 3.3 Key UI Components (based on screenshots)
- **Left Menu** (left-menu): collapsible dark-blue sidebar with categories (Hot Games, Slots, Crash, Casino, Sport, Arcade, Table, Lottery, Fishing, Promotion, Referral, Contact), dynamic sub-menus, mini/expanded toggle.
- **Header** (promotion-header-desktop): logo, balance display, deposit button, language selector, user avatar, inbox/notification icon.
- **GameCard**: thumbnail, title, provider badge (JILI, PG, MONOPOLY, etc.), favorite icon.
- **GameDetailPage**: full-screen game view, bet controls, spin button, pop-up for rewards.
- **Pop-up Components**: Daily Rewards modal, Spin/Win modal, Chat widget (#chat-widget-container), Winner Board modal, Language modal.
- **Responsive Layout**: Mobile (375 x 667) and Tablet (768 x 1024) breakpoints handled via CSS custom properties and media queries; viewport simulation via window.resizeTo in dev tools.

### 3.4 Navigation & Routing
- **Public Routes**: /, /login, /register.
- **Protected Routes**: /profile, /wallet, /games/* require authentication.
- **Dynamic Game URLs**: /games/:provider/:gameId - enables deep linking and shareable links.

### 3.6 API Integration (Front-end)
- **HttpClient** (Angular) with interceptors for JWT token, error handling, and language switching.
- **Game Provider Adapter**: separate service that maps provider API responses to internal game models.
- **Cache Layer**: RxJS shareReplay / BehaviorSubject for GET requests to reduce redundant calls.

## 4. Back-End Architecture
### 4.1 Technology Stack
| Layer | Technology |
|-------|------------|
| Runtime | Node.js 20 (or NestJS) |
| Framework | NestJS (opinionated, modular) |
| Database | PostgreSQL (relational) + Redis (caching, rate-limit) |
| Authentication | JWT + Refresh tokens, OAuth2 for social login |
| Payment Integration | Stripe / local payment gateway APIs |
| Messaging | RabbitMQ / Redis Streams for async events (e.g., win notifications) |
| CI/CD | GitHub Actions, Docker, Kubernetes (EKS / GKE) |

### 4.2 API Design (RESTful)
| Resource | Endpoint | Method | Description |
|----------|----------|--------|-------------|
| Auth | /api/auth/login | POST | Validate credentials, issue JWT |
| Auth | /api/auth/refresh | POST | Issue new access token |
| User | /api/users/me | GET | Retrieve current user profile |
| Wallet | /api/wallet/deposit | POST | Create deposit transaction |
| Wallet | /api/wallet/withdraw | POST | Create withdrawal request |
| Games | /api/games | GET | List games (filter by provider, category) |
| Games | /api/games/:id | GET | Detailed game info (RTP, volatility) |
| Bets | /api/bets | POST | Place a bet (payload: gameId, amount, userId) |
| Results | /api/results/:sessionId | GET | Retrieve outcome history |

### 4.3 Game Provider Integration
- **Provider SDK**: wrapper around PG Soft REST API (or WebSocket) to fetch game metadata, RNG results, and payout tables.
- **Event Handling**: webhook endpoints (/webhook/pgsoft) to receive real-time win/loss events, update user balance instantly.
- **Security**: signed payload verification (HMAC) to ensure authenticity.

### 4.4 Database Schema (simplified)
```sql
-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    balance BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Games
CREATE TABLE games (
    id UUID PRIMARY KEY,
    provider VARCHAR(50) NOT NULL,
    external_id VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(500),
    rtp NUMERIC(5,2),
    volatility ENUM('LOW','MEDIUM','HIGH'),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Bets
CREATE TABLE bets (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    game_id UUID REFERENCES games(id),
    amount BIGINT NOT NULL,
    status ENUM('PLACED','RESOLVED','CANCELLED') DEFAULT 'PLACED',
    result_json JSONB,
    created_at TIMESTAMP,
    resolved_at TIMESTAMP
);
```

### 4.5 Security Measures
- **Transport**: HTTPS everywhere (TLS 1.3).
- **Input Validation**: class-validator (class-validator) + DTOs.
- **Rate Limiting**: Redis-based token bucket per IP/user.
- **Audit Logs**: write-once logs for critical actions (login, deposit, big win).
- **Compliance**: GDPR/Bangladesh data protection, PCI-DSS for payment data.

## 5. Data Flow & Interaction
1. **User initiates a bet** → Front-end calls /api/bets → Back-end validates balance → Deducts from user balance → Stores bet record → Sends request to PG Soft (via SDK) → RNG result returned → Back-end resolves bet, updates balance, writes result → Emits event (Redis) → Front-end listens via WebSocket or polling → UI updates (balance, win animation) → Pop-up (e.g., "You won 5000 points") appears.

## 6. Deployment & Operations
- **Containers**: Docker images for front-end (nginx static) and back-end (node:alpine).
- **Orchestration**: Kubernetes Deployments + Services; HPA for scaling.
- **CI/CD**: Automated tests → Docker build → push to registry → Helm chart upgrade.
- **Monitoring**: Prometheus + Grafana for metrics; Loki for logs; Sentry for error tracking.
- **Backup**: Daily PostgreSQL dumps, Redis snapshots.

## 7. Testing Strategy
- **Unit**: Jest for pure functions, services, reducers.
- **Integration**: Supertest for API endpoints.
- **E2E**: Cypress covering login, game selection, bet placement, pop-up interactions.
- **Performance**: Lighthouse audits, k6 load testing for high-concurrency betting scenarios.

## 8. Future Enhancements
- **Live Dealer** module (real-time streaming).
- **Social Features** (friend invitations, leaderboards).
- **Multi-currency support** (BDT, USD, Crypto).
- **AI-driven personalization** (recommended games based on play history).

---
*Prepared by the architecture analysis team for the DarazPlay project.*