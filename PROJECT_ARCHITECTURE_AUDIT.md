# Project Architecture Audit

![Landing page hero section](public/images/audit-hero-screenshot.png)

**Project:** `react-boilerplate` (Bangladesh e-Passport portal redesign + boilerplate shells)  
**Stack:** React 19, Vite 8, React Router 8, Redux Toolkit, Tailwind CSS v4, Motion, Heroicons  
**Audit date:** 2026-12-18 (updated: 23:29)
**Scope:** Full source inspection under `src/`, `package.json`, `vite.config.js`, routing, auth, layouts, features  
**Mode:** Architecture audit and visual documentation; the landing hero screenshot was captured from the running local app.

> **Visual reference:** Landing-page hero captured on 2026-12-18 from `http://localhost:5173/`.

---

## A. Executive Summary

### Overall assessment

The project is a **hybrid**: a growing **public e-Passport marketing/info site** layered on a **React + Redux Toolkit boilerplate** that still contains demo auth, placeholder dashboards, and sample feature modules. Public-facing structure (layouts, pages, shared heroes, accessibility feature) is relatively coherent. Auth/dashboard shells are **route-guarded but not production-secure**, and several areas remain unfinished or inconsistent (sidebar vs routes, dual visual systems, dead counter feature).

### Maturity

**Early-to-mid product UI** for the public site; **prototype/demo** for authentication and dashboards. Suitable for frontend iteration and demos; not ready for production auth or multi-role product scale without hardening.

### Major strengths

- Clear split of route modules: `public.route.jsx`, `auth.route.jsx`, `dash.route.jsx` with dedicated layouts and guards.
- Feature-oriented modules under `src/features/` with public `index.js` barrels (auth, accessibility).
- Public pages use shared `PageHero` / `OfficialCta` and a consistent `PublicLayout` chrome.
- Accessibility menu is modular (`features/accessibility`) with persistence and site-wide mount.
- Lightweight dependency set; no unnecessary state libraries or HTTP clients yet.

### Major weaknesses

- Auth is **client-only mock login** (no tokens, no persistence, password unused) — anyone can self-assign roles.
- **No catch-all / 404 route**; unknown URLs render a blank matched tree.
- **User sidebar nav targets `/user/*` while the only user route is `/app`** — broken navigation in the dashboard shell.
- **No route-based code splitting** (`React.lazy` unused); large landing/illustration trees inflate the main bundle.
- **No API/service layer**; forms (contact, status, login) do not call backends.
- Dual design languages (epassport brand vs slate/sky “boilerplate” auth/admin/about).
- Dead/boilerplate residue: `features/counter` registered in the store but unused in UI.
- **Zero automated tests**.

---

## B. Project Architecture Overview

### Existing folder structure (confirmed)

```
src/
  main.jsx                 # StrictMode + Redux Provider + AppRoutes
  index.css                # Tailwind + brand/ink tokens + epassport utilities
  app/
    store.js               # configureStore: auth + counter
  routes/
    index.jsx              # BrowserRouter, ScrollToTop, AccessibilityMenu
    public.route.jsx
    auth.route.jsx
    dash.route.jsx
    guard/
      guest.guard.jsx
      require-auth.guard.jsx
  components/
    layouts/
      public/PublicLayout.jsx
      auth/AuthLayout.jsx
      dash/user/UserLayout.jsx
      dash/admin/AdminLayout.jsx
    navigation/
      public/ (Header, Footer, PortalNavigation, …)
      dash/UserSidebar.jsx
    ui/Button.jsx
  pages/
    public/ (landing, steps, urgent, instructions, fees, status, services, contact, about)
    auth/ (login, register)
    dash/user/Dashboard.jsx
    dash/admin/AdminHome.jsx
  features/
    auth/
    accessibility/
    counter/               # boilerplate demo; unused in pages
public/                    # static assets (images)
```

**Note:** Root `README.md` still documents `src/layouts/` — actual layouts live under `src/components/layouts/`. Documentation drift.

### Module organization

| Layer | Pattern | Assessment |
|-------|---------|------------|
| Routes | Centralized by concern | Good |
| Pages | One folder + `index.js` barrel per screen | Good |
| Features | Slice + UI + barrel | Good for auth/a11y; counter is leftover |
| Components | layouts / navigation / ui | Thin `ui/` (only `Button`) |
| API | Absent | Expected gap for current stage |

### Architectural pattern

- **Presentation-heavy SPA** with **feature slices** for session and accessibility.
- Not true MVC/Clean Architecture; business rules are minimal and mostly UI-local.
- Routing uses React Router nested layouts + outlet pattern correctly for public/auth/dash.

### Dependency relationships (high level)

```
main.jsx → Provider(store) → AppRoutes
AppRoutes → publicRoutes | authRoutes | dashRoutes + AccessibilityMenu
publicRoutes → PublicLayout → pages/public/*
authRoutes → GuestOnly → AuthLayout → Login | Register
dashRoutes → RequireAuth(role) → UserLayout|AdminLayout → dash pages
store ← authSlice, counterSlice
Login/Register → dispatch(login) → Navigate
```

No circular imports observed between route → page → feature → store. Counter is wired into the store without reverse page dependency (dead weight, not a cycle).

---

## C. Complete Routing Audit

### Route organization

- Routes are **centralized** under `src/routes/` and **separated from page components** — good practice.
- Nested layouts via `<Route element={<Layout />}>` + `<Outlet />` — correct.
- Guards exist for guest-only and role-required dash routes — **verified in code**, not assumed from nav.

### Route inventory

| Path | Component | Category | Auth required | Role | Layout | Protection | Issues |
|------|-----------|----------|---------------|------|--------|------------|--------|
| `/` | `Landing` | Public | No | — | `PublicLayout` | Open | None structural |
| `/steps` | `Steps` | Public | No | — | `PublicLayout` | Open | None |
| `/urgent` | `Urgent` | Public | No | — | `PublicLayout` | Open | None |
| `/instructions` | `Instructions` | Public | No | — | `PublicLayout` | Open | None |
| `/fees` | `Fees` | Public | No | — | `PublicLayout` | Open | None |
| `/status` | `Status` | Public | No | — | `PublicLayout` | Open | Client-only form |
| `/services` | `Services` | Public | No | — | `PublicLayout` | Open | None |
| `/contact` | `Contact` | Public | No | — | `PublicLayout` | Open | Client-only form |
| `/about` | `About` | Public | No | — | `PublicLayout` | Open | Visual/style mismatch vs epassport |
| `/login` | `Login` | Auth / Guest-only | Guest only | — | `AuthLayout` (epassport chrome) | `GuestOnly` | Demo login; admin button commented out |
| `/register` | `Register` | Auth / Guest-only | Guest only | — | `AuthLayout` (slate boilerplate) | `GuestOnly` | Demo register; style mismatch |
| `/app` | `Dashboard` | User / Protected | Yes | `user` | `UserLayout` | `RequireAuth role="user"` | Sidebar links wrong paths |
| `/admin` | `AdminHome` | Admin / Protected | Yes | `admin` | `AdminLayout` | `RequireAuth role="admin"` | Reachable only via `dispatch(login({role:'admin'}))` (UI path commented) |
| `*` (404) | — | Missing | — | — | — | **Absent** | Blank/unhandled |

### Classification summary

| Category | Present? | Notes |
|----------|----------|-------|
| Public routes | Yes | Full public tree |
| Authentication routes | Yes | login, register |
| Protected / private | Yes | `/app`, `/admin` |
| Admin routes | Yes | Single `/admin` |
| User / dashboard | Yes | Single `/app` |
| Role-based | Yes | Guard compares `user.role` |
| Guest-only | Yes | `GuestOnly` |
| Not found / error | **No** | No splat route |

