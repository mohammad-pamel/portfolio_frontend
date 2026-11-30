import type { Metadata } from "next";
import { SkillCategoriesAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Skill categories" };

export default function Page() {
  return <SkillCategoriesAdmin />;
}
