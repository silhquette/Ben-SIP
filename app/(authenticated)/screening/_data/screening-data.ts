import { KEYS } from "@/lib/storage/keys";
import { readJSON, writeJSON } from "@/lib/storage/store";

export const BLOOD_SUGAR_TYPE = {
  FASTING: "GDP",
  RANDOM: "GDS",
  POST_MEAL: "GD2PP",
} as const;

export type BloodSugarType =
  (typeof BLOOD_SUGAR_TYPE)[keyof typeof BLOOD_SUGAR_TYPE];

export type Screening = Record<string, string> & { updated_at?: string };

export function loadScreening(): Screening | null {
  return readJSON<Screening | null>(KEYS.screening, null);
}

export function saveScreening(value: Screening): boolean {
  return writeJSON(KEYS.screening, value);
}

export type AngkakuForm = {
  dtmDate: string;
  szSys: string;
  szDia: string;
  szBg: string;
  szBgType: BloodSugarType;
  szLp: string;
  szBb: string;
  szTb: string;
  szNote: string;
};

export type AngkakuRecord = AngkakuForm & {
  decImt: number | null;
  dtmSavedAt: string;
};

export const EMPTY_ANGKAKU_FORM: AngkakuForm = {
  dtmDate: "",
  szSys: "",
  szDia: "",
  szBg: "",
  szBgType: BLOOD_SUGAR_TYPE.FASTING,
  szLp: "",
  szBb: "",
  szTb: "",
  szNote: "",
};

export function loadAngkaku(): AngkakuRecord | null {
  return readJSON<AngkakuRecord | null>(KEYS.angkaku, null);
}

export function saveAngkaku(value: AngkakuRecord): boolean {
  return writeJSON(KEYS.angkaku, value);
}

export function formFromRecord(record: AngkakuRecord | null): AngkakuForm {
  if (!record) return EMPTY_ANGKAKU_FORM;

  return {
    dtmDate: record.dtmDate,
    szSys: record.szSys,
    szDia: record.szDia,
    szBg: record.szBg,
    szBgType: record.szBgType,
    szLp: record.szLp,
    szBb: record.szBb,
    szTb: record.szTb,
    szNote: record.szNote,
  };
}