import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api/client";
import { deleteSession, readSession } from "@/lib/session";

/**
 * Data layer for authentication.
 *
 * `verifySession()` is the main entry point. The middleware only checks whether
 * a cookie exists as an optimistic check, so the real check happens here.
 */

/**
 * Returns a valid session or redirects to /login.
 * Wrapped with `cache()` so the cookie is not read multiple times during one
 * render, even when this function is called from several places.
 */
export const verifySession = cache(async () => {
  const session = await readSession();
  if (!session) redirect("/login");
  return session;
});

/**
 * `apiFetch` with the token from the cookie, for endpoints that require login.
 *
 * If Laravel returns 401 because the token was revoked on another device or
 * expired, the session is cleared and the user is sent to the login page.
 * Without this, the cookie would remain active for up to 30 days.
 *
 * Contoh pemakaian di Server Component:
 *   const data = await authedFetch<Screening[]>("/api/v1/screening");
 */
export async function authedFetch<T>(
  path: string,
  options: { method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown } = {},
): Promise<T> {
  const session = await verifySession();

  try {
    return await apiFetch<T>(path, { ...options, token: session.token });
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
  }

  // `redirect()` is intentionally outside the try/catch because it throws an
  // error as a control-flow signal. If placed inside the catch, it would catch itself.
  await deleteSession();
  redirect("/login");
}
