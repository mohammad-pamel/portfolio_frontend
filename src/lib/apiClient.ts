import type { ApiResponse } from "@/types";

// const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const BASE_URL = process.env.API_BASE_URL;

// Pages are rebuilt in the background at most once per this many seconds.
export const REVALIDATE_SECONDS = 300;

/**
 * Server-side GET helper. Returns `null` on any failure so a sleeping
 * or offline backend never crashes a page build or render.
 */
export async function apiGet<T>(
  path: string,
  tags: string[] = [],
): Promise<T | null> {
  if (!BASE_URL) {
    // console.error("NEXT_PUBLIC_API_BASE_URL is not set");
    console.error("API_BASE_URL is not set");
    return null;
  }

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as ApiResponse<T>;
    return json.data ?? null;
  } catch (error) {
    console.error(`API request failed: ${path}`, error);
    return null;
  }
}
