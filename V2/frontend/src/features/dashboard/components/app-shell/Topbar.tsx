import { TopbarActions } from "./TopbarActions";
import { TopbarGreeting } from "./TopbarGreeting";

export function Topbar({
  fullName,
  onToggleMenu,
}: {
  fullName: string;
  onToggleMenu: () => void;
}) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="mobile-menu"
        aria-label="Open menu"
        onClick={onToggleMenu}
      >
        ☰
      </button>
      <TopbarGreeting fullName={fullName} />
      <TopbarActions fullName={fullName} />
    </header>
  );
}
