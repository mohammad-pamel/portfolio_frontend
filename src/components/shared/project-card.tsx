import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { FiExternalLink } from "react-icons/fi";
import Image from "@/components/shared/safe-image";
import { card, chip, ctaSmallPrimary, ctaSmallSecondary } from "@/lib/styles";
import type { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  const repos = [
    { key: "frontend", label: "Frontend", url: project.frontendGithubUrl },
    { key: "backend", label: "Backend", url: project.backendGithubUrl },
  ].filter((repo): repo is { key: string; label: string; url: string } =>
    Boolean(repo.url),
  );

  return (
    <article className={`${card} flex h-full flex-col overflow-hidden`}>
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} details`}
        className="relative block aspect-[16/10] border-b border-line bg-surface-2"
      >
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-4xl font-bold text-muted/40">
            {project.title.charAt(0)}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        {project.shortDescription && (
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-justify hyphens-auto text-muted ">
            {project.shortDescription}
          </p>
        )}

        {project.skills.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.skills.slice(0, 5).map((skill) => (
              <li key={skill.id} className={chip}>
                {skill.name}
              </li>
            ))}
          </ul>
        )}

        <div className="grid grid-cols-[1.2fr_1.2fr_0.2fr_0.2fr] items-center gap-2 pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaSmallPrimary}
            >
              Live
              <FiExternalLink size={13} aria-hidden />
            </a>
          )}
          <Link href={`/projects/${project.slug}`} className={ctaSmallSecondary}>
            Details
          </Link>
          {repos.map((repo) => (
            <a
              key={repo.key}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={repos.length > 1 ? `${repo.label} code on GitHub` : "Code on GitHub"}
              title={repos.length > 1 ? `${repo.label} code` : "GitHub repo"}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <FaGithub size={16} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
