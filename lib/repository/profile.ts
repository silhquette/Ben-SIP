import "server-only";

import { cache } from "react";
import { authedFetch } from "@/lib/data/auth";
import type { ProfileResponse } from "@/lib/data/profile-types";

/**
 * Gets the authenticated user's profile.
 *
 * Wrapped in React `cache()` so layouts and pages rendered in the same request
 * (Header, Footer, profile page, lifestyle page, etc.) share one API call.
 * The memoization is scoped to a single request and is not persisted or
 * shared between users.
 */
export const getProfile = cache(() =>
  authedFetch<ProfileResponse>("/api/v1/profile"),
);
