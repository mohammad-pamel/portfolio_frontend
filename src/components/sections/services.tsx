import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import EmptyNote from "@/components/shared/empty-note";
import Section from "@/components/shared/section";
import ServiceCard from "@/components/shared/service-card";
import { ctaSecondary, ctaSmallPrimary } from "@/lib/styles";
import type { Service } from "@/types";

const HOME_LIMIT = 6;

export default function Services({ items }: { items: Service[] }) {
  const shown = items.slice(0, HOME_LIMIT);

  return (
    <Section id="services" title="What I Offer" description="Services I can build and deliver for you.">
      {items.length === 0 ? (
        <EmptyNote />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((item, index) => (
              <ServiceCard key={item.id} service={item} index={index} />
            ))}
          </div>

          {items.length > HOME_LIMIT ? (
            <div className="mt-10 flex justify-center">
              <Link href="/services" className={ctaSmallPrimary}>
                View all {items.length} services
                <FiArrowRight size={15} aria-hidden />
              </Link>
            </div>
          ) : (
            <p className="mt-8 text-sm text-muted">
              Have something in mind?{" "}
              <Link href="/#contact" className="font-medium text-accent hover:text-accent-strong">
                Send me a message
              </Link>
              .
            </p>
          )}
        </>
      )}
    </Section>
  );
}
