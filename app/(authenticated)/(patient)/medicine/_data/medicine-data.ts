"use client";

import { useLocalStorage } from "@/lib/storage/use-storage";
import { KEYS } from "@/lib/storage/keys";

export const MEDICINE_CATEGORY = {
  HYPERTENSION: "Hipertensi (Tensi)",
  DIABETES: "Diabetes (Gula)",
  OTHER: "Vitamin / Lainnya",
} as const;

export const MEDICINE_DOSE = {
  ONCE: "1x1",
  TWICE: "2x1",
  THRICE: "3x1",
  CUSTOM: "Lainnya",
} as const;

export const MEDICINE_RULE = {
  BEFORE_MEAL: "Sebelum makan",
  AFTER_MEAL: "Sesudah makan",
  BEFORE_SLEEP: "Sebelum tidur",
  AFTER_WAKE: "Setelah tidur",
  MORNING: "Pagi hari",
  NIGHT: "Malam hari",
} as const;

export type Medicine = {
  szMedicineId: string;
  szPatientProfileId: string;
  szMedName: string;
  szMedCategory: string;
  szDose: string;
  szSpecialDose: string | null;
  szRules: string;
  dtmConsume: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type MedicineLogs = Record<string, Record<string, string>>;

const EMPTY_LOGS: MedicineLogs = {};

export function useMedicineLogs() {
  return useLocalStorage<MedicineLogs>(KEYS.medicineLogs, EMPTY_LOGS);
}
