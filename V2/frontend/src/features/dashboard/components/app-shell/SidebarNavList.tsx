import { NAV_SECTIONS } from "../../constants";
import { SidebarNavLink } from "./SidebarNavLink";

export function SidebarNavList() {
  return (
    <nav className="side-nav" aria-label="Main navigation">
      {NAV_SECTIONS.map((section) => (
        <div key={section.heading}>
          <div className={section.accent ? "nav-heading green-heading" : "nav-heading"}>
            {section.heading}
          </div>
          {section.items.map((item) => (
            <SidebarNavLink key={item.label} item={item} />
          ))}
        </div>
      ))}
    </nav>
  );
}
