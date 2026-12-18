"use server";

import { ApiError } from "@/lib/api/client";
import { authedFetch } from "@/lib/data/auth";
import type { Medicine } from "@/app/(authenticated)/(patient)/medicine/_data/medicine-data";

export type MedicineValues = Omit<Medicine, "szMedicineId" | "szPatientProfileId" | "created_at" | "updated_at" | "deleted_at">;

export async function getMedicines() {
  try {
    return { success: true as const, data: await authedFetch<Medicine[]>("/api/v1/patient-medicine") };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Data obat gagal dimuat." };
  }
}

export async function createMedicine(values: MedicineValues) {
  try {
    return { success: true as const, data: await authedFetch<Medicine>("/api/v1/patient-medicine", { method: "POST", body: values }) };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal obat gagal disimpan." };
  }
}

export async function deleteMedicine(id: string) {
  try {
    await authedFetch("/api/v1/patient-medicine/" + id, { method: "DELETE" });
    return { success: true as const };
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal obat gagal dihapus." };
  }
}
