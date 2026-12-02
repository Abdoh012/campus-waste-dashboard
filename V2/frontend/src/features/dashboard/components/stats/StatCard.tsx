export function StatCard({
  icon,
  label,
  value,
  foot,
  unit,
}: {
  icon: string;
  label: string;
  value: string;
  foot: string;
  unit?: string;
}) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{icon}</div>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">
        {value}
        {unit ? <> <small>{unit}</small></> : null}
      </strong>
      <span className="stat-foot">{foot}</span>
    </article>
  );
}
