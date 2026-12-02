import "dotenv/config";
import { z } from "zod";
import { PLACEHOLDER_DATABASE_URL } from "./database-url.js";

const envSchema = z.object({
  DATABASE_URL: z
    .string()
    .min(1)
    .refine((value) => value !== PLACEHOLDER_DATABASE_URL, {
      message:
        "DATABASE_URL is still the prisma validate/generate placeholder. Set a real connection string in backend/.env.",
    }),
  PORT: z.coerce.number().int().positive().default(4000),
  DEMO_STUDENT_ID: z.coerce.number().int().positive().default(1),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

export const env = envSchema.parse(process.env);
