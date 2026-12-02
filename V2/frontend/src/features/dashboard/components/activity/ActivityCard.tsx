import type { Activity } from "@green-campus/shared";
import { ActivityItem } from "./ActivityItem";

export function ActivityCard({ activities }: { activities: readonly Activity[] }) {
  return (
    <section className="content-card activity-card">
      <div className="card-heading">
        <div>
          <span className="eyebrow dark-eyebrow">RECENT ACTIVITY</span>
          <h3>Latest transactions</h3>
        </div>
        <a href="#" className="text-link">
          View all
        </a>
      </div>

      {activities.length === 0 ? (
        <div className="empty-state">
          <span>☘</span>
          <strong>No activity yet</strong>
          <p>Your recycling and library transactions will appear here.</p>
        </div>
      ) : (
        <div className="activity-list">
          {activities.map((activity, index) => (
            <ActivityItem
              key={`${activity.createdAt}-${index}`}
              description={activity.description}
              createdAt={activity.createdAt}
              pointsChange={activity.pointsChange}
            />
          ))}
        </div>
      )}
    </section>
  );
}
