import type { IconType } from "react-icons";
import { FiAward, FiBookOpen, FiCalendar, FiExternalLink, FiHome } from "react-icons/fi";
import EmptyNote from "@/components/shared/empty-note";
import Image from "@/components/shared/safe-image";
import Section from "@/components/shared/section";
import { monoLabel } from "@/lib/styles";
import { formatMonthYear, formatRange, splitDescription } from "@/lib/utils";
import type { Certification, Education } from "@/types";

interface Props {
  educations: Education[];
  certifications: Certification[];
}

const pad = (value: number) => String(value).padStart(2, "0");

function ColumnHeader({ icon: Icon, label, count }: { icon: IconType; label: string; count: number }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
        <Icon size={18} aria-hidden />
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{label}</span>
      <span className="font-mono text-xs text-muted">({pad(count)})</span>
    </div>
  );
}

const cardClass =
  "relative rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 md:p-7";

export default function EducationCertifications({ educations, certifications }: Props) {
  const hasEducation = educations.length > 0;
  const hasCertifications = certifications.length > 0;

  if (!hasEducation && !hasCertifications) return null;

  const both = hasEducation && hasCertifications;
  const title = both
    ? "Education & Certifications"
    : hasEducation
      ? "Education"
      : "Certifications";
  const description = both
    ? "Academic foundation paired with industry-recognized credentials."
    : hasEducation
      ? "My academic background."
      : "Courses and credentials I have completed.";

  return (
    <Section id="education" title={title} description={description}>
      <div className={both ? "grid gap-10 lg:grid-cols-2" : "grid max-w-3xl gap-10"}>
        {/* ---------------- Education ---------------- */}
        {hasEducation && (
        <div>
          <ColumnHeader icon={FiBookOpen} label="Education" count={educations.length} />
          {educations.length === 0 ? (
            <EmptyNote />
          ) : (
            <ul className="space-y-5">
              {educations.map((item, index) => {
                const { paragraphs, bullets } = splitDescription(item.description);
                const range = formatRange(item.startDate, item.endDate, item.isCurrent);

                return (
                  <li key={item.id} className={cardClass}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-3">
                        <span className="pt-0.5 font-mono text-xs text-muted/60">{pad(index + 1)}</span>
                        <div className="space-y-1.5">
                          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                            <FiHome size={13} aria-hidden />
                            {item.institution}
                          </p>
                          {range && (
                            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted">
                              <FiCalendar size={13} aria-hidden />
                              {range}
                            </p>
                          )}
                        </div>
                      </div>
                      {item.isCurrent && (
                        <span className="inline-flex items-center gap-2 rounded-md border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                          Ongoing
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">
                      {item.degree}
                      {item.fieldOfStudy && ` in ${item.fieldOfStudy}`}
                    </h3>
                    {item.location && <p className="mt-1 text-sm text-muted">{item.location}</p>}

                    {paragraphs.map((paragraph, i) => (
                      <p key={`p-${i}`} className="mt-3 text-sm leading-6 text-muted">
                        {paragraph}
                      </p>
                    ))}

                    {bullets.length > 0 && (
                      <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-2">
                        {bullets.map((bullet, i) => (
                          <li key={`b-${i}`} className="flex items-start gap-2">
                            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-sm bg-accent" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        )}

        {/* ---------------- Certifications ---------------- */}
        {hasCertifications && (
        <div>
          <ColumnHeader icon={FiAward} label="Certifications" count={certifications.length} />
          {certifications.length === 0 ? (
            <EmptyNote />
          ) : (
            <ul className="space-y-5">
              {certifications.map((item, index) => {
                const { paragraphs } = splitDescription(item.description);

                return (
                  <li key={item.id} className={cardClass}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-3">
                        <span className="pt-0.5 font-mono text-xs text-muted/60">{pad(index + 1)}</span>
                        <div className="space-y-1.5">
                          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                            <FiHome size={13} aria-hidden />
                            {item.issuingOrganization}
                          </p>
                          {item.issueDate && (
                            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted">
                              <FiCalendar size={13} aria-hidden />
                              {formatMonthYear(item.issueDate)}
                            </p>
                          )}
                        </div>
                      </div>
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open credential for ${item.name}`}
                          className="text-muted hover:text-accent"
                        >
                          <FiExternalLink size={16} aria-hidden />
                        </a>
                      )}
                    </div>

                    <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">{item.name}</h3>
                    {item.credentialId && (
                      <p className={`${monoLabel} mt-2 normal-case tracking-wider`}>ID {item.credentialId}</p>
                    )}

                    {paragraphs.map((paragraph, i) => (
                      <p key={`p-${i}`} className="mt-3 text-sm leading-6 text-muted">
                        {paragraph}
                      </p>
                    ))}

                    {item.certificateImage && (
                      <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-2">
                        <Image
                          src={item.certificateImage}
                          alt={`${item.name} certificate`}
                          fill
                          sizes="(min-width: 1024px) 480px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}

                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        <FiExternalLink size={14} aria-hidden />
                        View credential
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        )}
      </div>
    </Section>
  );
}
