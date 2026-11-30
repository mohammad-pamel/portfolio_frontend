import type { Metadata } from "next";
import { SkillsAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Skills" };

export default function Page() {
  return <SkillsAdmin />;
}
