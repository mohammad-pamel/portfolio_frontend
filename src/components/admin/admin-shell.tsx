"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCpu,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiGrid,
  FiHome,
  FiInbox,
  FiLink,
  FiLock,
  FiLogOut,
  FiMail,
  FiMenu,
  FiSettings,
  FiStar,
  FiTag,
  FiTool,
  FiUser,
  FiX,
} from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import { cn } from "@/lib/utils";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
}

const AdminContext = createContext<AdminUser | null>(null);
export const useAdmin = () => useContext(AdminContext);

interface NavItem {
  href: string;
  label: string;
  icon: IconType;
  exact?: boolean;
}

const groups: { label: string; items: NavItem[] }[] = [
  { label: "Overview", items: [{ href: "/admin", label: "Dashboard", icon: FiHome, exact: true }] },
  {
    label: "Content",
    items: [
      { href: "/admin/profile", label: "Profile", icon: FiUser },
      { href: "/admin/resume", label: "Resume", icon: FiFileText },
      { href: "/admin/social-links", label: "Social links", icon: FiLink },
      { href: "/admin/skills", label: "Skills", icon: FiCpu },
      { href: "/admin/skill-categories", label: "Skill categories", icon: FiTag },
      { href: "/admin/experience", label: "Experience", icon: FiBriefcase },
      { href: "/admin/education", label: "Education", icon: FiBookOpen },
      { href: "/admin/certificates", label: "Certificates", icon: FiAward },
      { href: "/admin/services", label: "Services", icon: FiTool },
      { href: "/admin/testimonials", label: "Testimonials", icon: FiStar },
    ],
  },
  {
    label: "Projects",
    items: [
      { href: "/admin/projects", label: "Projects", icon: FiFolder },
      { href: "/admin/project-categories", label: "Project categories", icon: FiGrid },
    ],
  },
  {
    label: "Inbox",
    items: [
      { href: "/admin/messages", label: "Messages", icon: FiInbox },
      { href: "/admin/emails", label: "Emails", icon: FiMail },
    ],
  },
  {
    label: "Account",
    items: [
      { href: "/admin/settings", label: "Site settings", icon: FiSettings },
      { href: "/admin/password", label: "Password", icon: FiLock },
    ],
  },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    adminApi
      .get<AdminUser>("/auth/me")
      .then(setAdmin)
      .catch(() => router.replace("/admin/login"));
  }, [router]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  async function logout() {
    try {
      await adminApi.post("/auth/logout");
    } finally {
      router.replace("/admin/login");
    }
  }

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted">
        Checking your session…
      </div>
    );
  }

  return (
    <AdminContext.Provider value={admin}>
      <div className="min-h-screen">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-surface px-4 lg:hidden">
          <span className="font-display font-semibold">Admin</span>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-line"
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </header>

        {menuOpen && (
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-20 bg-ink/40 lg:hidden"
          />
        )}

        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-30 flex w-64 flex-col overflow-y-auto border-r border-line bg-surface p-4 lg:translate-x-0",
            menuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <Link href="/admin" className="mb-6 px-2 font-display text-xl font-semibold tracking-tight">
            Admin panel
          </Link>

          <nav aria-label="Admin" className="flex-1 space-y-6">
            {groups.map((group) => (
              <div key={group.label}>
                <p className="mb-2 px-2 text-xs font-medium text-muted">{group.label}</p>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = item.exact
                      ? pathname === item.href
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors",
                            isActive ? "bg-accent/10 font-medium text-accent" : "text-ink/80 hover:bg-paper",
                          )}
                        >
                          <item.icon size={16} aria-hidden />
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-6 space-y-3 border-t border-line pt-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 px-2 text-sm text-muted hover:text-ink"
            >
              <FiExternalLink size={14} aria-hidden />
              View site
            </Link>
            <div className="px-2">
              <p className="truncate text-sm font-medium">{admin.name}</p>
              <p className="truncate text-xs text-muted">{admin.email}</p>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              className="flex w-full items-center gap-2 rounded-md border border-line px-3 py-2 text-sm hover:border-ink/40"
            >
              <FiLogOut size={14} aria-hidden />
              Log out
            </button>
          </div>
        </aside>

        <div className="lg:pl-64">
          <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-10">{children}</div>
        </div>
      </div>
    </AdminContext.Provider>
  );
}
