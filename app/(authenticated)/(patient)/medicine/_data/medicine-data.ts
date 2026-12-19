"use client";

import {
  MEDICINE_CATEGORY,
  MEDICINE_DOSE,
  MEDICINE_RULE,
} from "../_data/medicine-constants";

import { useLocalStorage } from "@/lib/storage/use-storage";
import { KEYS } from "@/lib/storage/keys";

export type MedicineData = {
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
