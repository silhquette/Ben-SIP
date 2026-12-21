import "server-only";

import { apiFetch } from "@/lib/api/client";

/**
 * Laravel authentication endpoints as TypeScript functions.
 *
 * This file does not handle cookies. It only calls the API and returns typed
 * data. Add new endpoints here if needed, such as /auth/tokens for revoking a
 * device.
 */

/** User shape based on Laravel's `App\Http\Resources\UserResource`. */
export type ApiUser = {
  szUserId: string;
  szName: string;
  szNIK: string;
  szUsername: string;
  szPhone: string | null;
  phone_verified_at: string | null;
  roles: string[];
};

type LoginResult = {
  user: ApiUser;
  token: string;
};

export type IdentityType = "NIK" | "USERNAME";

export type RegisterInput = {
  szName: string;
  szNIK: string;
  szPhone: string;
  iAge: number;
  szSex: string;
  szJob: string;
  szAddress1: string;
  szAddress2: string;
  szAddress3: string;
  szPassword: string;
  szPassword_confirmation: string;
};

/**
 * Authenticates a user with their identity and password.
 * @param szIdentity The user's NIK or username.
 * @param szIdentityType The type of identity used to log in.
 * @param szPassword The user's password.
 * @returns A promise containing the authenticated user and token.
 */
export function login(szIdentity: string, szIdentityType: IdentityType, szPassword: string) {
  return apiFetch<LoginResult>("/api/v1/auth/login", {
    method: "POST",
    body: { szIdentity, szIdentityType, szPassword },
  });
}

/**
 * Checks whether a NIK is already registered.
 * @param szNIK The NIK to check.
 * @returns A promise containing the registration status.
 */
export function checkNik(szNIK: string) {
  return apiFetch<{ exists: boolean }>("/api/v1/auth/check-nik", {
    method: "POST",
    body: { szNIK },
  });
}

/**
 * Registers a new user.
 * @param input The user's registration data.
 * @returns A promise containing the registered user and token.
 */
export function register(input: RegisterInput) {
  return apiFetch<LoginResult>("/api/v1/auth/register", {
    method: "POST",
    body: input,
  });
}

/**
 * Logs out the current user.
 * @param token The user's Sanctum bearer token.
 * @returns A promise that resolves when the logout request succeeds.
 */
export function logout(token: string) {
  return apiFetch<[]>("/api/v1/auth/logout", { method: "POST", token });
}

/**
 * Gets the profile of the authenticated user.
 * @param token The user's Sanctum bearer token.
 * @returns A promise containing the authenticated user's profile.
 */
export function me(token: string) {
  return apiFetch<ApiUser>("/api/v1/auth/me", { token });
}
