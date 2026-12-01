/**
 * Same-origin JSON API client. The session lives in an httpOnly cookie that the
 * browser attaches automatically, so no token handling happens in JS.
 */

export class ApiError extends Error {
  constructor(public status: number, message: string, public data?: any) {
    super(message);
  }
}

interface FetchOptions extends Omit<RequestInit, "body"> {
  data?: unknown;
}

export async function apiClient<T = any>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { data, headers, ...rest } = options;
  const res = await fetch(endpoint, {
    credentials: "same-origin",
    ...rest,
    headers: { ...(data !== undefined ? { "Content-Type": "application/json" } : {}), ...(headers as Record<string, string>) },
    body: data !== undefined ? JSON.stringify(data) : undefined,
  });

  let payload: any = null;
  const text = await res.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { message: text };
    }
  }

  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined" && !endpoint.startsWith("/api/auth/")) {
      const next = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `/sign-in?next=${next}`;
    }
    throw new ApiError(res.status, payload?.message || `Request failed (${res.status})`, payload);
  }
  return payload as T;
}