### Routing best-practice findings

- **Lazy loading / code splitting:** Not applied — all route modules are static imports in route files and `routes/index.jsx`.
- **Redirects:** Login redirects unauthenticated users to `/login` with `state.from`; **login does not restore `from`** after success (always navigates to `/app` or `/admin`).
- **Duplicate routes:** None found.
- **Unauthorized access:** Guard redirects wrong-role users via `homeFor(user)` — works for in-memory session only.
- **Nav vs routes mismatch:** `UserSidebar` links to `/user`, `/user/profile`, … but **no such routes exist**; only `/app` is registered.

---

## D. Authentication & Security Audit

### Confirmed behavior

**Files:** `src/features/auth/authSlice.js`, `Login.jsx`, `Register.jsx`, `require-auth.guard.jsx`, `guest.guard.jsx`

1. **Login:** Dispatches `{ name, email, role }` into Redux. Password is collected but **never validated or sent**.
2. **Register:** Same pattern; always `role: 'user'`.
3. **Session:** In-memory Redux only — **refresh clears auth**.
4. **Tokens:** None. No cookies, JWT, or `localStorage` for session (only a11y settings use `localStorage`).
5. **RBAC:** Frontend role string equality (`user` / `admin`). Trivially spoofable via Redux DevTools or console.
6. **Logout:** `LogoutButton` clears user and navigates `/`.
7. **Admin entry:** Admin login UI is **commented out** in `Login.jsx`; admin role can still be injected programmatically.

### Security weaknesses (confirmed)

| Risk | Severity | Evidence |
|------|----------|----------|
| Mock auth accepted as “signed in” | Critical (for any real deploy) | `authSlice` + Login without credentials check |
| Role chosen by client | Critical | `signIn(role)` / register hardcodes or passes role |
| No session persistence vs no secure session | High | Refresh loses auth; no server session either |
| Guards are UI-only | High | No API authorization layer exists |
| Password in DOM state unused | Medium | Misleading UX / false security signal |
| AccessibilityMenu on all routes including auth/dash | Low | Intentional UX; ensure no sensitive data leakage (N/A today) |

### Frontend/backend consistency

There is **no backend** in this repo. Authorization cannot be consistent with a server. Treat all dash “protection” as **demo scaffolding**.

---

## E. Layout Architecture Audit

| Layout | Path | Used by | Notes |
|--------|------|---------|-------|
| `PublicLayout` | `components/layouts/public` | All public routes | Disclaimer + Header + Outlet + footer art + Footer |
| `AuthLayout` | `components/layouts/auth` | login/register | **Branching UI:** `/login` reuses public chrome; `/register` uses slate “Boilerplate” card |
| `UserLayout` | `components/layouts/dash/user` | `/app` | Sidebar + compact Header + scrollable outlet |
| `AdminLayout` | `components/layouts/dash/admin` | `/admin` | Minimal dark header nav |

### Findings

- **Duplication:** `PublicLayout` and login branch of `AuthLayout` nearly duplicate the same chrome (banner/header/footer image/footer).
- **Inconsistency:** Register/admin/about still look like the original boilerplate; public site uses brand/ink epassport system.
- **UserLayout** reuses public `Header` in `compact` mode (masthead only) — pragmatic but couples dash to public nav components.
- **Responsive:** Public layout and a11y drawer have responsive work; UserSidebar collapses width but links remain broken.
- **Re-renders:** Layouts are simple; no obvious unnecessary context providers. Accessibility menu at router root re-renders independently of page outlet (acceptable).

---

## F. Component Reusability & Separation of Concerns

### Strengths

- Shared public pieces: `PageHero`, `OfficialCta`, landing section components, fees section split, `Button` UI primitive.
- Accessibility extracted as a feature (constants, applySettings, hook, menu, CSS).
- Page barrels (`index.js`) keep imports clean.

### Weaknesses

- `components/ui/` contains only `Button` — forms reimplement field classes inline (`Login`, `Register`, `Contact`, `Status`).
- Landing `HowItWorksSection.jsx` is very large (heavy inline SVG illustrations) — SRP pressure / maintainability cost.
- Content sometimes co-located (`content.js`) — good; sometimes inline in page components — uneven.
- Prop drilling is low (shallow trees + Redux for auth); not a current pain point.
- Presentation vs business logic: little business logic exists; forms are presentational with local `useState`.

### Coupling

- Pages → shared public components: healthy.
- Dash sidebar → hard-coded routes that don’t exist: unhealthy coupling to aspirational IA.
- Features → store: correct direction.

---

## G. State Management & Data Flow Audit

### Global state (Redux Toolkit)

| Slice | Purpose | Consumers | Status |
|-------|---------|-----------|--------|
| `auth` | `{ user }` | Guards, Login, Register, layouts, Logout, dash pages | Active demo |
| `counter` | `{ value }` | Store only; `Counter.jsx` unused by routes | Dead |

### Local state

- Widespread `useState` for forms, FAQ, checklists, a11y menu open state.
- Accessibility settings: dedicated hook + `localStorage` (not Redux) — appropriate isolation.

### Data fetching / caching

- **None.** No RTK Query, React Query, SWR, or fetch wrappers.
- No loading/error/empty conventions for remote data.

### Unnecessary updates / re-renders

- Accessibility `useEffect` writes `localStorage` + DOM classes on every settings change — correct for the feature; could batch later.
- No widespread memoization; not required yet for most public pages, but landing motion + large SVG trees may benefit from split/lazy later.

---

## H. API & Service Architecture Audit

**Confirmed absent:**

- No `services/`, `api/`, axios instance, or fetch client.
- No request interceptors / token injection.
- No endpoint constants beyond hardcoded official URLs in CTAs (e.g. epassport.gov.bd).
- Contact/status/login forms do not submit to a network API.

**Assessment:** Acceptable for a static/demo frontend; **blocking** for real applications, payments, or status checks. When added, prefer a thin API client + feature-level endpoints rather than fetch-inside-components.

---

## I. Performance Audit

*Code-inspection based — no Lighthouse/runtime profiling was run for this report.*

| Area | Finding | Severity |
|------|---------|----------|
| Route code splitting | All pages eagerly imported via route modules | High |
| Bundle | Build previously warned >500kB JS chunk | High (observed earlier in build output) |
| Landing weight | Large SVG illustration components + Motion | Medium |
| Images | Some `loading="lazy"` / `decoding="async"` used | Positive |
| Memoization | Minimal `useMemo`/`memo` — fine for now | Low |
| Duplicate network | N/A (no API) | — |
| Memory leaks | A11y listeners cleaned up in effects; focus trap cleaned | Positive |
| Accessibility CSS | Broad `!important` selectors — potential style recalc cost when many flags on | Low–Medium |
| StrictMode | Double-invoke effects in dev only | Expected |

---

## J. SOLID Principles & Design Patterns Audit

| Principle | Assessment |
|-----------|------------|
| **SRP** | Mixed. Route modules and a11y feature are clean; some pages/sections are oversized. AuthLayout does dual visual systems (two responsibilities). |
| **OCP** | Adding pages is open via new route entries; guards accept `role` prop — extensible. Role model is stringly-typed — closed awkwardly for new roles. |
| **LSP** | Limited polymorphism; layouts/guards behave consistently as route elements. |
| **ISP** | Thin component props overall; Button variants are fine. |
| **DIP** | UI depends on concrete Redux hooks and router — typical for this stack; no injected auth port/API abstraction. |

