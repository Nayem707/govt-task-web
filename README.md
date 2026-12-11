# React boilerplate

React 19, Tailwind CSS v4, and Redux Toolkit on Vite. Features are modules: each one owns its UI and its slice, and other code imports only that feature's `index.js`.

```bash
npm install
npm run dev
```

```
src/
  main.jsx                 # Provider
  app/
    store.js
  routes/
    index.jsx              # BrowserRouter and route tree
    public.route.jsx       # /, /about
    auth.route.jsx         # /login, /register
    dash.route.jsx         # /app, /admin
    guard/
      guest.guard.jsx
      require-auth.guard.jsx
  layouts/
    public/                # PublicLayout
    auth/                  # AuthLayout
    dash/
      user/                # UserLayout
      admin/               # AdminLayout
  pages/
    public/                # landing, about
    auth/                  # login, register
    dash/
      user/                # /app
      admin/               # /admin
  features/
    auth/                  # session slice
    counter/
```

Add a page under `src/pages`, then add its route in `src/routes/public.route.jsx`, `auth.route.jsx`, or `dash.route.jsx`. User routes need `role="user"`. Admin routes need `role="admin"`.
# govt-task-web
