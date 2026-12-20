import { authedFetch } from "../data/auth";
import type { ScreeningRecord } from "../data/screening-types";

/**
 *
 * @param screenings
 * @param type
 * @returns
 */
/**
 * 
 * @returns 
 */
export async function getMyScreenings() {
  return authedFetch<ScreeningRecord[]>("/api/v1/screening/me");
}

/**
 * 
 * @returns 
 */
export async function hasCompletedScreening() {
  const result = await authedFetch<{ is_exist: boolean }>(
    "/api/v1/screening/is-exist",
  );

  return result.is_exist;
}