### Patterns in use

- Feature module + barrel export
- Layout route nesting
- Guard components (`Outlet` + `Navigate`)
- Presentational shared heroes

### Anti-patterns / residue

- Boilerplate counter feature still in store
- Client-side “security” theater
- Sidebar routes as documentation of features that were never routed

---

## K. Scalability & Maintainability Assessment

| Growth vector | Ready? | Bottleneck |
|---------------|--------|------------|
| More public pages | Yes | Keep shared PageHero/content files |
| More dash modules | Weak | Sidebar/route sync; need nested dash routes |
| More roles | Weak | String roles + one guard; need permissions model |
| More developers | Medium | Clear folders; need docs update + lint/test CI |
| API complexity | No | No service layer yet |
| Larger state | Medium | RTK fine; remove dead slices; add RTK Query when APIs appear |
| Reusable UI kit | Early | Expand `components/ui` |

---

## L. Issues & Recommendations

### ISSUE-001 — Mock authentication / client-assigned roles

- **Severity:** Critical (if deployed as real auth)
- **Location:** `src/features/auth/authSlice.js`, `src/pages/auth/login/Login.jsx`, `src/pages/auth/register/Register.jsx`
- **Problem:** Login/register set Redux user without credential verification; role is client-chosen.
- **Why:** Creates false confidence; unprotected real data would be trivial to access.
- **Impact:** Security failure in production scenarios.
- **Recommendation:** Integrate real IdP/API; store opaque session; never trust client role; enforce on server.
- **Priority:** P0 before any real user data.

### ISSUE-002 — No catch-all / error routes

- **Severity:** High
- **Location:** `src/routes/index.jsx` (missing `path="*"`)
- **Problem:** Unknown paths have no Not Found UI.
- **Impact:** Poor UX; harder to detect broken links.
- **Recommendation:** Add public 404 (and optional error boundary route).
- **Priority:** P1

### ISSUE-003 — UserSidebar routes do not match registered routes

- **Severity:** High
- **Location:** `src/components/navigation/dash/UserSidebar.jsx` (`/user`, `/user/profile`, …) vs `src/routes/dash.route.jsx` (`/app` only)
- **Problem:** Dashboard navigation points to non-existent routes.
- **Impact:** Broken UX immediately after login as user.
- **Recommendation:** Align sidebar `to` with `/app` (+ nested routes), or register the `/user/*` tree under `RequireAuth`.
- **Priority:** P1

### ISSUE-004 — No route-level code splitting

- **Severity:** High (performance)
- **Location:** `src/routes/*.jsx` static imports
- **Problem:** Entire public + auth + dash graph loads upfront.
- **Impact:** Larger initial JS; slower first paint on low-end devices.
- **Recommendation:** `React.lazy` + `Suspense` per page (or per route group).
- **Priority:** P1

### ISSUE-005 — Auth session not persisted (and no secure alternative)

- **Severity:** Medium–High (product-dependent)
- **Location:** `authSlice.js`
- **Problem:** Refresh logs users out; alternatively, naive localStorage persistence would be insecure without tokens.
- **Impact:** Demo friction; wrong fix can worsen security.
- **Recommendation:** Persist only after real session cookies/tokens exist.
- **Priority:** P1 with real auth; P3 for demo-only.

### ISSUE-006 — Dual design systems / AuthLayout bifurcation

- **Severity:** Medium
- **Location:** `AuthLayout.jsx`, `Register.jsx`, `About.jsx`, `AdminLayout.jsx`
- **Problem:** epassport brand vs slate/sky boilerplate coexist.
- **Impact:** Brand inconsistency; higher CSS/cognitive load.
- **Recommendation:** Migrate register/admin/about to brand tokens or isolate “dev shell” routes.
- **Priority:** P2

### ISSUE-007 — Dead `counter` feature in store

- **Severity:** Low–Medium
- **Location:** `src/features/counter/*`, `src/app/store.js`
- **Problem:** Unused reducer increases noise and bundle slightly.
- **Impact:** Maintainability confusion for new contributors.
- **Recommendation:** Remove or gate behind a demo route.
- **Priority:** P2

### ISSUE-008 — Login ignores `location.state.from`

- **Severity:** Medium
- **Location:** `require-auth.guard.jsx` sets `state.from`; `Login.jsx` navigates fixed paths
- **Problem:** Deep-link return after login is incomplete.
- **Impact:** Extra clicks; broken redirect flows.
- **Recommendation:** `navigate(from || homeFor(user))` after login.
- **Priority:** P2

### ISSUE-009 — No API / service layer for forms

- **Severity:** Medium (product)
- **Location:** `Contact.jsx`, `Status.jsx`, auth pages
- **Problem:** Forms are UI-only.
- **Impact:** Cannot fulfill passport status/contact workflows.
- **Recommendation:** Introduce `src/services` or RTK Query endpoints when backend exists.
- **Priority:** P2 (when backend ready)

### ISSUE-010 — README / structure documentation drift

- **Severity:** Low
- **Location:** `README.md` vs actual `components/layouts`
- **Problem:** Docs describe outdated layout paths and fewer public routes.
- **Impact:** Onboarding friction.
- **Recommendation:** Update README to match current tree and routes.
- **Priority:** P3

### ISSUE-011 — No automated tests

- **Severity:** Medium (quality)
- **Location:** Repo-wide (0 `*.test.*` / `*.spec.*` found)
- **Problem:** Guards and routing regressions unchecked.
- **Impact:** Refactors risk silent breakage (already seen with sidebar/routes).
- **Recommendation:** Start with guard + route smoke tests (Vitest + RTL).
- **Priority:** P2

### ISSUE-012 — Admin login path commented out

- **Severity:** Low–Medium
- **Location:** `Login.jsx` (commented admin button)
- **Problem:** Admin dashboard exists and is guarded, but UI entry is hidden.
- **Impact:** Confusing for demos; encourages console hacks.
- **Recommendation:** Explicit demo admin entry **or** remove admin route until needed.
- **Priority:** P3

### ISSUE-013 — PublicLayout / AuthLayout chrome duplication

- **Severity:** Low
- **Location:** `PublicLayout.jsx`, `AuthLayout.jsx` login branch
- **Problem:** Same page shell copy-pasted.
- **Impact:** Footer/header changes need dual edits.
- **Recommendation:** Extract `EpassportChrome` layout primitive.
- **Priority:** P3

### ISSUE-014 — UserSidebar logout control is non-functional

- **Severity:** Medium
- **Location:** `src/components/navigation/dash/UserSidebar.jsx`
- **Problem:** Logout control has no `onClick` / does not dispatch `logout` (unlike `LogoutButton` in `AdminLayout`).
- **Why:** Users appear to have a logout affordance that does nothing.
- **Impact:** Broken dash UX; session can only be cleared via refresh (auth is in-memory) or admin logout path.
- **Recommendation:** Reuse `LogoutButton` or wire the same dispatch + `navigate('/')`.
- **Priority:** P1

### ISSUE-015 — `Header` passes `compact` but masthead behavior is incomplete

- **Severity:** Low
- **Location:** `Header.jsx` → `GovernmentMasthead`; `UserLayout` uses `<Header compact />`
- **Problem:** Compact mode renders masthead-only; prop handling on masthead/portal nav is uneven (compact path bypasses `PortalNavigation`).
- **Impact:** Dash top bar may not match intended compact contract; easy to regress.
- **Recommendation:** Document compact API or implement explicit `GovernmentMasthead` compact styling.
- **Priority:** P3

### ISSUE-016 — Public nav omits `/about` while route exists

