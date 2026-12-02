import type { DashboardNavItem } from "../../types";

// Placeholder destinations stay inert (href="#"): only the dashboard exists today.
export function SidebarNavLink({ item }: { item: DashboardNavItem }) {
  return (
    <a
      className={item.active ? "nav-link active" : "nav-link"}
      href="#"
      title={item.title}
      aria-current={item.active ? "page" : undefined}
    >
      <span className="nav-icon">{item.icon}</span>
      {item.label}
      {item.badge ? <em>{item.badge}</em> : null}
    </a>
  );
}
