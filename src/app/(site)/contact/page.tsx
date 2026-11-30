import type { Metadata } from "next";
import { getActiveSocialLinks, getProfile } from "@/api/public.api";
import ContactSection from "@/components/sections/contact";
import { fallbackProfile } from "@/lib/fallback";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send me a message about your project or role.",
};

export default async function ContactPage() {
  const [profile, socials] = await Promise.all([
    getProfile(),
    getActiveSocialLinks(),
  ]);

  return <ContactSection profile={profile ?? fallbackProfile} socials={socials} />;
}
