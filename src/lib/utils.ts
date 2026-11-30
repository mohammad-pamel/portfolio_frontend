export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// ---------- dates ----------
const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatMonthYear(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : monthYear.format(date);
}

export function formatRange(
  start?: string | null,
  end?: string | null,
  isCurrent = false,
) {
  const from = formatMonthYear(start);
  const to = isCurrent ? "Present" : formatMonthYear(end);
  if (from && to) return `${from} – ${to}`;
  return from || to;
}

export function formatDuration(
  start: string,
  end?: string | null,
  isCurrent = false,
) {
  const from = new Date(start);
  const to = isCurrent || !end ? new Date() : new Date(end);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return "";

  const diff =
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
    (to.getUTCMonth() - from.getUTCMonth()) +
    1;
  const months = Math.max(diff, 1);
  const years = Math.floor(months / 12);
  const rest = months % 12;

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (rest > 0) parts.push(`${rest} ${rest === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

export function formatPrice(value: string | number) {
  const amount = Number(value);
  if (Number.isNaN(amount)) return "";
  return `৳${new Intl.NumberFormat("en-BD").format(amount)}`;
}

// ---------- text helpers ----------
const BULLET = /^\s*(?:[-*•–]|\d+[.)])\s+/;

/** Splits text into lines and strips leading "-", "*", "•" or "1." markers. */
export function toBullets(text?: string | null): string[] {
  if (!text) return [];
  return text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.replace(BULLET, "").trim())
    .filter(Boolean);
}

export interface TextSection {
  title: string;
  paragraphs: string[];
  bullets: string[];
}

export interface ParsedText {
  intro: string[];
  sections: TextSection[];
}

/**
 * Reads simple admin-written text:
 *
 *   Intro paragraph
 *   ## Section title
 *   Paragraph or
 *   - bullet lines
 *
 * Text without "##" headings is returned as intro paragraphs.
 */
export function parseSections(text?: string | null): ParsedText {
  const result: ParsedText = { intro: [], sections: [] };
  if (!text) return result;

  let current: TextSection | null = null;

  for (const raw of text.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;

    const heading = line.match(/^#{1,3}\s+(.+)$/);
    if (heading) {
      current = { title: heading[1].trim(), paragraphs: [], bullets: [] };
      result.sections.push(current);
      continue;
    }

    if (!current) {
      result.intro.push(line.replace(BULLET, "").trim());
      continue;
    }

    if (BULLET.test(line)) current.bullets.push(line.replace(BULLET, "").trim());
    else current.paragraphs.push(line);
  }

  return result;
}

export function findSection(sections: TextSection[], pattern: RegExp) {
  return sections.find((section) => pattern.test(section.title));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDateTime(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

/** Splits text into plain paragraphs and bullet lines (lines starting with -, * or a number). */
export function splitDescription(text?: string | null) {
  const paragraphs: string[] = [];
  const bullets: string[] = [];
  if (!text) return { paragraphs, bullets };

  for (const raw of text.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (BULLET.test(line)) bullets.push(line.replace(BULLET, "").trim());
    else paragraphs.push(line);
  }
  return { paragraphs, bullets };
}

/** Pulls a "Tech: Next.js, TypeScript" line out of a description. */
export function extractTech(text?: string | null) {
  const tech: string[] = [];
  if (!text) return { body: "", tech };

  const kept = text
    .replace(/\r/g, "")
    .split("\n")
    .filter((line) => {
      const match = line.trim().match(/^(?:tech(?:nologies)?|stack|tools)\s*:\s*(.+)$/i);
      if (!match) return true;
      tech.push(...match[1].split(/[,|]/).map((item) => item.trim()).filter(Boolean));
      return false;
    });

  return { body: kept.join("\n"), tech };
}

/** "Frontend Developer & MERN Stack Learner" -> ["Frontend Developer", "MERN Stack Learner"] */
export function splitRoles(title: string) {
  return title
    .split(/\s*(?:&|\/|\||,|\band\b)\s*/i)
    .map((item) => item.trim())
    .filter(Boolean);
}
