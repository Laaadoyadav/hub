# Security Transformation Hub — Extracted Tech Stack

Auto-extracted from `package.json`, `package-lock.json` (installed tree), source imports,
`vite.config.ts`, `tsconfig.json` and the API client. Checked against the code as built —
not the original brief (some versions differ; noted below).

Repository scope: **frontend only**. There is no `Dockerfile`, `docker-compose*`,
`server/`, Express source or `.db` file in this repo. Everything under "Backend / platform"
is a contract the frontend is coded against, not code present here.

---

## 1. Runtime & core framework

| Layer | Technology | Version | Evidence |
|---|---|---|---|
| UI runtime | React | 19.2.6 | `react` dependency, `createRoot` in `src/main.tsx` |
| DOM renderer | React DOM | 19.2.6 | `react-dom/client` |
| Language | TypeScript | 5.9.3 | `typescript`; `strict: true`, `noUnusedLocals`, `noUnusedParameters` |
| JSX runtime | `react-jsx` (automatic) | TS 5.9 | `tsconfig.json` |
| Compile target | ES2020 · DOM · DOM.Iterable | — | `tsconfig.json` |
| Module system | ESM (`"type": "module"`) | — | `package.json`, `module: ESNext` |
| Module resolution | `bundler` | — | `tsconfig.json` |
| Path alias | `@/* → src/*` | — | `vite.config.ts` + `tsconfig.json` |
| Node (toolchain) | Node.js / npm | 20.20.2 / 10.8.2 | runtime of build sandbox |

> Note: the brief asked for **Vite 6**; the repo actually runs **Vite 7.3.7**.

## 2. Build & tooling

| Tool | Version | Role |
|---|---|---|
| Vite | 7.3.7 | Dev server + production bundler |
| `@vitejs/plugin-react` | 5.1.1 | Fast Refresh, JSX transform (Babel) |
| `@tailwindcss/vite` | 4.1.17 | Tailwind 4 first-party Vite plugin |
| `vite-plugin-singlefile` | 2.3.0 | Inlines JS/CSS into one `dist/index.html` |
| TypeScript compiler | 5.9.3 | `npx tsc --noEmit` type-check |
| npm | 10.8.2 | Dependency management (`package-lock.json` present) |

Scripts: `dev` (Vite), `build` (Vite build), `preview` (Vite preview). No test runner,
linter or formatter is configured.

Build artifact (verified): **one file**, `dist/index.html` ≈ 592.8 kB raw / 176.5 kB gzip.

## 3. Styling & design system

| Layer | Technology | Version / detail |
|---|---|---|
| CSS framework | Tailwind CSS | 4.1.17 (CSS-first config via `@theme` in `src/index.css`) |
| Utilities | `clsx` | 2.1.1 |
| Class merging | `tailwind-merge` | 3.4.0, wrapped by `cn()` in `src/lib/cn.ts` |
| Custom theme tokens | `--font-sans`, `--font-display`, `--font-mono`, `--color-ink` | `@theme` block |
| Custom utilities | `font-display`, `label-xs` | Tailwind 4 `@utility` |
| Custom CSS | hero mask (inline SVG data URI), `hero-glow` radial gradients, `flow-dash` keyframes, skeleton shimmer, thin scrollbars, reduced-motion overrides | `src/index.css` |
| Typography | Archivo (variable 62–125 width, 100–900 weight), Inter, JetBrains Mono | Google Fonts `@import` |
| Iconography | Lucide | `lucide-react` 1.89.0 (~30 icons, tree-shaken) |
| Design language | Black canvas `#000`, panel `#0c0c0d`, white type, crimson red `#ef4444` accent, Format-3 stepped hero mask | tokens/classes in CSS |

## 4. Animation & motion

| Package | Version | Usage |
|---|---|---|
| `motion` (Motion for React, formerly Framer Motion) | 15.0.2 | Page/view transitions, stagger-in cards, modal + drawer enter/exit, `layoutId` nav indicator, animated SVG chart path, toast layout animations; `prefers-reduced-motion` respected in CSS |

## 5. Data, state & API layer

