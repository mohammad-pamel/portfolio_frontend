import Link from "next/link";
import { FiHeart, FiMail } from "react-icons/fi";
import { getActiveSocialLinks, getProfile } from "@/api/public.api";
import SocialIcon from "@/components/shared/social-icon";
import { filterLinks, getVisibleSections } from "@/lib/sections";
import type { NavLink } from "./nav-links";

const footerLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Education", href: "/#education", section: "education" },
  { label: "Reviews", href: "/#reviews", section: "reviews" },
  { label: "Contact", href: "/#contact" },
];

const iconButton =
  "flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white";

export default async function Footer() {
  const [profile, socials, visible] = await Promise.all([
    getProfile(),
    getActiveSocialLinks(),
    getVisibleSections(),
  ]);
  const links = filterLinks(footerLinks, visible);

  const name = profile?.fullName ?? "Portfolio";
  const brand = name.split(" ")[2];
  const tagline = profile
    ? profile.location
      ? `${profile.title} based in ${profile.location}.`
      : profile.title
    : "";

  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-10 py-12 md:grid-cols-[1fr_auto_1fr]">
          <div>
            <Link href="/" className="font-display text-3xl font-bold tracking-tight">
              {brand}
              <span className="text-accent-light">.dev</span>
            </Link>
            {tagline && (
              <p className="mt-3 max-w-xs leading-7 text-white/60">{tagline}</p>
            )}
          </div>

          <nav aria-label="Footer" className="grid md:flex md:flex-wrap gap-x-7 gap-y-3 md:justify-center">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/75 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap gap-3 md:justify-end">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label ?? social.platform}
                className={iconButton}
              >
                <SocialIcon platform={social.platform} />
              </a>
            ))}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email" className={iconButton}>
                <FiMail size={18} aria-hidden />
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2">
            Designed &amp; Built with
            <FiHeart size={14} aria-hidden className="text-accent-light" />
            <span>

            by {name}
            </span>
          </p>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
