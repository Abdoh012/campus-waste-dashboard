"use client";

import { useTheme } from "next-themes";
import { useIsMounted } from "@/shared/hooks/useIsMounted";
import { formatTodayDate, getInitial } from "@/shared/utils/format";

export function TopbarActions({ fullName }: { fullName: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useIsMounted();

  // Computed after hydration so the server and client markup always agree.
  const today = isMounted ? formatTodayDate() : "";

  return (
    <div className="top-actions">
      <div className="date-pill">
        {"▦ "}
        <span>{today}</span>
      </div>
      <button
        type="button"
        className="icon-button"
        aria-label="Toggle theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        ☾
      </button>
      <button type="button" className="icon-button" aria-label="Notifications">
        ♧
      </button>
      <button type="button" className="profile-button" aria-label="Profile">
        <span className="avatar small">{getInitial(fullName)}</span>⌄
      </button>
    </div>
  );
}
