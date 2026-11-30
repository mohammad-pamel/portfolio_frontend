import type { Metadata } from "next";
import { SocialLinksAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Social links" };

export default function Page() {
  return <SocialLinksAdmin />;
}
