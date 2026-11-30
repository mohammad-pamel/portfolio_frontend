// Browser-side API client for the admin panel.
// Requests go to /admin-api/* (a Next.js rewrite to the backend) so the
// login cookies are first-party. See next.config.ts.

const BASE = "/admin-api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

interface Envelope<T> {
  success: boolean;
  message: string;
  data: T;
}

type Method = "GET" | "POST" | "PATCH" | "DELETE";

const NO_REFRESH = new Set(["/auth/login", "/auth/refresh-token", "/auth/logout"]);
let refreshing: Promise<boolean> | null = null;

function refreshSession() {
  if (!refreshing) {
    refreshing = fetch(`${BASE}/auth/refresh-token`, { method: "POST" })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

async function request<T>(
  method: Method,
  path: string,
  body?: unknown,
  retry = true,
): Promise<T> {
  const isForm = body instanceof FormData;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers:
      body !== undefined && !isForm
        ? { "Content-Type": "application/json" }
        : undefined,
    body:
      body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });

  if (res.status === 401 && retry && !NO_REFRESH.has(path)) {
    if (await refreshSession()) return request<T>(method, path, body, false);
  }

  const json = (await res.json().catch(() => null)) as Envelope<T> | null;

  if (!res.ok) {
    throw new ApiError(
      json?.message ?? `Request failed (${res.status})`,
      res.status,
    );
  }
  return (json?.data ?? null) as T;
}

export const adminApi = {
  get: <T>(path: string) => request<T>("GET", path),
  post: <T>(path: string, body?: unknown) => request<T>("POST", path, body),
  patch: <T>(path: string, body?: unknown) => request<T>("PATCH", path, body),
  del: <T>(path: string) => request<T>("DELETE", path),
};
