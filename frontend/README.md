# frontend

Next.js 14 website (pages, components, styling). No database code here.

- Server pages read data from the backend through `src/services/*` (small API clients) using `src/lib/api.ts`.
- Browser calls like `fetch("/api/...")` are forwarded to the backend by `rewrites()` in `next.config.mjs`.
- Admin pages (`/admin`) are blocked by `src/middleware.ts` unless the backend says the visitor is the admin.
- `src/app/internal/revalidate` lets the backend clear the page cache after an admin change.
