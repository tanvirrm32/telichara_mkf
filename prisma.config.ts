import "dotenv/config";
import { defineConfig } from "prisma/config";

// Schema operations (db push / migrate) must use a DIRECT (unpooled)
// connection: Neon's pooled endpoint (PgBouncer) can break DDL and
// advisory locks. The Vercel/Neon integration provides DATABASE_URL
// (pooled, used by the app at runtime) plus DATABASE_URL_UNPOOLED
// (direct, used here). Locally, DATABASE_URL in .env is used as-is.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url:
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.POSTGRES_URL_NON_POOLING ??
      process.env.DATABASE_URL ??
      "file:./dev.db",
  },
});
