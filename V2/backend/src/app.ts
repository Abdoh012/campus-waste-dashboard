import cors from "@fastify/cors";
import Fastify, { type FastifyInstance } from "fastify";
import { env } from "./config/env.js";
import { registerErrorHandler } from "./lib/errors.js";
import { dashboardRoutes } from "./routes/dashboard.js";

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({ logger: true });

  await app.register(cors, { origin: env.CORS_ORIGIN });
  registerErrorHandler(app);

  app.get("/health", async () => ({ status: "ok" }));
  await app.register(dashboardRoutes, { prefix: "/api" });

  return app;
}
