import Link from "next/link";
import { FiTerminal } from "react-icons/fi";
import { getActiveResume, getProfile } from "@/api/public.api";
import MobileMenu from "@/components/client/mobile-menu";
import NavLinks from "@/components/client/nav-links";
import ThemeToggle from "@/components/client/theme-toggle";
import { getResumeLinks } from "@/lib/resume";
import { filterLinks, getVisibleSections } from "@/lib/sections";
import { navLinks } from "./nav-links";

export default async function Header() {
  const [profile, resume, visible] = await Promise.all([
    getProfile(),
    getActiveResume(),
    getVisibleSections(),
  ]);
  const links = filterLinks(navLinks, visible);
  // const name = profile?.fullName ?? "Portfolio";
  const name = profile?.fullName ?? "Portfolio";
  const brand = name.split(" ")[2];
  const resumeUrl = getResumeLinks(resume, profile?.resumeUrl).view;

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 md:px-8 lg:grid-cols-[1fr_auto_1fr]">
        {/* <Link href="/" className="truncate text-lg font-bold tracking-tight">
          {brand}
        </Link> */}

<Link
  href="/"
  className="group relative truncate text-lg font-bold tracking-tight"
>
  <span className="relative inline-block bg-gradient-to-r from-accent via-foreground to-accent bg-[length:200%_auto] bg-clip-text text-transparent transition-all duration-500 group-hover:animate-[gradient_3s_linear_infinite]">
    {brand}
  </span>
</Link>


        <NavLinks links={links} />

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent/15 lg:inline-flex"
            >
              <FiTerminal size={14} aria-hidden />
              init resume
            </a>
          )}
          <MobileMenu links={links} resumeUrl={resumeUrl} />
        </div>
      </div>
    </header>
  );
}
