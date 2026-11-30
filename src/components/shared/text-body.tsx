import { cn, type TextSection } from "@/lib/utils";

interface TextBodyProps {
  section: Pick<TextSection, "paragraphs" | "bullets">;
  className?: string;
}

export default function TextBody({ section, className }: TextBodyProps) {
  return (
    <div className={cn("space-y-3 leading-7 text-ink/80", className)}>
      {section.paragraphs.map((paragraph, index) => (
        <p key={`p-${index}`}>{paragraph}</p>
      ))}
      {section.bullets.length > 0 && (
        <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
          {section.bullets.map((bullet, index) => (
            <li key={`b-${index}`}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
