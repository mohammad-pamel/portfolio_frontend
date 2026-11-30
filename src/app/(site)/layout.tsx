import type { Metadata } from "next";
import { getProfile } from "@/api/public.api";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const name = profile?.fullName ?? "Portfolio";
  const title = profile ? `${profile.fullName} | ${profile.title}` : "Portfolio";
  const description = profile?.shortBio ?? undefined;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: { default: title, template: `%s | ${name}` },
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: profile?.profileImage ? [profile.profileImage] : undefined,
    },
  };
}

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
