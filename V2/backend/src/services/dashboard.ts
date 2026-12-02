import type { DashboardSummary } from "@green-campus/shared";
import { prisma } from "../db/prisma.js";
import { HttpError } from "../lib/errors.js";

// Mirrors the single PHP query block: student + wallet, confirmed recycling count/weight,
// completed material count, and the latest five ledger entries.
export async function getDashboardSummary(studentId: number): Promise<DashboardSummary> {
  const student = await prisma.student.findUnique({
    where: { studentId },
    include: { wallet: true },
  });

  if (!student) {
    throw new HttpError(404, "STUDENT_NOT_FOUND", `Student ${studentId} not found`);
  }

  const [recyclingCount, libraryCount, recycledAggregate, activities] = await Promise.all([
    prisma.recyclingTransaction.count({ where: { studentId, status: "confirmed" } }),
    prisma.materialTransaction.count({ where: { studentId, status: "completed" } }),
    prisma.recyclingTransaction.aggregate({
      where: { studentId, status: "confirmed" },
      _sum: { weightKg: true },
    }),
    prisma.pointsLedger.findMany({
      where: { studentId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const recycledKg = recycledAggregate._sum.weightKg?.toNumber() ?? 0;
  const progressPercent = Math.min(100, Math.max(0, (recycledKg / 10) * 100));

  return {
    student: {
      studentId: student.studentId,
      fullName: student.fullName,
      academicNumber: student.academicNumber,
      programName: student.programName,
      departmentId: student.departmentId,
    },
    points: student.wallet?.balance ?? 0,
    recyclingCount,
    libraryCount,
    recycledKg,
    progressPercent,
    activities: activities.map((entry) => ({
      activityType: entry.activityType,
      description: entry.description || entry.activityType,
      pointsChange: entry.pointsChange,
      createdAt: entry.createdAt.toISOString(),
    })),
  };
}
