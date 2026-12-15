"use client";

import { KEYS } from "@/lib/storage/keys";
import { useLocalStorage } from "@/lib/storage/use-storage";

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
  iId: number;
  szName: string;
  szDose: string;
  szRule: string;
  szTime: string;
  szCategory: string;
};

export type MedicineLogs = Record<string, Record<number, string>>;

const EMPTY_MEDICINES: Medicine[] = [];
const EMPTY_LOGS: MedicineLogs = {};

export function useMedicines() {
  return useLocalStorage<Medicine[]>(KEYS.medicines, EMPTY_MEDICINES);
}

export function useMedicineLogs() {
  return useLocalStorage<MedicineLogs>(KEYS.medicineLogs, EMPTY_LOGS);
}