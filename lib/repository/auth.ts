import "server-only";

import { apiFetch } from "@/lib/api/client";

/**
 * Endpoint auth Laravel, dalam bentuk fungsi TypeScript.
 *
 * File ini tidak tahu-menahu soal cookie. Tugasnya hanya memanggil API dan
 * mengembalikan data yang sudah bertipe. Kalau nanti ada endpoint baru
 * (misalnya /auth/tokens untuk revoke perangkat), tambahkan di sini.
 */

/** Bentuk user sesuai `App\Http\Resources\UserResource` di Laravel. */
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

export function login(szIdentity: string, szIdentityType: IdentityType, szPassword: string) {
  return apiFetch<LoginResult>("/api/v1/auth/login", {
    method: "POST",
    body: { szIdentity, szIdentityType, szPassword },
  });
}

export function checkNik(szNIK: string) {
  return apiFetch<{ exists: boolean }>("/api/v1/auth/check-nik", {
    method: "POST",
    body: { szNIK },
  });
}

export function register(input: RegisterInput) {
  return apiFetch<LoginResult>("/api/v1/auth/register", {
    method: "POST",
    body: input,
  });
}

export function logout(token: string) {
  return apiFetch<[]>("/api/v1/auth/logout", { method: "POST", token });
}

export function me(token: string) {
  return apiFetch<ApiUser>("/api/v1/auth/me", { token });
}
