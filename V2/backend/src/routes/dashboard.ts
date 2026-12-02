import type { FastifyPluginAsync } from "fastify";
import { dashboardSummarySchema } from "@green-campus/shared";
import { env } from "../config/env.js";
import { getDashboardSummary } from "../services/dashboard.js";

export const dashboardRoutes: FastifyPluginAsync = async (app) => {
  app.get("/dashboard", async () => {
    const summary = await getDashboardSummary(env.DEMO_STUDENT_ID);
    return dashboardSummarySchema.parse(summary);
  });
};
