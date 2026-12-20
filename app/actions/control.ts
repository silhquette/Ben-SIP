"use server";

import { ApiError } from "@/lib/api/client";
import { authedFetch } from "@/lib/data/auth";
import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";

export type ControlValues = Omit<PatientControl, "szControlId" | "szPatientProfileId" | "created_at" | "updated_at" | "deleted_at">;

export async function getControls() {
  try {
    return { success: true as const, data: await authedFetch<PatientControl[]>("/api/v1/patient-control") };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Data kontrol gagal dimuat." };
  }
}

export async function createControl(values: ControlValues) {
  try {
    return { success: true as const, data: await authedFetch<PatientControl>("/api/v1/patient-control", { method: "POST", body: values }) };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal kontrol gagal disimpan." };
  }
}

export async function updateControl(control: PatientControl, values: ControlValues) {
  try {
    return { success: true as const, data: await authedFetch<PatientControl>("/api/v1/patient-control/" + control.szControlId, { method: "PUT", body: values }) };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Status kontrol gagal diperbarui." };
  }
}

export async function deleteControl(id: string) {
  try {
    await authedFetch("/api/v1/patient-control/" + id, { method: "DELETE" });
    return { success: true as const };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal kontrol gagal dihapus." };
  }
}
