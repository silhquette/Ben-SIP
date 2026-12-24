import "server-only";

/**
 * The only place in this project that calls `fetch` for the Laravel API.
 *
 * It has only three tasks:
 * 1. build the URL and headers,
 * 2. unwrap Laravel's `{ success, message, data }` response,
 * 3. turn failed responses into `ApiError`.
 *
 * There is no business logic here. The token is passed as a parameter instead
 * of being read from a cookie, so this file can also be used for requests that
 * do not require login, such as the login request itself.
 */

const BASE_URL = process.env.API_BASE_URL;

export class ApiError extends Error {
  constructor(
    /** HTTP status from Laravel. 401 = invalid token, 422 = validation failed. */
    readonly status: number,
    message: string,
    /** Contents of Laravel's `errors`, shown for each field. */
    readonly fields: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  /** Sanctum bearer token. Leave empty for public endpoints such as login. */
  token?: string;
};

export async function apiFetch<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  if (!BASE_URL) {
    throw new Error("API_BASE_URL belum diisi di .env.local");
  }

  const response = await fetch(new URL(path, BASE_URL), {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      // Without this, Laravel returns HTML or a redirect on errors instead of JSON.
      Accept: "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    // Without a timeout, one hanging request could block the page.
    signal: AbortSignal.timeout(20_000),
    // Patient data must not be cached.
    cache: "no-store",
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || !json?.success) {
    throw new ApiError(
      response.status,
      json?.message ?? "Layanan sedang tidak tersedia.",
      json?.errors ?? {},
    );
  }

  return json.data as T;
}
