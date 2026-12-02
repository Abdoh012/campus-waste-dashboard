import { formatWeight } from "@/shared/utils/format";
import { GoalProgressBar } from "./GoalProgressBar";

export function ImpactCard({
  recycledKg,
  progressPercent,
}: {
  recycledKg: number;
  progressPercent: number;
}) {
  return (
    <section className="content-card impact-card">
      <div className="card-heading">
        <div>
          <span className="eyebrow dark-eyebrow">ENVIRONMENTAL IMPACT</span>
          <h3>Your contribution</h3>
        </div>
        <span className="leaf-badge">☘ Green action</span>
      </div>

      <div className="impact-content">
        <div className="impact-illustration">♻</div>
        <div>
          <strong>{formatWeight(recycledKg)} kg</strong>
          <p>of materials recycled through confirmed transactions.</p>
        </div>
      </div>

      <GoalProgressBar percent={progressPercent} />
    </section>
  );
}
