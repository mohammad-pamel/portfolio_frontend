import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { getPublishedServices } from "@/api/public.api";
import EmptyNote from "@/components/shared/empty-note";
import SectionHeading from "@/components/shared/section-heading";
import ServiceCard from "@/components/shared/service-card";

export const metadata: Metadata = {
  title: "Services",
  description: "Everything I can build and deliver for you.",
};

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Link
          href="/#services"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent"
        >
          <FiArrowLeft size={14} aria-hidden />
          Back to home
        </Link>

        <SectionHeading
          title="All Services"
          description="Everything I can build and deliver for you."
        />

        {services.length === 0 ? (
          <EmptyNote />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, index) => (
              <ServiceCard key={item.id} service={item} index={index} />
            ))}
          </div>
        )}

        <p className="mt-10 text-sm text-muted">
          Have something in mind?{" "}
          <Link href="/#contact" className="font-medium text-accent hover:text-accent-strong">
            Send me a message
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
