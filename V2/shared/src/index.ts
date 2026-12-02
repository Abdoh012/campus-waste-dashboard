import { z } from "zod";

export const activitySchema = z.object({
  activityType: z.string(),
  description: z.string(),
  pointsChange: z.number(),
  createdAt: z.string(),
});

export const studentSchema = z.object({
  studentId: z.number(),
  fullName: z.string(),
  academicNumber: z.string(),
  programName: z.string(),
  departmentId: z.number().nullable(),
});

export const dashboardSummarySchema = z.object({
  student: studentSchema,
  points: z.number(),
  recyclingCount: z.number(),
  libraryCount: z.number(),
  recycledKg: z.number(),
  progressPercent: z.number(),
  activities: z.array(activitySchema),
});

export const apiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
  }),
});

export type Activity = z.infer<typeof activitySchema>;
export type Student = z.infer<typeof studentSchema>;
export type DashboardSummary = z.infer<typeof dashboardSummarySchema>;
export type ApiError = z.infer<typeof apiErrorSchema>;
