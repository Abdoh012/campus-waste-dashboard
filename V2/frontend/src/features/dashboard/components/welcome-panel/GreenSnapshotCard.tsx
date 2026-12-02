import { formatNumber } from "@/shared/utils/format";

export function GreenSnapshotCard({
  points,
  recyclingCount,
  libraryCount,
}: {
  points: number;
  recyclingCount: number;
  libraryCount: number;
}) {
  return (
    <div className="welcome-side">
      <span className="eyebrow">YOUR GREEN SNAPSHOT</span>
      <div className="snapshot-row">
        <span>{"♧ \u00A0 Green points"}</span>
        <strong>{formatNumber(points)}</strong>
      </div>
      <div className="snapshot-row">
        <span>{"♻ \u00A0 Recycling activities"}</span>
        <strong>{formatNumber(recyclingCount)}</strong>
      </div>
      <div className="snapshot-row">
        <span>{"▤ \u00A0 Library exchanges"}</span>
        <strong>{formatNumber(libraryCount)}</strong>
      </div>
    </div>
  );
}
