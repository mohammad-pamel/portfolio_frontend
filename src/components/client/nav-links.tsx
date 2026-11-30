"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  links: { label: string; href: string }[];
}

const idOf = (href: string) => href.split("#")[1] ?? "home";

export default function NavLinks({ links }: NavLinksProps) {
  const pathname = usePathname();
  const [active, setActive] = useState("home");

  // Highlights the link of the section currently in view.
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = links
      .map((link) => document.getElementById(idOf(link.href)))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname, links]);

  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-1 rounded-full border border-line bg-surface/70 p-1 lg:flex"
    >
      {links.map((link) => {
        const current = pathname === "/" && active === idOf(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "location" : undefined}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm transition-colors",
              current ? "bg-accent/10 font-medium text-accent" : "text-muted hover:text-ink",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
