# PMHousing.com

Independent information portal for Indian government schemes, eligibility, housing and loan tools.
Split into three folders:

```
pmhousing/
  frontend/   Next.js website (pages, components)           -> http://localhost:3000
  backend/    Express REST API (login, schemes, admin ...)   -> http://localhost:4000
  database/   MongoDB models, connection, seed data
```

How they talk: **browser -> frontend -> backend -> database**

## 1. Requirements
- Node.js 18.18 or newer (`node -v`)
- MongoDB (Atlas free tier or local)

## 2. Setup (run in the project root)
```bash
npm install                      # installs all three folders together
```
Create the env files (copy the `.env.example` in each folder):
- `database/.env`        MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD
- `backend/.env`         PORT, MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, FRONTEND_URL, REVALIDATE_SECRET
- `frontend/.env.local`  BACKEND_URL, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_CONTACT_EMAIL, REVALIDATE_SECRET

`MONGODB_URI` and `ADMIN_EMAIL` must be the same in `database/.env` and `backend/.env`.
`REVALIDATE_SECRET` must be the same in `backend/.env` and `frontend/.env.local`.

## 3. Load data and run
```bash
npm run seed       # states, categories, schemes, guides, admin user
npm run dev        # starts backend and frontend together
```
Open http://localhost:3000. Log in with your admin email on `/login` (use the eye icon to show or hide the password), then go to `/admin`.

Run one side only: `npm run dev:backend` or `npm run dev:frontend`.

## 4. Fast mode (recommended for normal use)
`npm run dev` is slow because it compiles every page the first time you open it.
For a much faster site run:
```bash
npm run fast       # starts the backend, builds the website once (about a minute), then serves it
```
Then open http://localhost:3000. Use `npm run dev` only while you are editing code.

Speed features already built in: gzip on API responses, a 60-second server cache for public data
(emptied automatically when the admin changes something), and a 2-minute page-data cache in the website.
After `npm run seed`, new data shows within about 2 minutes.

## 5. Production
```bash
npm run build      # the backend must be running while the frontend builds (pages fetch data)
npm run start
```
Deploy the frontend (e.g. Vercel) and the backend (e.g. Render / Railway / VPS) separately, then set
`BACKEND_URL` in the frontend and `FRONTEND_URL` in the backend to the real addresses.

## 6. Demo vs verified data
Seeded schemes are verified; guides/properties marked "demo" are sample content only. Manage real data in the admin panel.
