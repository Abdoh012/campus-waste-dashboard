import "dotenv/config";
import { prisma } from "../src/db/prisma.js";

const STUDENT_ID = 1;

async function seed(): Promise<void> {
  await prisma.student.upsert({
    where: { studentId: STUDENT_ID },
    update: {
      academicNumber: "STU1001",
      fullName: "Demo Student",
      programName: "Information Technology Program",
      departmentId: 1,
    },
    create: {
      studentId: STUDENT_ID,
      academicNumber: "STU1001",
      fullName: "Demo Student",
      programName: "Information Technology Program",
      departmentId: 1,
    },
  });

  await prisma.wallet.upsert({
    where: { studentId: STUDENT_ID },
    update: { balance: 250 },
    create: { studentId: STUDENT_ID, balance: 250 },
  });

  const recycling = await prisma.recyclingTransaction.findFirst({ where: { studentId: STUDENT_ID } });
  if (!recycling) {
    await prisma.recyclingTransaction.create({
      data: { studentId: STUDENT_ID, status: "confirmed", weightKg: 1.5 },
    });
  }

  const material = await prisma.materialTransaction.findFirst({ where: { studentId: STUDENT_ID } });
  if (!material) {
    await prisma.materialTransaction.create({ data: { studentId: STUDENT_ID, status: "completed" } });
  }

  const ledger = await prisma.pointsLedger.findFirst({ where: { studentId: STUDENT_ID } });
  if (!ledger) {
    await prisma.pointsLedger.create({
      data: {
        studentId: STUDENT_ID,
        activityType: "recycling",
        description: "Demo recycling activity",
        pointsChange: 50,
      },
    });
  }
}

seed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
