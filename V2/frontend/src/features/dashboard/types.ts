export type DashboardNavItem = {
  label: string;
  icon: string;
  active?: boolean;
  badge?: string;
  title?: string;
};

export type DashboardNavSection = {
  heading: string;
  accent?: boolean;
  items: readonly DashboardNavItem[];
};

export type DashboardStatKey = "points" | "recyclingCount" | "libraryCount" | "recycledKg";

export type DashboardStatCardConfig = {
  key: DashboardStatKey;
  icon: string;
  label: string;
  foot: string;
  unit?: string;
};
