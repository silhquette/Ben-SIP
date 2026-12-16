import "server-only";

import { authedFetch } from "@/lib/data/auth";

export const SCREENING_TYPES = {
  SIMPLE: "SCREENING SINGKAT",
  ANGKAKU: "PANTAU ANGKAKU",
} as const;

export type ScreeningType = (typeof SCREENING_TYPES)[keyof typeof SCREENING_TYPES];

export type ScreeningRecord = {
  szScreeningId: string;
  szScreeningType: ScreeningType;
  szUserId: string;
  jsAnswer: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};

export async function hasCompletedScreening() {
  const result = await authedFetch<{ is_exist: boolean }>(
    "/api/v1/screening/is-exist",
  );

  return result.is_exist;
}

export async function getMyScreenings() {
  return authedFetch<ScreeningRecord[]>("/api/v1/screening/me");
}
