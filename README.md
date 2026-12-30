# তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন — Website

Professional bilingual (বাংলা / English) dynamic website for Telichara Manab
Kalyan Foundation. Next.js (App Router) + React + Tailwind CSS + Prisma +
Postgres (Neon in production).

## Run locally

Set `DATABASE_URL` in `.env` to a Postgres connection string
(e.g. a Neon dev branch), then:

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

## Production database (Vercel + Neon)

Create a Neon database from the Vercel dashboard (project → Storage →
Create Database → Neon) and connect it to this project. The integration
injects `DATABASE_URL` (pooled, used by the app) and
`DATABASE_URL_UNPOOLED` (direct, used by `prisma db push` / seed at build
time in `scripts/prepare-build.mjs`). Also set `ADMIN_PASSWORD` in Vercel
env vars before the first deploy — the seed creates the admin user from
it. The seed is create-only, so redeploys never overwrite admin edits.

Open http://localhost:3000

> If `prisma generate` / install fails to download engines on your network,
> set a mirror first:
> `PRISMA_ENGINES_MIRROR=https://registry.npmmirror.com/-/binary/prisma npx prisma generate`

## Admin panel

- Login: `/admin/login`
- First admin account is created by the seed script. Its email and generated
  password are written to `ADMIN-CREDENTIALS.txt` in the project root
  (gitignored — never commit or share it).
- Roles: **ADMIN** (everything, including users + settings) and **EDITOR**
  (content CRUD + inbox, no user/settings management).
- Change your password in Admin → সেটিংস (Settings) after first login.
- Forgot the password? Delete the admin row from the database and re-run
  `npm run db:seed`, or update `passwordHash` with a bcrypt hash.

## What's inside

- Public: Home (hero, stats, categories, latest activities/blog, gallery
  preview, donation banner), About, Activities (search + category filter +
  detail), Gallery (category filter), Blog (search + category filter +
  detail), Donate (bKash/WhatsApp + form), Volunteer form, Contact form.
- Language toggle বাংলা/EN in the header switches the whole site; content
  fields are bilingual (titleBn/titleEn etc.) in the admin forms.
- Admin: dashboard with totals + 6-month chart, CRUD for activities / blog /
  gallery, donations (confirm/delete), volunteers, messages (read/delete),
  monthly report page + CSV download, users, settings/stats.
- SEO: per-page titles/meta/OpenGraph, `/sitemap.xml`.

## Project structure

```
prisma/schema.prisma   Database models (User, Session, Activity, Post,
                       Photo, Donation, Volunteer, Message, Setting)
prisma/seed.ts         Seed data (admin, settings, activities, blog, photos)
src/app/               Pages (public + /admin + /api/report)
src/components/        Header, Footer, cards, forms
src/lib/               db.ts, i18n.ts (dictionary), auth.ts, actions
public/photos/         Real foundation photos
public/logo.png        Foundation logo
dev.db                 SQLite database (gitignored)
```

## Deploy notes (when approved)

1. Push to GitHub, import the repo in Vercel.
2. SQLite file DB does not persist on Vercel — switch to Postgres
   (Neon/Supabase): in `prisma/schema.prisma` set
   `provider = "postgresql"`, set `DATABASE_URL` to the Postgres URL in
   Vercel env vars, replace the better-sqlite3 adapter in `src/lib/db.ts`
   and `prisma/seed.ts` with `@prisma/adapter-pg`, then run
   `npx prisma db push && npm run db:seed` against the production DB.
3. Set `NEXT_PUBLIC_SITE_URL` to the live domain for sitemap/OG URLs.
4. Gallery image upload is path-based (`public/photos/...`); for production
   uploads, move images to a storage service (e.g. Vercel Blob / Cloudinary)
   and paste the URL in the admin form.
