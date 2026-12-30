import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  // Postgres only (Neon in production via the Vercel integration, which
  // injects the pooled DATABASE_URL). Content persists across redeploys
  // and admin edits are permanent. For local development, put a Postgres
  // URL (e.g. a Neon dev branch) in .env as DATABASE_URL.
  // The old SQLite fallback was removed: a Prisma client generated for
  // the "postgresql" provider rejects the SQLite driver adapter.
  const url = process.env.DATABASE_URL;
  if (!url || !(url.startsWith("postgres://") || url.startsWith("postgresql://"))) {
    throw new Error(
      "DATABASE_URL must be a Postgres connection string (postgres://…). " +
        "On Vercel it is injected by the Neon integration; locally set it in .env."
    );
  }
  const adapter = new PrismaPg({ connectionString: url });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function getSettings(): Promise<Record<string, string>> {
  const rows = await prisma.setting.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}
