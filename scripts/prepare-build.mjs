// Runs before `next build` (locally and on Vercel):
// 1. Restore binary assets (photos/logo/favicon) from base64 copies in
//    preview/assets/ when they are missing (they are not in the Git repo).
// 2. Create the SQLite database schema and seed it, so build-time page
//    prerendering and the deployed site have content. dev.db is traced
//    into the serverless functions and copied to /tmp at runtime (src/lib/db.ts).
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

const run = (cmd) => execSync(cmd, { stdio: "inherit", env: process.env });
run("npx prisma generate");
run("npx prisma db push");
run(existsSync(path.join(root, "node_modules", ".bin", "tsx")) ? "npx tsx prisma/seed.ts" : "npx -y tsx prisma/seed.ts");
console.log("prepare-build: database ready");
