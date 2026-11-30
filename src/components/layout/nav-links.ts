import type { SectionKey } from "@/lib/sections";

export interface NavLink {
  label: string;
  href: string;
  section?: SectionKey;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Education", href: "/#education", section: "education" },
  { label: "Reviews", href: "/#reviews", section: "reviews" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Contact", href: "/#contact" },
];
