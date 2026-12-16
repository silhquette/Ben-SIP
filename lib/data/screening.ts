import "server-only";

import { authedFetch } from "@/lib/data/auth";
import {
  SCREENING_TYPES,
  type ScreeningRecord,
  type ScreeningType,
} from "./screening-types";

export { SCREENING_TYPES };
export type { ScreeningRecord, ScreeningType };

export async function hasCompletedScreening() {
  const result = await authedFetch<{ is_exist: boolean }>(
    "/api/v1/screening/is-exist",
  );

  return result.is_exist;
}

export async function getMyScreenings() {
  return authedFetch<ScreeningRecord[]>("/api/v1/screening/me");
}