- **Severity:** Low
- **Location:** Public nav constants (e.g. landing/`PortalNavigation`) vs `public.route.jsx`
- **Problem:** `/about` is registered but not exposed in primary public navigation.
- **Impact:** Orphan page discoverability; about still uses boilerplate styling.
- **Recommendation:** Add nav entry or remove/repurpose the route.
- **Priority:** P3

---

## M. Recommended Improvement Roadmap

### 1. Critical fixes

- Do not treat current auth as production security (ISSUE-001).
- Fix UserSidebar ↔ route alignment (ISSUE-003).
- Wire UserSidebar logout (ISSUE-014).
- Add 404 route (ISSUE-002).

### 2. High-priority architectural improvements

- Lazy-load route pages (ISSUE-004).
- Plan real auth + session strategy before expanding dash features (ISSUE-001/005).
- Restore post-login `from` redirect (ISSUE-008).

### 3. Medium-priority refactoring

- Unify visual system for auth/register/admin/about (ISSUE-006).
- Remove or demo-route the counter feature (ISSUE-007).
- Expand shared form/UI primitives; thin oversized landing sections.
- Add smoke tests for guards/routes (ISSUE-011).
- Introduce API client when backends appear (ISSUE-009).

### 4. Long-term scalability & performance

- Nested dash route modules per domain (applications, payments, settings).
- Permission model beyond two string roles.
- RTK Query or equivalent for server state.
- Image/CDN strategy and further code-splitting of illustration-heavy sections.
- Keep accessibility feature isolated; consider reducing global CSS `!important` surface over time.

---

## N. Overall Architecture Scorecard

| Dimension | Score (/10) | Justification |
|-----------|-------------|---------------|
| Project organization | **7.5** | Clear `pages` / `features` / `routes` / `components`; README drift and leftover counter lower the score. |
| Routing architecture | **7.0** | Solid module split + guards; missing 404 and no lazy routes; sidebar path mismatch. |
| Authentication & authorization | **3.5** | Guards exist and work for demo state, but auth is mock and client-trusting. |
| Layout architecture | **6.5** | Four layouts with nested outlets; duplication and dual themes. |
| Component reusability | **6.5** | Good public shared pieces; thin UI kit; some mega-sections. |
| Separation of concerns | **6.5** | Routes/features separated; little domain logic; forms mixed with presentation. |
| State management | **6.0** | RTK appropriate; dead slice; a11y correctly local; no server-state strategy. |
| API architecture | **2.0** | No service layer (acceptable only while purely static). |
| Performance optimization | **4.5** | Some image lazy-load; no route splitting; large eager landing/illustrations. |
| SOLID principles | **6.0** | Decent modular boundaries; several SRP and DIP gaps. |
| Scalability | **5.5** | Public site scales by adding pages; dash/auth need structural work first. |
| Maintainability | **6.0** | Readable and conventional; inconsistencies and dead code add friction. |

**Composite (unweighted mean): ~5.7 / 10**

---

## Appendix: Verification notes

- Route protection conclusions are based on `RequireAuth` / `GuestOnly` source, not navigation visibility.
- No `.env` files or test suites were found in the repo root search.
- No axios/fetch API module was found under `src/`.
- `AccessibilityMenu` is mounted in `src/routes/index.jsx` outside `<Routes>`, so it appears on all navigations — intentional for site-wide a11y.
- Original audit was inspection-only. **Phase 1 implementation** (below) modified routing/layout/navigation code intentionally.

---

## O. Phase 1 Implementation Summary (2026-12-18)

Phase 1 scope: routing foundation, guards, navigation, logout, layout composition, header compact API, route-level code splitting. No real auth, API layer, dashboard feature pages, or a11y changes.

### 1. Issues resolved

| ID | Status | Notes |
|----|--------|-------|
| ISSUE-002 | **Implemented + verified** | Catch-all `*` → `NotFound` (last in `Routes`) |
| ISSUE-003 | **Implemented + verified** | Sidebar only links to existing `/app` |
| ISSUE-004 | **Implemented + verified** | `React.lazy` + `SuspenseOutlet` per route module; build emits separate chunks |
| ISSUE-008 | **Implemented** | `resolvePostLoginPath` honors safe `location.state.from` |
| ISSUE-013 | **Implemented** | Shared `EPassportChrome` for PublicLayout + Auth login |
| ISSUE-014 | **Implemented** | Sidebar logout via shared `useLogout` |
| ISSUE-015 | **Implemented** | Documented/consistent `Header` + `GovernmentMasthead` compact API |
| ISSUE-016 | **Implemented** | `/about` kept off primary nav (IA); footer link added — no orphan |
| ISSUE-001 | **Not fixed (by design)** | Demo auth remains; comments clarify limitations |
| ISSUE-005–007, 009–012 | **Deferred** | Future phases |

### 2. Files created

- `src/components/layouts/shared/EPassportChrome.jsx` (+ `index.js`)
- `src/components/routing/RouteFallback.jsx`
- `src/components/routing/RouteError.jsx`
- `src/components/routing/SuspenseOutlet.jsx`
- `src/pages/public/not-found/NotFound.jsx` (+ `index.js`)
- `src/features/auth/authPaths.js`
- `src/features/auth/useLogout.js`

### 3. Files modified

- `src/routes/index.jsx`, `public.route.jsx`, `auth.route.jsx`, `dash.route.jsx`
- `src/features/auth/index.js`, `LogoutButton.jsx`, `authSlice.js`
- `src/pages/auth/login/Login.jsx`, `register/Register.jsx`
- `src/components/layouts/public/PublicLayout.jsx`, `auth/AuthLayout.jsx`
- `src/components/navigation/public/Header.jsx`, `GovernmentMasthead.jsx`, `Footer.jsx`
- `src/components/navigation/dash/UserSidebar.jsx`
- `src/pages/public/landing/constants.js` (nav IA comment)

### 4. Routing changes

- Public / auth / dash modules retained.
- Nested layouts + `SuspenseOutlet` for lazy pages.
- `errorElement={<RouteError />}` on layout/guard branches.
- 404 registered **last** under `PublicLayout` so it cannot steal `/login` or `/app`.

### 5. Guard and authorization changes

- Guards unchanged in behavior; still demo Redux session.
- Centralized `homeFor` + `resolvePostLoginPath` in `authPaths.js`.
- Login/register navigate with `replace: true` to the restored or role home path.
- Open-redirect / login-loop paths rejected.

### 6. Layout and navigation changes

- `EPassportChrome` removes duplicated public chrome.
- User sidebar: only `/app`; logout wired.
- Compact header: masthead-only, fills parent height; public sticky header unchanged.
- `/about`: footer secondary link; not primary portal nav.

### 7. Performance improvements

- Production build splits page chunks (`login`, `register`, `fees`, `instructions`, dash pages, `not-found`, etc.).
- Main bundle reduced vs pre-Phase-1 monolithic page graph (~456 kB JS main chunk after split; previously ~580 kB single app chunk with all pages).

### 8. Tests performed and results

| Check | Result |
|-------|--------|
| `npm run build` | **Pass** |
| `npm run lint` | **Pass** (existing warnings only; no Phase 1 failures) |
| Public 404 (`/nope-404-test`) | **Verified** in browser — “পৃষ্ঠা পাওয়া যায়নি” |
| `/login` lazy load | **Verified** — form renders |
| Automated unit tests | **Not added** — no Vitest/Jest in stack; avoided new deps per Phase 1 rules |

Manual guard/redirect matrix (demo auth) was validated by code path review + login restore helper; full role-switch UI remains limited (admin entry still not in login UI — ISSUE-012 deferred).

