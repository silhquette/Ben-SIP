"use server";

import { ApiError } from "@/lib/api/client";
import { authedFetch } from "@/lib/data/auth";
import { medicineFormSchema, type MedicineForm } from "@/app/(authenticated)/(with-navigation)/medicine/_data/medicine-schema";
import type { MedicineData } from "@/app/(authenticated)/(with-navigation)/medicine/_data/medicine-data";

export async function createMedicine(values: MedicineForm) {
  try {
    const parsed = medicineFormSchema.safeParse(values);
    if (!parsed.success) {
      return { success: false as const, message: parsed.error.issues[0]?.message ?? "Data obat tidak valid." };
    }

    const payload = { ...parsed.data, szSpecialDose: parsed.data.szSpecialDose || null };
    return { success: true as const, data: await authedFetch<MedicineData>("/api/v1/patient-medicine", { method: "POST", body: payload }) };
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
