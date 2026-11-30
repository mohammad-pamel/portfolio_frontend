import type { Metadata } from "next";
import { ProjectCategoriesAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Project categories" };

export default function Page() {
  return <ProjectCategoriesAdmin />;
}