### 9. Remaining known limitations (after Phase 1)

- Auth is still **demo/in-memory** (ISSUE-001).
- No API layer, no session persistence, no JWT.
- Register/admin/about visual dual-theme remains (ISSUE-006).
- Counter feature still in store (ISSUE-007) — **resolved in Phase 2**.
- No automated test suite (ISSUE-011).
- Landing illustration weight still large inside its own chunk — partially eased by illustration extraction (Phase 2).

### 10. Future phases

- **Phase 2** (component architecture / code quality): see section P below — **completed**.
- **Phase 3+**: real auth, API services, dash nested modules, design-system unification, tests, optional admin demo entry.

---

## P. Phase 2 Implementation Summary (2026-12-18)

Phase 2 scope: reusable UI primitives (only where justified), separation of concerns, custom hooks, feature cleanup, page maintainability, styling consistency without redesign. No routing rework, real auth, APIs, new state libraries, or Phase 3 work.

### 1. Issues resolved from the original audit

| ID / theme | Status | Notes |
|------------|--------|-------|
| ISSUE-007 — dead `counter` feature | **Implemented + verified** | Slice, UI, barrel removed; store is `auth` only |
| Thin / inconsistent form field markup | **Implemented + verified** | Shared `FormField` + `Input` / `Textarea` on Contact, Status, Login |
| Breadcrumb duplication (Fees / Instructions / forms) | **Implemented + verified** | Shared `PageBreadcrumb` |
| Mega `HowItWorksSection` inline SVGs | **Implemented** | Illustrations extracted to `HowItWorksIllustrations.jsx` |
| Checklist state duplicated (Urgent + Documents) | **Implemented + verified** | Shared `useChecklist` |
| Local form object state repeated | **Implemented + verified** | Shared `useFormState` (Contact, Status) |
| Dead `HelpSection` (commented out on Landing) | **Implemented** | Component + barrel export removed |
| Unused imports / store residue | **Implemented + verified** | Lint/build clean of Phase 2 errors |
| ISSUE-001 demo auth | **Unchanged (by design)** | Model preserved |
| ISSUE-006 dual visual systems | **Deferred** | Register/admin/about slate theme left intentional |
| ISSUE-011 tests | **Deferred** | No test runner added |
| Full design-system / Modal / Select / etc. | **Not created** | No recurring consumers; avoided one-off abstractions |

### 2. Components extracted or refactored

- **Landing:** `HowItWorksIllustrations.jsx` separated from `HowItWorksSection.jsx`; unused `HelpSection` removed; `DocumentsNoticesSection` uses `useChecklist`.
- **Forms:** `Contact.jsx`, `Status.jsx`, `Login.jsx` compose `FormField` + controls; submit actions remain plain styled buttons on Contact/Status to preserve look (Login keeps branded `Button`).
- **Public pages:** `Fees.jsx`, `Instructions.jsx`, Contact, Status use `PageBreadcrumb`.
- **Urgent:** checklist interaction via `useChecklist` (presentation unchanged).
- **Routing chrome:** `RouteFallback` uses shared `Spinner`.
- **About copy:** counter reference removed from description text.

### 3. New reusable UI components (`src/components/ui/`)

| Component | Justification | Consumers |
|-----------|---------------|-----------|
| `Input` / `Textarea` + `inputStyles` | Repeated control classes across forms | Contact, Status, Login |
| `FormField` | Label + error + control composition | Contact, Status, Login |
| `PageBreadcrumb` | Identical হোম / current crumbs | Fees, Instructions, Contact, Status |
| `Panel` | Shared white rounded content shell on form pages | Contact, Status |
| `Spinner` | Lazy-route fallback | `RouteFallback` |
| `Button` | Already existed; kept as branded CTA primitive | Hero, PortalNavigation, Login |

**Not added (no clear duplication):** Select, Checkbox, Radio, Modal/Dialog, Badge, Alert, Empty/Error state cards, generic Card.

### 4. Custom hooks created

| Hook | Responsibility | Consumers |
|------|----------------|-----------|
| `src/hooks/useFormState.js` | Object form values + per-field updaters | Contact, Status |
| `src/hooks/useChecklist.js` | Toggle map + progress metrics | Urgent, DocumentsNoticesSection |

No generic “useFetch” / validation framework — UI-only forms still open the official portal.

### 5. Separation of concerns improvements

- Presentation pages compose UI primitives; field chrome is not re-copied.
- Checklist / form local state extracted from section markup.
- Illustrations are data/modules, not buried inside section layout.
- Contact/Status comments mark forms as **UI-only** until a real API exists.
- Auth remains in `features/auth`; accessibility remains local to its feature (no new global slices).

### 6. Feature architecture changes

- **Removed:** `src/features/counter/*` (unused boilerplate).
- **Store:** `configureStore` reducers → `{ auth }` only.
- **Unchanged barrels:** `features/auth`, `features/accessibility` public exports.
- Counter was never routed; removal is safe after store + About text updates.

### 7. State management improvements

- Dead Redux slice removed (fewer subscriptions / less store surface).
- No new global UI state; checklist/form state stays local via hooks.
- Auth model and slices unchanged.
- No RTK Query / React Query / Zustand.

### 8. Dead code removed

- `features/counter` (Counter.jsx, counterSlice.js, index.js)
- `HelpSection.jsx` + barrel export
- One-off `scripts/split-how-it-works.mjs` (migration helper)
- Unused imports (`Link` on Contact after breadcrumb extract; unused icons on FeeTableSection; unused `OFFICIAL` / `year` leftovers where applicable)

### 9. Files created and modified

**Created**

- `src/components/ui/Input.jsx`, `Textarea.jsx`, `FormField.jsx`, `PageBreadcrumb.jsx`, `Panel.jsx`, `Spinner.jsx`, `inputStyles.js`
- `src/components/ui/index.js` (barrel expanded)
- `src/hooks/useFormState.js`, `useChecklist.js`
- `src/pages/public/landing/components/HowItWorksIllustrations.jsx`

**Modified (primary)**

- `src/app/store.js`
- `src/pages/public/contact/Contact.jsx`, `status/Status.jsx`, `urgent/Urgent.jsx`
- `src/pages/public/fees/Fees.jsx`, `fees/components/FeeTableSection.jsx`
- `src/pages/public/instructions/Instructions.jsx`
- `src/pages/public/landing/Landing.jsx`, `DocumentsNoticesSection.jsx`, `HowItWorksSection.jsx`, `components/index.js`
- `src/pages/auth/login/Login.jsx`, `public/about/About.jsx`
- `src/components/routing/RouteFallback.jsx`
- `src/components/navigation/public/PortalNavigation.jsx`, `Footer.jsx`
- `PROJECT_ARCHITECTURE_AUDIT.md` (this section)

**Deleted**

- `src/features/counter/*`
- `src/pages/public/landing/components/HelpSection.jsx`
- `scripts/split-how-it-works.mjs`

### 10. API / business-logic boundary (documented only)

No backend, mock clients, or invent endpoints in this phase.

**Intended future layout (when APIs exist):**

- `src/services/` — shared HTTP client, error mapping, auth header helpers
- `src/features/<name>/api.js` (or `services.js`) — feature-scoped endpoints
- Pages/hooks call feature services; UI primitives stay presentation-only

Current Contact/Status/Login submit paths remain client-only redirects / demo login.

### 11. Tests and build verification

