import { Prisma, PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

// On serverless platforms (Vercel) the filesystem is read-only except /tmp.
// We ship a pre-seeded SQLite file (prisma/dev.db) in the deployment, copy it
// to /tmp on cold start, and point Prisma there so reads AND writes work.
// Writes are ephemeral per instance (reset on cold start) — perfect for a demo.
function resolveDatasourceUrl(): string | undefined {
  const isServerless = !!(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (!isServerless) return undefined; // local dev uses DATABASE_URL from .env

  const tmpDb = "/tmp/aboron.db";
  if (!fs.existsSync(tmpDb)) {
    const bundled = path.join(process.cwd(), "prisma", "dev.db");
    try {
      fs.copyFileSync(bundled, tmpDb);
    } catch (err) {
      console.error("Failed to copy seeded SQLite db to /tmp:", err);
    }
  }
  return `file:${tmpDb}`;
}

const datasourceUrl = resolveDatasourceUrl();

const options: Prisma.PrismaClientOptions = { log: ["error", "warn"] };
if (datasourceUrl) {
  options.datasources = { db: { url: datasourceUrl } };
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient(options);

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
