import "dotenv/config";
import { defineConfig } from "prisma/config";
import { PLACEHOLDER_DATABASE_URL } from "./src/config/database-url.js";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DATABASE_URL ?? PLACEHOLDER_DATABASE_URL,
  },
});
