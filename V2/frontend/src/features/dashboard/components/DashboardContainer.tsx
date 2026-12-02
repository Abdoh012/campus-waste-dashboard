"use client";

import { ActivityCard } from "./activity/ActivityCard";
import { AppShellContainer } from "./app-shell/AppShellContainer";
import { DashboardErrorState } from "./DashboardErrorState";
import { DashboardPendingState } from "./DashboardPendingState";
import { ImpactCard } from "./impact/ImpactCard";
import { PageFooter } from "./PageFooter";
import { StatsGrid } from "./stats/StatsGrid";
import { WelcomePanelContainer } from "./welcome-panel/WelcomePanelContainer";
import { useDashboardSummary } from "../hooks/useDashboardSummary";

// DashboardContainer: owns the dashboard request and composes the shell plus its sections.
export function DashboardContainer() {
  const { data, isPending, isError, error, refetch } = useDashboardSummary();

  if (isPending) return <DashboardPendingState />;
  if (isError) return <DashboardErrorState error={error} onRetry={() => void refetch()} />;

  return (
    <AppShellContainer student={data.student}>
      <section className="content">
        <WelcomePanelContainer summary={data} />

        <div className="section-title">
          <div>
            <span className="eyebrow dark-eyebrow">YOUR PROGRESS</span>
            <h3>Your Green Activities</h3>
          </div>
          <span className="muted">Updated from your account</span>
        </div>

        <StatsGrid summary={data} />

        <div className="lower-grid">
          <ImpactCard recycledKg={data.recycledKg} progressPercent={data.progressPercent} />
          <ActivityCard activities={data.activities} />
        </div>

        <PageFooter />
      </section>
    </AppShellContainer>
  );
}
