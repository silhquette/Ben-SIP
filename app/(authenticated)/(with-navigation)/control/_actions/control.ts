"use server";

import { ApiError } from "@/lib/api/client";
import { authedFetch } from "@/lib/data/auth";
import type { PatientControl } from "../_data/control-data";
import { controlFormSchema, type ControlForm } from "../_data/control-schema";

export type ControlValues = ControlForm &
  Pick<PatientControl, "bActive" | "bFinished">;

export async function createControl(values: ControlForm) {
  try {
    const parsed = controlFormSchema.safeParse(values);
    if (!parsed.success) {
      return {
        success: false as const,
        message:
          parsed.error.issues[0]?.message ?? "Data kontrol tidak valid.",
      };
    }

    return {
      success: true as const,
      data: await authedFetch<PatientControl>("/api/v1/patient-control", {
        method: "POST",
        body: {
          ...parsed.data,
          bActive: true,
          bFinished: false,
        },
      }),
    };
  } catch (error) {
    return {
      success: false as const,
      message:
        error instanceof ApiError
          ? error.message
          : "Jadwal kontrol gagal disimpan.",
    };
  }
}

export async function updateControl(
  control: PatientControl,
  values: ControlValues,
) {
  try {
    const parsed = controlFormSchema.safeParse(values);
    if (!parsed.success) {
      return {
        success: false as const,
        message:
          parsed.error.issues[0]?.message ?? "Data kontrol tidak valid.",
      };
    }

    return {
      success: true as const,
      data: await authedFetch<PatientControl>(
        "/api/v1/patient-control/" + control.szControlId,
        { method: "PUT", body: { ...parsed.data, bActive: values.bActive, bFinished: values.bFinished } },
      ),
    };
  } catch (error) {
    return {
      success: false as const,
      message:
        error instanceof ApiError
          ? error.message
          : "Status kontrol gagal diperbarui.",
    };
  }
}

export async function deleteControl(id: string) {
  try {
    await authedFetch("/api/v1/patient-control/" + id, { method: "DELETE" });
    return { success: true as const };
  } catch (error) {
    return {
      success: false as const,
      message:
        error instanceof ApiError
          ? error.message
          : "Jadwal kontrol gagal dihapus.",
    };
  }
}
