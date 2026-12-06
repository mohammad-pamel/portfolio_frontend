import type { Metadata } from "next";
import Image from "@/components/shared/safe-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import { getProjectBySlug, getPublishedProjects } from "@/api/public.api";
import SkillIcon from "@/components/shared/skill-icon";
import TextBody from "@/components/shared/text-body";
import { ctaPrimary, ctaSecondary } from "@/lib/styles";
import {
  findSection,
  formatRange,
  parseSections,
  type TextSection,
} from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.shortDescription ?? undefined,
    openGraph: {
      title: project.title,
      description: project.shortDescription ?? undefined,
      images: project.thumbnail ? [project.thumbnail] : undefined,
    },
  };
}

// Headings the admin can use inside the project description (see README).
const slots = [
  { label: "Why I built it", pattern: /purpose|why|motivation|objective|goal/i },
  { label: "Who it’s for", pattern: /audience|who|users?|client|target/i },
  { label: "My responsibilities", pattern: /responsib|role|contribution/i },
  { label: "Key features", pattern: /feature|highlight|unique|functionalit/i },
];

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const parsed = parseSections(project.description);

  const taken = new Set<TextSection>();
  const known = slots
    .map((slot) => {
      const section = findSection(
        parsed.sections.filter((item) => !taken.has(item)),
        slot.pattern,
      );
      if (section) taken.add(section);
      return section ? { label: slot.label, section } : null;
    })
    .filter((item): item is { label: string; section: TextSection } => item !== null);
  const extra = parsed.sections.filter((section) => !taken.has(section));

  const dates = formatRange(project.startDate, project.endDate);
  const repos = [
    { label: "Frontend code", url: project.frontendGithubUrl },
    { label: "Backend code", url: project.backendGithubUrl },
  ].filter((repo): repo is { label: string; url: string } => Boolean(repo.url));

  return (
    <article className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent"
        >
          <FiArrowLeft size={15} aria-hidden />
          All projects
        </Link>

        <header className="mb-10 mt-6 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          {project.shortDescription && (
            <p className="mt-4 text-lg text-justify hyphens-auto leading-8 text-muted">{project.shortDescription}</p>
          )}

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaPrimary}
              >
                Live preview
                <FiExternalLink size={15} aria-hidden />
              </a>
            )}
            {repos.map((repo) => (
              <a
                key={repo.label}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaSecondary}
              >
                <FaGithub size={16} aria-hidden />
                {repo.label}
              </a>
            ))}
          </div>
        </header>

        {project.thumbnail && (
          <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              priority
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-contain"
            />
          </div>
        )}

        <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="space-y-10">
            {parsed.intro.length > 0 && (
              <div>
                <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight">
                  Overview
                </h2>
                <TextBody section={{ paragraphs: parsed.intro, bullets: [] }} className="md:text-lg md:leading-8 text-justify hyphens-auto" />
              </div>
            )}

            {[...known, ...extra.map((section) => ({ label: section.title, section }))].map(
              ({ label, section }) => (
                <div key={label}>
                  <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight">
                    {label}
                  </h2>
                  <TextBody section={section} />
                </div>
              ),
            )}
          </div>

          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {project.skills.length > 0 && (
              <div>
                <h2 className="mb-3 font-display text-lg font-semibold tracking-tight">
                  Tech used
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm"
                    >
                      <SkillIcon name={skill.name} icon={skill.icon} size={16} />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.categories.length > 0 && (
              <div>
                <h2 className="mb-3 font-display text-lg font-semibold tracking-tight">
                  Type
                </h2>
                <p className="text-sm text-muted">
                  {project.categories.map((category) => category.name).join(", ")}
                </p>
              </div>
            )}

            {dates && (
              <div>
                <h2 className="mb-3 font-display text-lg font-semibold tracking-tight">
                  Timeline
                </h2>
                <p className="text-sm text-muted">{dates}</p>
              </div>
            )}
          </aside>
        </div>

        {project.galleryImages.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">
              Screenshots
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {project.galleryImages.map((image) => (
                <div
                  key={image.id}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <Image
                    src={image.url}
                    alt={image.altText ?? `${project.title} screenshot`}
                    fill
                    sizes="(min-width: 1152px) 540px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
