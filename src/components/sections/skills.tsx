import EmptyNote from "@/components/shared/empty-note";
import Section from "@/components/shared/section";
import SkillIcon from "@/components/shared/skill-icon";
import type { SkillCategoryGroup } from "@/types";

const bars = [
  "bg-accent",
  "bg-emerald-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-pink-500",
  "bg-violet-500",
];

export default function Skills({ categories }: { categories: SkillCategoryGroup[] }) {
  const groups = categories.filter((category) => category.skills.length > 0);

  return (
    <Section id="skills" title="Tech Stacks" description="Languages, frameworks and tools I work with.">
      {groups.length === 0 ? (
        <EmptyNote />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((group, index) => (
            <article
              key={group.id}
              className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 md:p-8"
            >
              <div className="flex items-stretch gap-3">
                <span aria-hidden className={`w-1 rounded-full ${bars[index % bars.length]}`} />
                <div>
                  <h3 className="text-lg font-semibold">{group.name}</h3>
                  {group.description && (
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {group.description}
                    </p>
                  )}
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-5">
                {group.skills.map((skill) => (
                  <li key={skill.id} className="w-[72px] text-center">
                    <span className="mx-auto flex size-14 items-center justify-center rounded-xl border border-line bg-surface-2">
                      <SkillIcon name={skill.name} icon={skill.icon} size={28} />
                    </span>
                    <span className="mt-2 block font-mono text-[11px] leading-tight text-muted">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
