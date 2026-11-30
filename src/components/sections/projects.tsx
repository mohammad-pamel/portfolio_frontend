import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import EmptyNote from "@/components/shared/empty-note";
import ProjectCard from "@/components/shared/project-card";
import Section from "@/components/shared/section";
import { ctaSecondary } from "@/lib/styles";
import type { Project } from "@/types";

export default function Projects({ projects }: { projects: Project[] }) {
  const total = projects.length;
  // Show 6 or 3 cards so the grid never ends with an empty slot.
  const count = total >= 6 ? 6 : total >= 3 ? 3 : total;
  const shown = projects.slice(0, count);

  const gridClass =
    count >= 3
      ? "grid gap-6 lg:grid-cols-3"
      : count === 2
        ? "grid gap-6 md:grid-cols-2"
        : "grid max-w-md gap-6";

  return (
    <Section id="projects" title="Featured Projects" description="Selected work, with live links and source code.">
      {total === 0 ? (
        <EmptyNote />
      ) : (
        <>
          <div className={gridClass}>
            {shown.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {total > count && (
            <div className="mt-10 flex justify-center">
              <Link href="/projects" className={ctaSecondary}>
                View all {total} projects
                <FiArrowRight size={15} aria-hidden />
              </Link>
            </div>
          )}
        </>
      )}
    </Section>
  );
}
