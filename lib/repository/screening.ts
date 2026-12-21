import { authedFetch } from "../data/auth";
import type { ScreeningRecord } from "../data/screening-types";

/**
 * Gets all screening records for the current user.
 * @returns A promise containing the user's screening records.
 */
export async function getMyScreenings() {
  return authedFetch<ScreeningRecord[]>("/api/v1/screening/me");
}

/**
 * Checks whether the current user has completed a screening.
 * @returns A promise that resolves to true when a screening exists.
 */
export async function hasCompletedScreening() {
  const result = await authedFetch<{ is_exist: boolean }>(
    "/api/v1/screening/is-exist",
  );

  return result.is_exist;
}
