// Runs before `next build` (locally and on Vercel):
// 1. Restore binary assets (photos/logo/favicon) from base64 copies in
//    preview/assets/ when they are missing (they are not in the Git repo).
// 2. Generate the Prisma client (Postgres provider).
// 3. If a Postgres DATABASE_URL is configured (Vercel + Neon), sync the
//    schema (`prisma db push`, direct/unpooled connection via
//    prisma.config.ts) and run the create-only seed, so a fresh Neon
//    database gets tables + content on first deploy and later deploys
//    never overwrite admin edits.
//    Pages are force-dynamic (root layout), so the build itself does not
//    need a reachable database: if push/seed fail after retries we warn
//    loudly and still build — but the deployed site will error until the
//    database is reachable and seeded, so check the build log.
import { execSync } from "child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "fs";
import path from "path";

const root = process.cwd();
const assetsDir = path.join(root, "preview", "assets");

function restore(b64Path, destPath) {
  if (existsSync(destPath) || !existsSync(b64Path)) return;
  mkdirSync(path.dirname(destPath), { recursive: true });
  writeFileSync(destPath, Buffer.from(readFileSync(b64Path, "utf8"), "base64"));
  console.log("restored", path.relative(root, destPath));
}

const photosDir = path.join(assetsDir, "photos");
if (existsSync(photosDir)) {
  for (const f of readdirSync(photosDir)) {
    if (f.endsWith(".b64")) {
      restore(path.join(photosDir, f), path.join(root, "public", "photos", f.slice(0, -4)));
    }
  }
}
restore(path.join(assetsDir, "logo.png.b64"), path.join(root, "public", "logo.png"));
restore(path.join(assetsDir, "favicon.ico.b64"), path.join(root, "src", "app", "favicon.ico"));

const run = (cmd, timeoutMs) =>
  execSync(cmd, { stdio: "inherit", env: process.env, timeout: timeoutMs });

run("npx prisma generate", 180_000);

const dbUrl =
  process.env.DATABASE_URL_UNPOOLED ??
  process.env.POSTGRES_URL_NON_POOLING ??
  process.env.DATABASE_URL;
const isPostgres =
  !!dbUrl && (dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://"));

if (!isPostgres) {
  console.warn(
    "prepare-build: no Postgres DATABASE_URL configured — skipping db push/seed. " +
      "The build will succeed, but pages need a Postgres DATABASE_URL at runtime."
  );
} else {
  const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  const seedCmd = existsSync(path.join(root, "node_modules", ".bin", "tsx"))
    ? "npx tsx prisma/seed.ts"
    : "npx -y tsx prisma/seed.ts";
  let pushed = false;
  // Neon compute may need a few seconds to wake from autosuspend.
  for (let attempt = 1; attempt <= 3 && !pushed; attempt++) {
    try {
      run("npx prisma db push", 120_000);
      pushed = true;
    } catch {
      console.warn(`prepare-build: prisma db push attempt ${attempt}/3 failed`);
      if (attempt < 3) sleep(5_000);
    }
  }
  if (!pushed) {
    console.warn(
      "prepare-build: WARNING — could not reach Postgres for db push; skipping seed and " +
        "continuing build. The deployed site will NOT work until the database is reachable."
    );
  } else {
    let seeded = false;
    for (let attempt = 1; attempt <= 2 && !seeded; attempt++) {
      try {
        run(seedCmd, 180_000);
        seeded = true;
      } catch {
        console.warn(`prepare-build: seed attempt ${attempt}/2 failed`);
        if (attempt < 2) sleep(5_000);
      }
    }
    if (!seeded) {
      console.warn(
        "prepare-build: WARNING — seed failed; continuing build. " +
          "Content may be missing until a deploy seeds successfully."
      );
    } else {
      console.log("prepare-build: Postgres schema synced and seeded (create-only)");
    }
  }
}
console.log("prepare-build: done");
