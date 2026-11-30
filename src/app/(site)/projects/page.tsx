import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { getPublishedProjects } from "@/api/public.api";
import EmptyNote from "@/components/shared/empty-note";
import ProjectCard from "@/components/shared/project-card";
import SectionHeading from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Projects",
  description: "All projects, with live links and source code.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent"
        >
          <FiArrowLeft size={14} aria-hidden />
          Back to home
        </Link>

        <SectionHeading
          title="All Projects"
          description="Everything I have built, with live links and source code."
        />

        {projects.length === 0 ? (
          <EmptyNote />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