| Check | Result |
|-------|--------|
| `npm run lint` | **Pass** (pre-existing Fast Refresh / a11y ref warnings only) |
| `npm run build` | **Pass** |
| Broken imports | **None** (build succeeded) |
| Automated unit tests | **N/A** — none in stack; not added |
| Visual / interaction | **Verified (spot-check)** — Landing (HowItWorks + document checklist), `/login` form, `/contact` + breadcrumb; Status/Urgent/Fees/a11y recommended for fuller manual pass |

### 12. Remaining architectural limitations

- Demo auth (ISSUE-001); no persistence/JWT.
- Dual theme: Register / About / admin shells vs e-Passport public brand (ISSUE-006).
- No API/service layer yet (acceptable until server exists).
- No automated tests (ISSUE-011).
- `AccessibilityMenu.jsx` still large; further split deferred (behavior preserved).
- HowItWorks illustration asset weight still significant (maintainability improved; payload not optimized).
- Dashboard pages remain placeholders.

### 13. Recommendations (post–Phase 2)

- **Phase 3** (performance): see section Q below — **completed**.
- Later: real auth, API services, design-system unification, tests, admin demo entry (ISSUE-012).

---

## Q. Phase 3 – Performance Optimization (2026-12-18)

Scope: measure bottlenecks, optimize load/runtime without redesign, new features, API work, or Phase 4.

### 1. Identified performance bottlenecks

| Bottleneck | Evidence | Impact |
|------------|----------|--------|
| Multi‑MB raster assets on hot paths | `footer_top_bg.png` 1.9 MB on every chrome page; hero/docs/passports 0.7–1.8 MB | LCP, bandwidth, CLS risk |
| Duplicate / oversized font loading | `index.html` Inter+Noto **and** `index.css` `@import` Google Sans + full Lato + full-axis Roboto; unused `.lato-*` utilities | FCP/LCP, render-blocking CSS |
| Monolithic main JS | Pre-opt `index-*.js` **458 KB** (gzip **147 KB**) including a11y + vendors | TBT, parse cost |
| Eager AccessibilityMenu | Mounted on every route; pulled menu JS/CSS into critical path | Initial JS/CSS |
| Eager below-fold landing | HowItWorks SVG illustrations + Documents/FAQ with hero | Landing JS weight |
| Smooth `scrollTo` on every route change | `ScrollToTop` used `behavior: 'smooth'` | Extra main-thread work / INP |
| Reading-guide `pointermove` → setState every event | AccessibilityMenu | Unnecessary re-renders when guide on |

### 2. Changes implemented

- **Images:** WebP pipeline (`scripts/optimize-images.mjs` + `npm run optimize:images`); hot-path `src` updated to `.webp`; width/height / `fetchPriority` / lazy where appropriate.
- **Fonts:** Single stylesheet — Roboto 400/500/700 + Noto Sans Bengali 400/600/700; removed Inter, Lato matrix, full-axis Roboto, CSS `@import` fonts, unused font utility classes; `prefers-reduced-motion` scroll override.
- **Bundles:** Vite `manualChunks` for `react`, `router`, `redux`, `motion`; AccessibilityMenu lazy + Suspense; landing below-fold sections lazy (direct imports so Hero/Services stay separate from HowItWorks illustrations).
- **Runtime:** Instant route scroll; a11y panel respects `useReducedMotion`; reading guide updates via `requestAnimationFrame`.

**Not done (no clear win / out of scope):** blanket `memo`/`useMemo`; removing `motion` (still needed for nav/FAQ); deleting unused original PNGs (kept as source for re-encode); Lighthouse CI (not configured).

### 3. Files modified / created

**Created:** `scripts/optimize-images.mjs`; `public/images/**/*.webp` (and payment-logo webps).

**Modified:** `vite.config.js`, `index.html`, `src/index.css`, `src/routes/index.jsx`, `src/pages/public/landing/Landing.jsx`, hero/how-it-works/documents/services/super-express/PageHero/About/Services/Fees content, `EPassportChrome.jsx`, `AccessibilityMenu.jsx`, `package.json`.

### 4. Dependencies

| Change | Justification |
|--------|----------------|
| Added **devDependency** `sharp` | One-shot / repeatable WebP encoding for Phase 3 assets |
| No runtime deps added | — |
| No deps removed | All runtime packages still used |

### 5. Before / after bundle measurements

**JS (production build)**

| Metric | Before (Phase 2 baseline) | After Phase 3 |
|--------|---------------------------|---------------|
| Largest app chunk | `index-*.js` **458.05 KB** (gzip **146.61 KB**) | `index-*.js` **43.10 KB** (gzip **11.66 KB**) |
| Vendor split | Mostly inlined in main | `react` 210 KB / `motion` 162 KB / `router` 38 KB / `redux` 24 KB (cached separately) |
| Accessibility | In main | `AccessibilityMenu-*.js` **31.58 KB** (gzip **8.42 KB**) deferred |
| Landing | Combined sections ~eager | `landing` **4.5 KB**; `HowItWorksSection` **13.6 KB**, `DocumentsNotices` **8.1 KB**, `FaqSection` **2.3 KB** async |
| CSS main | **86.95 KB** (gzip **14.54 KB**) | **80.39 KB** (gzip **13.05 KB**) + a11y CSS **5.37 KB** deferred |

**Images (hot path examples)**

| Asset | Before | After (WebP) |
|-------|--------|--------------|
| `footer_top_bg` | 1893 KB | **108 KB** |
| `passport-documents-overview` | 1761 KB | **127 KB** |
| `passports` | 1458 KB | **59 KB** |
| `bd-epassport` | 942 KB | **32 KB** |
| `home-hero-bangladesh` | 701 KB | **82 KB** |
| Approx. savings vs originals encoded | — | **~8.3 MB** |

### 6. Lighthouse / Core Web Vitals

- **Not run in CI** (no Lighthouse automation in repo).
- Expected directional wins: LCP (hero/footer bytes), FCP (fonts + smaller CSS/JS critical path), CLS (image dimensions), INP (scroll + rAF guide). Treat as **unverified** until measured in Chrome under comparable throttling.

### 7. Improvements that could not be verified here

- Exact Lighthouse score deltas.
- Mobile network waterfalls.
- Long-term cache hit rates from vendor chunks.
- Visual pixel-diff of Roboto vs previous Google Sans–first stack (intentional font slim; stack still sans-serif brand-compatible).

### 8. Remaining performance risks

- `motion` (~162 KB) still on public chrome (mobile menu / FAQ / FadeIn).
- HowItWorks inline SVGs still non-trivial JS when that section loads.
- Original large PNG/JPEG files remain in `public/images` (unused by app paths but still ship if copied wholesale to host).
- Unused header art (`passport-*-header.png`, `epassport-steps.png`, etc.) not optimized.
- Demo auth / no HTTP caching headers (hosting concern).
- No automated performance budget in CI.

### 9. Recommended next steps

1. Hosting: long-cache hashed assets; optionally stop publishing unused original rasters.
2. Optional AVIF alongside WebP for hero/footer.
3. Consider CSS/`content-visibility` for long landing sections if field LCP still weak.
4. Only replace Motion if a lighter accordion/menu animation is designed.
5. Add Lighthouse CI or Web Vitals RUM before claiming production CWV gains.
6. Product work (real auth, APIs) remains separate — see Phase 4 for testing/reliability.

---

## R. Phase 4 – Testing, Reliability & Error Handling (2026-12-18)

Scope: practical test harness, critical-path coverage, safer client error handling. No backend auth, no MSW (no APIs), no UI redesign, no Phase 5.

### 1. Existing testing infrastructure (before Phase 4)

- **None.** No Vitest/Jest config, no `*.test.*` files, no RTL.
- Route-level `errorElement={<RouteError />}` already existed from Phase 1.
- Accessibility `readStoredSettings` already had a try/catch on JSON parse.

