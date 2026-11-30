import type { Metadata } from "next";
import ProjectForm from "@/components/admin/project-form";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProjectForm projectId={id} />;
}
