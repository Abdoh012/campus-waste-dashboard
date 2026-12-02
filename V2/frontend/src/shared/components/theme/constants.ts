export const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: "☼" },
  { value: "dark", label: "Dark", icon: "☾" },
  { value: "auto", label: "Auto", icon: "▣" },
] as const;

export type ThemeOptionValue = (typeof THEME_OPTIONS)[number]["value"];