| Concern | Implementation | Directory / File |
|---|---|---|
| Composition root | Thin `App.tsx` composing `AppProviders`, `AppRouter`, `AccessRequestModal` | `src/App.tsx` |
| State providers | Modular React Context providers (`ToastContext`, `NavigationContext`, `AuthContext`, `HubDataContext`) | `src/context/` |
| Configuration | Typed env vars, RBAC permission helpers, route map & tech stack inventory | `src/config/` |
| Domain types | Split by domain (`app.ts`, `auth.ts`, `metrics.ts`, `ui.ts`) with barrel export | `src/types/` |
| HTTP & services | Shared `http.ts` transport + domain clients (`apps`, `users`, `metrics`, `auth`) | `src/services/` |
| Backend base URL | `VITE_API_BASE_URL` (default `""` → same-origin behind Nginx) | `src/config/env.ts` |
| Fallback mode | Contract-identical localStorage adapter (`sth.apps`, `sth.users`, `sth.roleChanges`, `sth.favs`); `getApiMode()` → `live` \| `demo-fallback` | `src/services/http.ts`, `src/lib/storage.ts` |
| Seed / demo data | Isolated mock fixtures (15 apps, 10 users, 4 role changes, activity feed, synthetic metrics) | `src/mocks/seed.ts` |
| Routing | History API path-synced router (`/`, `/directory`, `/metrics`, `/admin/apps`, `/access`, `/sign-in`, `/access-denied`) | `src/routes/AppRouter.tsx`, `src/context/NavigationContext.tsx` |
| Auth & RBAC | Okta OIDC session + declarative `<RoleGuard>` component | `src/context/AuthContext.tsx`, `src/components/common/RoleGuard.tsx` |
| Utilities | Pure `cn`, formatting (`fmtNum`, `fmtMoney`, `normalizeSlug`), and safe storage helpers | `src/lib/` |

## 6. Standard directory structure

| Layer | Purpose | Location |
|---|---|---|
| Pages | Route-level screens (1 file per screen) | `src/pages/` (`HomePage`, `MetricsPage`, `AdminAppsPage`, `SignInPage`, `AccessDeniedPage`) |
| Features | Feature-scoped components (`DataFlowDiagram`, `TeamsPanel`, `HeroSection`, `AppCard`, `AppDetailModal`, `KpiCard`, `TracesChart`, `AppFormModal`) | `src/features/{home,directory,metrics,admin}/` |
| Layouts | Application shells (`DashboardLayout`) | `src/layouts/` |
| UI kit | Atomic reusable primitives (`Avatar`, `Badges`, `EmptyState`, `Field`, `Modal`, `PageHeader`, `Skeleton`, `ToastContainer`) | `src/components/ui/` |
| Common | Cross-cutting widgets (`RoleGuard`, `AccessRequestModal`) | `src/components/common/` |
| Hooks | Reusable hooks (`useDocumentTitle`) | `src/hooks/` |

## 7. Backend / platform contract (documented, **not in this repo**)

| Layer | Technology | Integration in client |
|---|---|---|
| API server | Node.js + **Express** | `/api/*` JSON endpoints |
| Database | **SQLite via `node:sqlite`** | apps, users, role audit |
| Reverse proxy | **Nginx** | TLS, same-origin serving, `auth_request` |
| Auth gate | **oauth2-proxy** + **Okta OIDC** | `/oauth2/start`, `/oauth2/callback`, `/oauth2/auth` probe |
| Sessions | **Redis** | opaque session cookie, `credentials: "include"` |
| Identity headers | `X-Auth-Request-User`, `-Email`, `-Groups` | groups → roles server-side |
| AI observability | **Langfuse MCP via LiteLLM** | `GET /api/metrics/langfuse?range=24h\|7d\|30d` |
| Deployment | **Docker Compose** | single-file frontend served behind existing Nginx |

### API endpoints used
```
GET    /api/apps                      session           list directory entries
POST   /api/apps                      editor/admin      create entry
PUT    /api/apps/:id                  editor/admin      update entry
DELETE /api/apps/:id                  admin             delete entry
GET    /api/users                     admin             users + roles
PATCH  /api/users/:id/role            admin             change role + reason
GET    /api/audit/role-changes        admin             audit history
GET    /api/metrics/langfuse?range=   session           Langfuse metrics via LiteLLM
GET    /oauth2/auth                   oauth2-proxy      session probe
```

## 8. Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | production | Backend origin; empty/omitted = same-origin via Nginx |
| `VITE_HERO_FLOWCHART` | optional | Hero image path; default `/images/hero-flowchart.png` |

## 9. Static assets & external resources

- `public/images/hero-flowchart.png` — expected hero diagram (slot active until the file exists; placeholder renders otherwise). `public/images/README.txt` documents it.
- Google Fonts (Archivo, Inter, JetBrains Mono) loaded over the network at runtime — the only third-party runtime request.
- No analytics, no image CDNs, no cookie/consent SDKs.

## 10. Gaps / things to know before deployment

1. **No backend in this repository** — the app runs in `demo-fallback` mode until
   `VITE_API_BASE_URL` (or same-origin Nginx) exposes the endpoints in §7.
2. **Vite is 7.3.7**, not 6; React is 19.2.6; Motion is 15.0.2; Lucide is 1.89.0.
3. **No router** — deep links (`/metrics`) are not URLs; navigation is in-memory state.
   Add React Router if bookmarkable routes are required.
4. **No test/lint tooling** configured (no Vitest/Jest/ESLint/Prettier scripts).
5. **Fonts are remote**; for air-gapped or CSP-strict deployments, self-host the font files.
6. `node:sqlite` requires Node ≥ 22 on the backend host; the frontend build is Node 20-compatible.
