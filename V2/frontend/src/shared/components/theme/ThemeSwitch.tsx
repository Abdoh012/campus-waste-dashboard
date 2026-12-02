"use client";

import { useTheme } from "next-themes";
import { useIsMounted } from "@/shared/hooks/useIsMounted";
import { THEME_OPTIONS } from "./constants";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const isMounted = useIsMounted();

  // The stored theme is unknown during SSR, so the default option is shown until mounted.
  const selected = isMounted ? (theme === "system" ? "auto" : theme) : "light";

  return (
    <div className="theme-switch" aria-label="Theme selection">
      {THEME_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={option.value === selected ? "theme-option selected" : "theme-option"}
          onClick={() => setTheme(option.value === "auto" ? "system" : option.value)}
        >
          {option.icon} <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
