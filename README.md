# Government Task Web

![Bangladesh e-Passport portal landing page hero](public/images/audit-hero-screenshot.png)

A React/Vite redesign and UI prototype for a Bangladesh e-Passport public information portal. It includes public passport guidance pages, authentication/demo dashboard shells, and a shared accessibility experience.

> This is an unofficial design concept. It does not implement an official government service.

## Tech stack

- React 19
- Vite 8
- React Router 8
- Redux Toolkit
- Tailwind CSS v4
- Motion
- Heroicons
- Vitest

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

The development server normally runs at `http://localhost:5173/`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |
| `npm run test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run optimize:images` | Optimize project images |

## Public routes

| Route | Page |
| --- | --- |
| `/` | Landing |
| `/services` | Services |
| `/steps` | e-Passport application steps |
| `/urgent` | Urgent application guidance |
| `/instructions` | Application instructions |
| `/fees` | Fees |
| `/status` | Application status |
| `/contact` | Contact |
| `/about` | About |

## Application structure

```text
src/
  main.jsx                 # Application entry
  app/
    store.js               # Redux store
  routes/
    index.jsx              # Router setup
    public.route.jsx       # Public route tree
    auth.route.jsx         # Authentication routes
    dash.route.jsx         # Dashboard routes
    guard/                 # Route guards
  components/
    layouts/               # Public, auth, and dashboard layouts
    navigation/            # Public and dashboard navigation
    routing/               # Suspense and error routing pieces
    ui/                    # Shared UI primitives
  pages/
    public/
    auth/
    dash/
  features/
    auth/
    accessibility/
    counter/
  hooks/
  config/
public/
  images/
```

## Architecture notes

- Public pages are lazy-loaded and rendered through `PublicLayout`.
- Shared public UI includes `PageHero`, `OfficialCta`, `PageBreadcrumb`, and public navigation.
- Authentication and dashboard areas are prototype/demo shells; auth is not production secure.
- Dashboard routes are guarded with role-based route guards.
- The accessibility feature is mounted application-wide and persists relevant preferences.
- Portal and contact destinations are centralized through `src/config/appConfig.js`.

## Adding a public page

1. Create the page under `src/pages/public/`.
2. Export it through the page folder's `index.js` when following the existing lazy-loading pattern.
3. Add a lazy route entry in `src/routes/public.route.jsx`.
4. Add navigation where appropriate.
5. Reuse shared `PageHero`, `PageBreadcrumb`, and `OfficialCta` components where suitable.

## Repository documentation

- [Project architecture audit](PROJECT_ARCHITECTURE_AUDIT.md)
