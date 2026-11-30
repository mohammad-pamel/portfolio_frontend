import { FiCalendar, FiMapPin } from "react-icons/fi";
import EmptyNote from "@/components/shared/empty-note";
import Section from "@/components/shared/section";
import { chip } from "@/lib/styles";
import { extractTech, formatRange, splitDescription } from "@/lib/utils";
import type { Experience } from "@/types";

export default function ExperienceSection({ items }: { items: Experience[] }) {
  return (
    <Section id="experience" title="Work Experience" description="Where I have worked and what I delivered.">
      {items.length === 0 ? (
        <EmptyNote />
      ) : (
        <ol className="space-y-6">
          {items.map((item, index) => {
            const { body, tech } = extractTech(item.description);
            const { paragraphs, bullets } = splitDescription(body);
            const range = formatRange(item.startDate, item.endDate, item.isCurrent);
            const isLast = index === items.length - 1;

            return (
              <li key={item.id} className="relative pl-10">
                <span aria-hidden className="absolute left-0 top-8 size-3 rounded-full bg-accent" />
                {!isLast && (
                  <span aria-hidden className="absolute left-[5.5px] top-12 -bottom-14 w-px bg-line" />
                )}

                <article className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight">{item.position}</h3>
                    {range && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3.5 py-1.5 font-mono text-xs text-muted">
                        <FiCalendar size={13} aria-hidden />
                        {range}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1 text-sm font-medium text-accent">
                      {item.company}
                    </span>
                    {item.employmentType && (
                      <span className="font-mono text-xs text-muted">{item.employmentType}</span>
                    )}
                    {item.location && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                        <FiMapPin size={12} aria-hidden />
                        {item.location}
                      </span>
                    )}
                  </div>

                  {(paragraphs.length > 0 || bullets.length > 0) && (
                    <div className="mt-4 space-y-3 text-sm leading-7 text-muted md:text-base">
                      {paragraphs.map((paragraph, i) => (
                        <p key={`p-${i}`}>{paragraph}</p>
                      ))}
                      {bullets.length > 0 && (
                        <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
                          {bullets.map((bullet, i) => (
                            <li key={`b-${i}`}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {tech.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-5">
                      {tech.map((name) => (
                        <li key={name} className={chip}>
                          {name}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
}
