/**
 * Prisma CLI configuration. Loads .env first, then .env.development if DATABASE_URL is not set,
 * so that `prisma db push`, `prisma db seed`, etc. work without a root .env file.
 */
import { config } from "dotenv";

config(); // load .env from project root
if (!process.env.DATABASE_URL) {
  config({ path: ".env.development" });
}

import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"),
  },
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
});
