import { FaQuoteRight, FaStar } from "react-icons/fa6";
import EmptyNote from "@/components/shared/empty-note";
import Image from "@/components/shared/safe-image";
import Section from "@/components/shared/section";
import type { Testimonial } from "@/types";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <Section id="reviews" title="Happy Clients" description="What people say about working with me.">
      {items.length === 0 ? (
        <EmptyNote />
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {items.map((item) => {
            const role = [item.clientPosition, item.company].filter(Boolean).join(", ");
            const stars = item.rating ? Math.min(Math.max(Math.round(item.rating), 1), 5) : 0;

            return (
              <li
                key={item.id}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/40"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
                />
                <span className="flex size-9 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <FaQuoteRight size={13} aria-hidden />
                </span>

                {stars > 0 && (
                  <p className="mt-5 flex gap-1 text-accent" role="img" aria-label={`${stars} out of 5 stars`}>
                    {Array.from({ length: stars }).map((_, i) => (
                      <FaStar key={i} size={14} aria-hidden />
                    ))}
                  </p>
                )}

                <blockquote className="mt-4 flex-1 text-sm leading-7 text-muted md:text-base">
                  “{item.message}”
                </blockquote>

                <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface-2 font-semibold text-muted">
                    {item.clientImage ? (
                      <Image
                        src={item.clientImage}
                        alt={item.clientName}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    ) : (
                      item.clientName.charAt(0)
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{item.clientName}</p>
                    {role && (
                      <p className="truncate font-mono text-[11px] uppercase tracking-wider text-muted">{role}</p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
