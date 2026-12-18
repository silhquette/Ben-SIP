"use server";

import { ApiError, apiFetch } from "@/lib/api/client";
import { readSession } from "@/lib/session";

export type HeaderProfile = {
  szName: string;
  szPhone: string | null;
  patientProfile: {
    iAge: number;
    szSex: string;
    szJob: string;
    szAddress1: string;
    szAddress2: string;
    szAddress3: string;
  } | null;
};

export async function getHeaderProfile() {
  const session = await readSession();

  if (!session) {
    return { success: false as const, authenticated: false as const, data: null };
  }

  try {
    return {
      success: true as const,
      authenticated: true as const,
      data: await apiFetch<HeaderProfile>("/api/v1/profile", { token: session.token }),
    };
  } catch (error) {
    return {
      success: false as const,
      authenticated: true as const,
      data: null,
      message: error instanceof ApiError ? error.message : "Profil gagal dimuat.",
    };
  }
}