### 2. Testing tools added

| Package | Role |
|---------|------|
| `vitest` | Unit/integration runner (Vite-native) |
| `jsdom` | DOM environment |
| `@testing-library/react` | Component/hook rendering |
| `@testing-library/user-event` | Realistic interactions |
| `@testing-library/jest-dom` | DOM matchers |

**Not added:** MSW (no network layer to mock).

Scripts: `npm test` (`vitest run`), `npm run test:watch`.

Config: `vite.config.js` → `test: { environment: 'jsdom', setupFiles: './src/test/setup.js' }`.

### 3. Test coverage areas

1. Auth path helpers + demo login validation + auth slice  
2. `RequireAuth` / `GuestOnly` role redirects  
3. `useLogout` clears state and navigates home  
4. `useFormState` / `useChecklist`  
5. Accessibility storage + `applyAccessibilitySettings`  
6. Shared UI: `Button`, `FormField`, `PageBreadcrumb`  
7. `NotFound`, `AppErrorBoundary`, Login form validation / demo sign-in  

### 4. Important test cases (representative)

- `resolvePostLoginPath` rejects `//evil`, `/login`, cross-role `/admin` or `/app`  
- Guest → `/app` lands on login; user → `/admin` → `/app`; admin guest routes → `/admin`  
- Corrupt / non-object `localStorage` → defaults; `persistSettings` survives quota errors  
- Login empty/invalid email → `role="alert"`; valid demo login → `/app` + Redux user  
- Error boundary shows generic BN copy (no raw `Error.message`); retry recovers  

### 5. Error-handling improvements

| Change | Purpose |
|--------|---------|
| `AppErrorBoundary` around routes in `main.jsx` | Isolate unexpected render failures |
| `RouteError` no longer surfaces `error.message` | Avoid leaking internals to users |
| `settingsStorage` read/write hardening | Invalid JSON, arrays, null, quota |
| `validateDemoLogin` + Login alerts | Consistent client-side demo validation |
| `FormField` optional `error` + `role="alert"` | Accessible field-level feedback |

**Unchanged by design:** demo auth remains client-only; Contact/Status stay UI-only (no invented APIs).

### 6. Files created / modified

**Created:** `src/test/setup.js`, `src/test/test-utils.jsx`, `AppErrorBoundary.jsx`, `validateDemoLogin.js`, `settingsStorage.js`, and `*.test.js(x)` under auth, guards, hooks, a11y, ui, login, not-found, routing.

**Modified:** `package.json`, `vite.config.js`, `main.jsx`, `Login.jsx`, `FormField.jsx`, `RouteError.jsx`, `useAccessibilitySettings.js`, auth/a11y barrels, this audit.

### 7. Test execution results

```
Test Files  15 passed (15)
Tests       43 passed (43)
```

(`npm test` / Vitest 5.x)

### 8. Build and lint results

| Check | Result |
|-------|--------|
| `npm test` | **Pass** (43/43) |
| `npm run lint` | **Pass** (pre-existing Fast Refresh / a11y ref warnings only) |
| `npm run build` | **Pass** |

### 9. Known limitations

- Demo guards are **not** production security; tests document client redirect behavior only.  
- Full AccessibilityMenu / layout chrome / Motion dialogs not exhaustively E2E-tested (cost vs value; settings + apply covered).  
- No visual/regression or Playwright suite.  
- No coverage thresholds enforced in CI yet.  
- Register form still lightly validated (native / demo only).  
- Contact/Status rely on HTML constraints + portal redirect, not shared validators.

### 10. Remaining reliability risks

- In-memory auth lost on refresh.  
- No server-side session or CSRF model.  
- Lazy route chunk failures surface via `RouteError` but offline/CDN failures need hosting monitoring.  
- A11y menu Escape/focus covered by implementation review + prior phases; automated modal focus matrix incomplete.  

### 11. Recommended next steps

1. Wire `npm test` into CI.  
2. Optional Playwright smoke for public routes + login redirect matrix.  
3. Expand Register validation to reuse `validateDemoLogin` patterns.  
4. Real auth + API layer (future phase) with MSW once endpoints exist.  
5. Coverage thresholds only for `features/auth` and `routes/guard`.

---

## S. Phase 5 – Security, Configuration & Production Readiness (2026-12-18)

Scope: frontend security audit, config hygiene, dependency audit, deployment requirements. No fake production auth, no invented APIs, no unauthorized infrastructure changes.

### 1. Security audit summary

| Area | Status |
|------|--------|
| Demo auth / client guards | **CRITICAL limitation** (by design) — not a security boundary |
| XSS / HTML injection | **Low risk** — no `dangerouslySetInnerHTML`; React escaping used |
| Secrets in repo / client | **No private secrets found**; public portal URLs only |
| Browser storage | A11y prefs only; hardened sanitize + whitelist |
| Dependencies (`npm audit`) | **0 vulnerabilities** (verified 2026-12-18) |
| Production build | Pass; `sourcemap: false` |
| Host security headers | **Template only** (`public/_headers`) — **not verified as active** |

**Verdict: READY WITH CONDITIONS** — suitable as an unofficial design/demo SPA on HTTPS with SPA fallback and host headers; **not** ready as a real e-Passport or authenticated production service.

### 2. Authentication & authorization limitations

| ID | Severity | Finding | Type |
|----|----------|---------|------|
| SEC-AUTH-01 | **CRITICAL** | Login/register set arbitrary `role` in Redux; no credential verification; password never checked against a store | Verified limitation |
| SEC-AUTH-02 | **CRITICAL** | `RequireAuth` / `GuestOnly` are UX redirects only; DevTools can mutate Redux and bypass | Verified limitation |
| SEC-AUTH-03 | **HIGH** | No server session, cookies, CSRF, or token lifecycle | Future backend requirement |
| SEC-AUTH-04 | **MEDIUM** | Auth is in-memory only (refresh logs out) — safer than insecure localStorage tokens, but confirms demo status | Verified |
| SEC-AUTH-05 | **INFORMATIONAL** | Post-login `state.from` is path-validated (blocks `//`, guest routes, cross-role) | Mitigated client open-redirect |

**Backend required for production auth:** credential verification, httpOnly Secure cookies or proper token handling, server-side authorization on every sensitive route/API, session revocation, rate limiting, audit logging. Do **not** treat this SPA’s guards as authorization.

### 3. Input validation & XSS findings

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| SEC-XSS-01 | **INFORMATIONAL** | No `dangerouslySetInnerHTML` / `eval` / `innerHTML` writes found | Clear |
| SEC-XSS-02 | **LOW** | A11y colors written to CSS variables — **fixed** with hex/swatch allowlist | Fixed |
| SEC-XSS-03 | **LOW** | Some `target="_blank"` links missing full `noopener noreferrer` | Fixed |
| SEC-XSS-04 | **INFORMATIONAL** | Forms use controlled React inputs; Contact/Status remain UI-only portal opens | Documented |
| SEC-XSS-05 | **LOW** | Register previously accepted any email shape without shared validation | Fixed (`validateDemoLogin`) |

### 4. Environment & secret management

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| SEC-ENV-01 | **MEDIUM** | No `.env` / `.env.example`; `.gitignore` lacked explicit `.env` rules | Fixed |
| SEC-ENV-02 | **INFORMATIONAL** | Official portal URL hardcoded in multiple modules | Centralized in `src/config/appConfig.js` + `VITE_*` public vars |
| SEC-ENV-03 | **INFORMATIONAL** | No private API keys in source (confirmed by search) | Clear |

