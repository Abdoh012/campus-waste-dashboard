import type { DashboardNavSection, DashboardStatCardConfig } from "./types";

export const BRAND = {
  mark: "B",
  name: "BORG EL ARAB",
  sub: "TECHNOLOGICAL UNIVERSITY",
} as const;

export const NAV_SECTIONS: readonly DashboardNavSection[] = [
  {
    heading: "LEARN",
    items: [
      { label: "Home", icon: "⌂" },
      { label: "Courses", icon: "▤" },
      { label: "Notes", icon: "▧" },
      { label: "Assignments", icon: "✓" },
      { label: "Online exams", icon: "◷" },
      { label: "Results", icon: "▣" },
    ],
  },
  {
    heading: "GREEN CAMPUS",
    accent: true,
    items: [
      { label: "Green Dashboard", icon: "▦", active: true },
      { label: "Smart Recycling", icon: "♻", badge: "Next", title: "This page will be built next" },
      { label: "Green Library", icon: "▤", title: "This page will be built later" },
      { label: "My Green Wallet", icon: "◉" },
      { label: "Rewards Store", icon: "◇" },
      { label: "Leaderboard", icon: "♜" },
      { label: "My History", icon: "◷" },
    ],
  },
];

export const STAT_CARDS: readonly DashboardStatCardConfig[] = [
  { key: "points", icon: "◉", label: "Available points", foot: "Ready to redeem" },
  { key: "recyclingCount", icon: "♻", label: "Recycling activities", foot: "Confirmed deposits" },
  { key: "libraryCount", icon: "▤", label: "Library transactions", foot: "Completed exchanges" },
  { key: "recycledKg", icon: "☘", label: "Recycled weight", foot: "Confirmed recycling only", unit: "kg" },
];

export const FOOTER = {
  university: "Green Campus · Borg El Arab Technological University",
  tagline: "Building a more sustainable campus",
} as const;
