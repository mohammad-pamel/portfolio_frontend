import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ContactForm from "@/components/client/contact-form";
import Section from "@/components/shared/section";
import SocialIcon from "@/components/shared/social-icon";
import type { Profile, SocialLink } from "@/types";

interface ContactSectionProps {
  profile: Profile;
  socials: SocialLink[];
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        {href ? (
          <a href={href} className="break-words font-medium hover:text-accent">
            {value}
          </a>
        ) : (
          <p className="font-medium">{value}</p>
        )}
      </div>
    </li>
  );
}

export default function ContactSection({ profile, socials }: ContactSectionProps) {
  return (
    <Section id="contact" title="Get In Touch" description="Tell me about your project or role. I usually reply within a day." >
      <div className="grid gap-8 mx-auto md:grid-cols-[1fr_1fr]">
        <div className="space-y-10 rounded-2xl border border-line bg-surface p-4 md:p-8">
          <ul className="space-y-5">
            {profile.email && (
              <InfoRow
                icon={<FiMail size={18} aria-hidden />}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
            )}
            {profile.phone && (
              <InfoRow
                icon={<FiPhone size={18} aria-hidden />}
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              />
            )}
            {profile.location && (
              <InfoRow
                icon={<FiMapPin size={18} aria-hidden />}
                label="Location"
                value={profile.location}
              />
            )}
          </ul>

          {socials.length > 0 && (
            <div>
              <h3 className="mb-3 text-lg font-semibold tracking-tight">
                Find me online
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 text-sm font-medium transition-colors hover:border-accent/50"
                    >
                      <SocialIcon platform={social.platform} />
                      <span className="capitalize">{social.label ?? social.platform}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4 md:p-8">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
