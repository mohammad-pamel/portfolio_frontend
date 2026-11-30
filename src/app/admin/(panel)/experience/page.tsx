import type { Metadata } from "next";
import { ExperienceAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Experience" };

export default function Page() {
  return <ExperienceAdmin />;
}
