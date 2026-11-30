const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors";

export const btnPrimary = `${base} bg-accent px-5 py-2.5 text-white hover:bg-accent-strong`;
export const btnSecondary = `${base} border border-line bg-surface px-5 py-2.5 text-ink hover:border-ink/40`;
export const btnPrimarySm = `${base} bg-accent px-3.5 py-2 text-white hover:bg-accent-strong`;
export const btnSecondarySm = `${base} border border-line bg-surface px-3.5 py-2 text-ink hover:border-ink/40`;

export const card =
  "rounded-2xl border border-line bg-surface transition-colors hover:border-accent/40";

export const btnDangerSm = `${base} border border-red-200 bg-surface px-3.5 py-2 text-red-700 hover:bg-red-50`;

// ---- public site (matches the design in public/ui_design) ----
const cta =
  "inline-flex items-center justify-center gap-2 rounded-lg font-mono text-xs font-medium uppercase tracking-widest transition-colors";

export const ctaPrimary = `${cta} bg-accent px-6 py-3.5 text-white hover:bg-accent-strong`;
export const ctaSecondary = `${cta} border border-line bg-surface px-6 py-3.5 text-ink hover:border-accent/50`;
export const ctaSmallPrimary = `${cta} bg-accent px-4 py-2.5 text-white hover:bg-accent-strong`;
export const ctaSmallSecondary = `${cta} border border-line bg-surface px-4 py-2.5 text-ink hover:border-accent/50`;

export const iconButton =
  "inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent";

export const chip =
  "rounded-md border border-accent/20 bg-accent/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-accent";

export const monoLabel =
  "font-mono text-[11px] uppercase tracking-[0.18em] text-muted";
