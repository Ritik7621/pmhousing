# backend

Express REST API. Talks to MongoDB only through `@pmhousing/database`.

```
backend/src/
  server.ts            starts the API (connects to MongoDB first)
  app.ts               middleware + route mounting
  config/env.ts        reads backend/.env
  middleware/          auth (JWT cookie, admin guard), rateLimit, errors
  routes/              auth, forms (contact, newsletter), eligibility, content (public reads),
                       property, admin
  services/            business logic: content queries, property queries, eligibility rule engine,
                       revalidate (tells the frontend to refresh its cache)
  validators/          zod schemas shared by routes
```

## Endpoints
| Method + path | Who |
|---|---|
| POST /api/auth/login, /register, /logout, GET /api/auth/me | public |
| GET /api/categories, /states, /schemes, /schemes/:slug, /articles, /articles/:slug, /updates, /search, /sitemap | public |
| GET /api/properties, /properties/featured, /properties/:slug | public |
| POST /api/eligibility, /contact, /newsletter, /property/enquiry | public |
| POST /api/property | logged in |
| /api/admin/** (dashboard, schemes, properties, messages, enquiries) | admin only (others get 404) |
| GET /api/health | public |
