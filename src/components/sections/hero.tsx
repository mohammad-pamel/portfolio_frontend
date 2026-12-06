import Link from "next/link";
import { FiArrowRight, FiDownload, FiFileText } from "react-icons/fi";
import TypeWriter from "@/components/client/typewriter";
import Image from "@/components/shared/safe-image";
import SocialIcon from "@/components/shared/social-icon";
import type { ResumeLinks } from "@/lib/resume";
import { ctaPrimary, ctaSecondary, ctaSmallSecondary, iconButton, monoLabel } from "@/lib/styles";
import { splitRoles } from "@/lib/utils";
import type { Profile, SocialLink } from "@/types";
import { TypingText } from "../shared/typing-text";

interface HeroProps {
  profile: Profile;
  resume: ResumeLinks;
  socials: SocialLink[];
}

export default function Hero({ profile, resume, socials }: HeroProps) {
  const roles = splitRoles(profile.title);

  return (
    <section id="home" className="relative overflow-hidden py-14 md:py-24">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5  md:grid-cols-[1.1fr_0.9fr]">
        <div>
          {/* <p className="flex items-center gap-3 font-mono text-sm text-accent">
            <span aria-hidden className="h-px w-8 bg-accent/60" />
            <TypeWriter words={roles.length > 0 ? roles : [profile.title]} />
          </p> */}

<p className="flex items-center gap-3 font-mono text-sm text-accent">
  <span aria-hidden className="h-px w-8 bg-accent/60" />

  <TypingText text={profile.title || "Full Stack Developer"} />
</p>


          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I’m
            <br />
            <span className="text-accent">{profile.fullName}</span>
          </h1>

          {profile.shortBio && (
            <p className="mt-6 max-w-xl text-base leading-8 md:text-lg text-justify hyphens-auto  text-muted md:text-lg">
              {profile.shortBio}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#contact" className={ctaPrimary}>
              Let’s talk
              <FiArrowRight size={15} aria-hidden />
            </Link>
            {resume.view && (
              <a href={resume.view} target="_blank" rel="noopener noreferrer" className={ctaSecondary}>
                <FiFileText size={15} aria-hidden />
                Resume
              </a>
            )}
            {resume.download && (
              <a href={resume.download} aria-label="Download resume as PDF" title="Download PDF" className={`${iconButton} size-12!`}>
                <FiDownload size={16} aria-hidden />
              </a>
            )}
          </div>

          {socials.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className={monoLabel}>Find me on</span>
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
            </div>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-slate-900 shadow-[0_24px_70px_-24px_rgba(75,87,232,0.45)]">
            {profile.profileImage ? (
              <Image
                src={profile.profileImage}
                alt={profile.fullName}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            ) : (
              <span className="flex h-full items-center justify-center text-8xl font-bold text-white/20">
                {profile.fullName.charAt(0)}
              </span>
            )}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            {profile.isAvailable && (
              // <span className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full ${ctaSecondary} px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur-sm`}>
              //   <span aria-hidden className="size-2  rounded-full bg-emerald-400" />
              //   Available for Hire
              //   </span>

            <span className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full ${ctaSecondary} px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur-sm`}>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_3px_rgba(52,211,153,0.7)]" />
              </span>
              Available for Hire
            </span>

            )}

            {profile.yearsExperience > 0 && (
              <div className="absolute bottom-5 left-5 text-white">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                  Experience
                </p>
                <p className="mt-1 text-3xl font-bold">{profile.yearsExperience}+ Years</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
