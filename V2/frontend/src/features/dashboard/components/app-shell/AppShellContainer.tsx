"use client";

import type { Student } from "@green-campus/shared";
import { useState, type ReactNode } from "react";
import { BRAND } from "../../constants";
import { SidebarAccountBar } from "./SidebarAccountBar";
import { SidebarNavList } from "./SidebarNavList";
import { StudentIdentityCard } from "./StudentIdentityCard";
import { Topbar } from "./Topbar";

// AppShellContainer: the fixed sidebar + topbar frame around the dashboard content.
export function AppShellContainer({
  student,
  children,
}: {
  student: Student;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={menuOpen ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="brand-mark">{BRAND.mark}</div>
          <div className="brand-name">
            {BRAND.name}
            <br />
            <small>{BRAND.sub}</small>
          </div>
        </div>

        <StudentIdentityCard
          fullName={student.fullName}
          academicNumber={student.academicNumber}
          programName={student.programName}
        />

        <SidebarNavList />
        <SidebarAccountBar />
      </aside>

      <main className="main-area">
        <Topbar
          fullName={student.fullName}
          onToggleMenu={() => setMenuOpen((open) => !open)}
        />
        {children}
      </main>
    </div>
  );
}
