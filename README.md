# PMHousing.com

Independent information portal for Maharashtra housing and home loan schemes, and for buying, selling or renting a home
(eligibility criteria and required documents included).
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

## What is in the data
`npm run seed` loads Maharashtra housing and home-loan schemes (MHADA lottery, Ramai Awas, Modi Awas Gharkul, stamp duty concession for women),
the central PMAY-G, PMAY-U 2.0 and PMAY-U 2.0 home loan interest subsidy, and guides on buying, selling and renting in Maharashtra and on
home loan eligibility. It also removes schemes, guides and updates from earlier versions of the site (anything you added yourself in the admin panel is kept).
The data files are in `database/src/data/`. Re-check amounts and dates on the official sites now and then.

## Admin panel
Sign in at `/admin/login` with the email you set as `ADMIN_EMAIL` (the password you used in `database/.env` when you ran the seed).
The page is not linked anywhere on the website, and everybody else sees a "not found" page for `/admin`.

| Section | What you can do |
|---|---|
| Users | Search users, change a role, disable or enable an account, delete an account |
| Properties | Add, edit and delete listings, approve or reject listings that visitors posted |
| Schemes | Add, edit, publish, unpublish and delete housing and loan schemes |
| Loan information | Add, edit, publish and delete the loans shown on the public Loans page |
| Eligibility criteria | Edit the rules the Eligibility Checker uses for each scheme |
| User enquiries | Property enquiries: reply by email, mark as contacted, close, delete |
| Messages | Messages from the Contact page |

Security: only the one admin account can sign in on `/admin/login`; after 5 wrong attempts the visitor has to wait; the admin session ends after 8 hours;
a disabled account cannot sign in or post; the admin account cannot be changed or deleted from the Users page.

## Pictures
- **Hero background:** `frontend/public/hero-building.jpg`. Replace it with a real photograph of a building (same name, landscape, about 1920 x 1080, under 500 KB).
- **Scheme pictures:** `frontend/public/schemes/<scheme-slug>.jpg`, for example `mhada-housing-lottery.jpg`. The pictures that come with the project are drawings.
  Replace any of them with a real photo of the same name. A scheme without its own file shows `schemes/default.jpg`.
  In the admin panel you can also paste a picture link in the scheme's "Picture" field.
- Use only photos you have the right to use (your own, or free-licence photos from sites such as Unsplash or Pexels).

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
