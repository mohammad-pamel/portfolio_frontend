import type { Metadata } from "next";
import ProjectManager from "@/components/admin/project-manager";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  return <ProjectManager />;
}
