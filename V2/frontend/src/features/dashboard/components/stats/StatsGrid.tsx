import type { DashboardSummary } from "@green-campus/shared";
import { formatNumber, formatWeight } from "@/shared/utils/format";
import { STAT_CARDS } from "../../constants";
import type { DashboardStatKey } from "../../types";
import { StatCard } from "./StatCard";

export function StatsGrid({ summary }: { summary: DashboardSummary }) {
  const values: Record<DashboardStatKey, string> = {
    points: formatNumber(summary.points),
    recyclingCount: formatNumber(summary.recyclingCount),
    libraryCount: formatNumber(summary.libraryCount),
    recycledKg: formatWeight(summary.recycledKg),
  };

  return (
    <div className="stats-grid">
      {STAT_CARDS.map((card) => (
        <StatCard
          key={card.key}
          icon={card.icon}
          label={card.label}
          value={values[card.key]}
          foot={card.foot}
          unit={card.unit}
        />
      ))}
    </div>
  );
}
