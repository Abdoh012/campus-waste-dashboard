import { ThemeSwitch } from "@/shared/components/theme/ThemeSwitch";

export function SidebarAccountBar() {
  return (
    <div className="sidebar-bottom">
      <ThemeSwitch />
      <a className="signout" href="#">
        ⇥ <span>Sign out</span>
      </a>
    </div>
  );
}
