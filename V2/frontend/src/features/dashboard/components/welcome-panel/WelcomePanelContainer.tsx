import type { DashboardSummary } from "@green-campus/shared";
import { GreenSnapshotCard } from "./GreenSnapshotCard";
import { WelcomeIntro } from "./WelcomeIntro";

export function WelcomePanelContainer({ summary }: { summary: DashboardSummary }) {
  return (
    <div className="welcome-panel">
      <WelcomeIntro
        fullName={summary.student.fullName}
        academicNumber={summary.student.academicNumber}
        programName={summary.student.programName}
      />
      <GreenSnapshotCard
        points={summary.points}
        recyclingCount={summary.recyclingCount}
        libraryCount={summary.libraryCount}
      />
    </div>
  );
}
