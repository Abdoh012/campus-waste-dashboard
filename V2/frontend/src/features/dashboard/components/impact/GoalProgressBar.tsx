import { clampPercent, formatPercent } from "@/shared/utils/format";

// Width uses the exact percentage; the caption rounds to whole numbers, like the PHP
// template (min(100, max(0, kg / 10 * 100)) for the bar, number_format(..., 0) for the label).
export function GoalProgressBar({ percent }: { percent: number }) {
  const width = Math.round(clampPercent(percent) * 100) / 100;

  return (
    <>
      <div className="progress-track">
        <span style={{ width: `${width}%` }} />
      </div>
      <div className="progress-caption">
        <span>Progress toward 10 kg goal</span>
        <strong>{formatPercent(width)}</strong>
      </div>
    </>
  );
}
