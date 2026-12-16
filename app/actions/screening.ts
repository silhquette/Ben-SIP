"use server";

import { ApiError } from "@/lib/api/client";
import { authedFetch } from "@/lib/data/auth";

export type ScreeningActionResult = {
  success: boolean;
  message?: string;
  fields?: Record<string, string[]>;
};

async function createScreening(
  path: "/api/v1/screening/simple/create" | "/api/v1/screening/angkaku/create",
  answers: Record<string, unknown>,
): Promise<ScreeningActionResult> {
  try {
    await authedFetch(path, {
      method: "POST",
      body: { jsAnswer: answers },
    });

    return { success: true };
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, message: error.message, fields: error.fields };
    }

    return { success: false, message: "Data screening gagal disimpan. Coba lagi." };
  }
}

export async function createSimpleScreeningAction(answers: Record<string, unknown>) {
  return createScreening("/api/v1/screening/simple/create", answers);
}

export async function createAngkakuScreeningAction(answers: Record<string, unknown>) {
  return createScreening("/api/v1/screening/angkaku/create", answers);
}
