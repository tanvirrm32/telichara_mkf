# SQLite → Neon Postgres migration (code ready, NOT pushed)

Prepared 2026-12-29. Push only AFTER the Neon database is created in the
Vercel dashboard and connected to the telicharamkf project (Storage →
Create Database → Neon), so `DATABASE_URL` / `DATABASE_URL_UNPOOLED`
exist in Production env vars. `ADMIN_PASSWORD` must also be set in Vercel
(it already is) — the seed creates the admin user from it on first deploy.

## Changed files (backups of originals in /tmp/tmkf-pg-backup)
- prisma/schema.prisma — provider sqlite → postgresql
- src/lib/db.ts — PrismaPg adapter from DATABASE_URL (pooled); SQLite
  fallback removed (incompatible with Postgres-generated client)
- prisma/seed.ts — PG adapter (direct URL preferred); ALL writes
  create-only; legacy placeholder cleanup/recategorisation guarded by
  one-time `seed_legacy_design_v1` marker; fresh-DB email/address
  defaults fixed to current live values
- scripts/prepare-build.mjs — prisma generate always; db push + seed
  only when a Postgres URL is configured, with retries; warns and still
  builds if DB unreachable (check build log!)
- prisma.config.ts — DDL uses DATABASE_URL_UNPOOLED / direct URL
- src/app/layout.tsx — force-dynamic (admin edits instant; build needs
  no DB); src/app/sitemap.ts — force-dynamic
- src/app/activities/[slug]/page.tsx, src/app/blog/[slug]/page.tsx —
  generateStaticParams try/catch
- next.config.ts — pg externals; dev.db tracing removed
- package.json / package-lock.json — +@prisma/adapter-pg, +pg;
  −better-sqlite3, −@prisma/adapter-better-sqlite3, −@types/better-sqlite3
- README.md — Postgres/Neon instructions
- src/generated/prisma/* — regenerated client (also regenerated at build
  via postinstall + prepare-build, so pushing it is optional)

## Verified locally (embedded Postgres, throwaway)
- tsc clean; build passes with unreachable dummy DATABASE_URL
  (prepare warns, skips seed, build succeeds; all routes dynamic)
- db push + seed on fresh PG: 1 user, 10 activities, 3 posts, 4 notices,
  3 fund projects, 10 photos, 217 settings; email/address/donate URL
  match current live site
- Simulated admin edits, re-ran prepare-build: edits preserved, legacy
  posts did not resurrect, admin user not recreated
- Prod server against test PG: home/admin-login/sitemap/blog all 200,
  admin-edited text reflected on home

## Push command (after Neon connected + user approval)
printf 'package.json\0package-lock.json\0prisma.config.ts\0next.config.ts\0README.md\0POSTGRES-MIGRATION-NOTES.md\0prisma/schema.prisma\0prisma/seed.ts\0scripts/prepare-build.mjs\0src/lib/db.ts\0src/app/layout.tsx\0src/app/sitemap.ts\0src/app/activities/[slug]/page.tsx\0src/app/blog/[slug]/page.tsx\0' > /tmp/tmkf-paths0.txt
/opt/hatch/bin/github push-files --owner tanvirrm32 --repo telichara_mkf --branch main --message "Migrate database from SQLite to Neon Postgres: persistent admin content" --source-dir /home/hatch/workspace/telichara-website --paths-file /tmp/tmkf-paths0.txt

After push: watch Vercel build log for "Postgres schema synced and
seeded", then verify live home + admin login with existing password,
make a small admin edit, redeploy/push a trivial change, confirm the
edit survives.