**Rule:** only public values in `VITE_*`. Never put private secrets in Vite env — they ship to the browser.

### 5. Dependency audit results

```
npm audit → found 0 vulnerabilities
```

No dependency upgrades performed (none required). Lockfile retained. `sharp` remains a **dev** image tool only.

### 6. Browser security requirements (host must enforce)

| Header / control | Requirement | In-repo status |
|------------------|-------------|----------------|
| HTTPS + HSTS | Required for any real deployment | Host/CDN — not verified here |
| `X-Content-Type-Options: nosniff` | Recommended | Templated in `public/_headers` |
| `Referrer-Policy` | Recommended | Meta tag + `_headers` template |
| `X-Frame-Options: DENY` / CSP `frame-ancestors` | Clickjacking defense | Templated; **unverified on live** |
| `Permissions-Policy` | Restrict camera/mic/geo/payment | Templated |
| CSP | Needs measurement (Google Fonts, images) | Commented example in `_headers` |
| Secure cookies | Future auth | Backend responsibility |

`vite` / `vite preview` do **not** apply `_headers`. Claim headers active only after checking production responses.

### 7. API / backend integration requirements

No API client layer exists (intentional).

**When APIs are added:**

- `src/services/` HTTP client + `src/features/<name>/api.js`
- Base URL via public `VITE_API_BASE_URL` (origin only; auth via cookies)
- Server validates every mutation; never trust `role` from the client
- CORS allowlist; no `*` with credentials
- Structured error mapping; no stack traces to clients

### 8. Browser storage & privacy

| Store | Contents | Risk | Status |
|-------|----------|------|--------|
| `localStorage` (`epassport-accessibility-settings`) | A11y prefs only | Malformed JSON / odd keys / CSS color injection | Hardened (`sanitizeSettings`) |
| Redux (memory) | Demo `{ name, email, role }` | Tamperable; no password stored | Documented |
| sessionStorage / cookies / IndexedDB | Unused | — | Clear |

Logout clears Redux auth; a11y prefs intentionally persist.

### 9. Production deployment requirements

1. Build: `npm run build` → serve `dist/` over **HTTPS**.  
2. SPA fallback: all non-file routes → `index.html` (`public/_redirects` for Netlify; nginx `try_files`; Cloudflare/Pages equivalent).  
3. Apply security headers at CDN/host; verify with response inspection.  
4. Do not publish source maps (build sets `sourcemap: false`).  
5. Keep disclaimer visible — this is **not** an official government service.  
6. Do not enable demo login as “real” account access without backend auth.

### 10. Issues fixed in this phase

- `.gitignore` `.env` rules + `.env.example` (public placeholders only)  
- `src/config/appConfig.js` for public portal/contact/mode  
- A11y settings whitelist + CSS color sanitization  
- External link `rel="noopener noreferrer"` consistency; footer `#` links no longer force `_blank`  
- Register uses `validateDemoLogin`; password never dispatched to Redux  
- `build.sourcemap: false`; document `referrer` + unofficial meta description  
- Optional `public/_headers` + `public/_redirects` templates  
- Tests for sanitization (47 total tests still green)

### 11. Issues requiring backend or infrastructure

- Real authentication & authorization (SEC-AUTH-01–03)  
- HTTPS/HSTS, live CSP, WAF, rate limits  
- PII handling, retention, legal/privacy review for any real applicant data  
- Official branding / government affiliation approval (product/legal)  
- Payment or biometric flows must never be simulated in this frontend alone  

### 12. Remaining security risks

- Anyone can self-assign `admin`/`user` in the demo Redux store.  
- Host misconfiguration (no SPA fallback / no headers) remains possible.  
- Google Fonts are third-party requests (privacy/CSP consideration).  
- Social footer links are placeholders (`#`).  
- Disclaimer must remain; removing it would create misleading affiliation risk (**HIGH** product risk if removed).

### 13. Files created / modified (Phase 5)

**Created:** `src/config/appConfig.js`, `.env.example`, `public/_headers`, `public/_redirects`, `sanitizeSettings.js` (+ tests).

**Modified:** `.gitignore`, `vite.config.js`, `index.html`, `constants.js`, a11y storage/apply, Register, DisclaimerBanner, AccessibilityMenu, Footer, fees `content.js`, `authSlice.js`, this audit.

---

## T. Phase 6 – User Dashboard Pages & Routing (2026-12-18)

### 1. User dashboard architecture

- Feature module: `src/features/user-portal/` (paths, nav, demo data).
- Shell: `UserLayout` + `UserSidebar` + `UserDashHeader` (no per-page chrome duplication).
- Pages under `src/pages/dash/user/*`, lazy-loaded from `dash.route.jsx`.
- Auth: existing `RequireAuth role="user"`; demo Redux user only.
- Shared UI: `src/components/dash/*` + existing `Button` / `FormField` / `Input`.

### 2. Implemented pages and routes

| Route | Page |
|-------|------|
| `/user` → `/user/dashboard` | redirect |
| `/user/dashboard` | Overview |
| `/user/applications` | Applications list |
| `/user/applications/:applicationId` | Application detail |
| `/user/apply` | Demo apply form (UI-only) |
| `/user/tracking` | Demo tracking |
| `/user/profile` | Profile (auth + demo fields) |
| `/user/settings` | Settings (points to existing a11y menu) |
| `/user/notifications` | Notifications |
| `/user/support` | Help & links |
| `/user/*` (unknown) | `UserNotFound` |
| `/app`, `/app/*` | **Redirect → `/user/dashboard`** |

### 3. Layout changes

- Fixed desktop sidebar (icon rail → full labels at `lg`).
- Mobile drawer + hamburger in `UserDashHeader`.
- Sticky portal header (user chip, notification badge).
- Content container `max-w-6xl` with consistent padding.
- Removed compact public `Header` from user shell (portal-specific chrome).

### 4. Navigation changes

- Sidebar groups: প্রধান + অ্যাকাউন্ট; every item maps to a live route.
- Logout remains in sidebar.
- Post-login home is `/user/dashboard` (`authPaths.homeFor`).

### 5. Dynamic route parameters

- `:applicationId` via `useParams` + `getDemoApplication`.
- Missing IDs → empty/not-found state (not a crash).

### 6. Query parameter behavior

- Applications: `?status=&search=&page=` via `useSearchParams` (replace updates).
- Tracking: `?ref=`.
- Notifications: `?filter=unread|all`.
- Invalid status falls back to “all”; page clamped to available range.

### 7. Reusable components introduced

`DemoNotice`, `PageHeader`, `StatusBadge`, `EmptyState`, `StatCard`, `UserDashHeader`.

### 8. State and demo data

- Demo data centralized in `features/user-portal/demoData.js` (explicitly non-official).
- Temporary UI (mobile menu, mark-read) stays local.
- No invented API/persistence.

### 9. Files created / modified

**Created:** user-portal feature; dash components; user pages (Overview, Applications*, Apply, Tracking, Profile, Settings, Notifications, Support, UserNotFound); path/list tests.

**Modified:** `dash.route.jsx`, `UserLayout`, `UserSidebar`, `authPaths` (+ tests), login/guard tests; deleted legacy `Dashboard.jsx`.

### 10. Test and build results

| Check | Result |
|-------|--------|
| `npm test` | **53 passed** |
| `npm run lint` | Pass (pre-existing Fast Refresh warnings) |
| `npm run build` | Pass (per-page user chunks) |

### 11. Remaining backend requirements

- Real application CRUD, tracking, notifications, profile persistence.
- Server-side authorization (client guards remain demo-only).
- Official workflow content must come from product/legal — not invented here.
