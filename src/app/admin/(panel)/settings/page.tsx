import type { Metadata } from "next";
import { SiteSettingsAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Site settings" };

export default function Page() {
  return <SiteSettingsAdmin />;
}
