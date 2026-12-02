import { formatActivityDate, formatPointsChange } from "@/shared/utils/format";

export function ActivityItem({
  description,
  createdAt,
  pointsChange,
}: {
  description: string;
  createdAt: string;
  pointsChange: number;
}) {
  return (
    <div className="activity-item">
      <span className="activity-dot">•</span>
      <div className="activity-description">
        <strong>{description}</strong>
        <small>{formatActivityDate(createdAt)}</small>
      </div>
      <b className={pointsChange >= 0 ? "positive" : "negative"}>
        {formatPointsChange(pointsChange)}
      </b>
    </div>
  );
}
