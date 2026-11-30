import type { Resume } from "@/types";

export interface ResumeLinks {
  view: string | null;
  download: string | null;
}

/**
 * The PDF is streamed by the backend (/resumes/active/file) so it always opens
 * in the browser's viewer. Falls back to the profile's own link if present.
 */
export function getResumeLinks(
  resume: Resume | null,
  profileResumeUrl?: string | null,
): ResumeLinks {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (resume && base) {
    return {
      view: `${base}/resumes/active/file`,
      download: `${base}/resumes/active/file?download=1`,
    };
  }
  return { view: profileResumeUrl ?? null, download: null };
}
