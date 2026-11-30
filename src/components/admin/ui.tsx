import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent disabled:opacity-60";

type Tone = "neutral" | "accent" | "danger";

const tones: Record<Tone, string> = {
  neutral: "border-line text-muted",
  accent: "border-accent/30 bg-accent/10 text-accent",
  danger: "border-red-200 bg-red-50 text-red-700",
};

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function Notice({
  tone = "danger",
  children,
}: {
  tone?: "danger" | "success";
  children: ReactNode;
}) {
  const style =
    tone === "danger"
      ? "border-red-200 bg-red-50 text-red-800"
      : "border-accent/30 bg-accent/10 text-accent-strong";
  return (
    <p role="status" className={`rounded-md border px-3.5 py-2.5 text-sm ${style}`}>
      {children}
    </p>
  );
}

export function Loading() {
  return <p className="text-sm text-muted">Loading…</p>;
}

export function Panel({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-line bg-surface p-5 md:p-6">
      {title && (
        <h2 className="mb-4 font-display text-lg font-semibold tracking-tight">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
