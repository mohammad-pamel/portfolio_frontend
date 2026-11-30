import SectionHeading from "./section-heading";

interface SectionProps {
  id?: string;
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading title={title} description={description} />
        {children}
      </div>
    </section>
  );
}
