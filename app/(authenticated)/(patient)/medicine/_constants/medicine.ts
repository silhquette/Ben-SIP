export type Medicine = {
  id: number;
  name: string;
  dose: string;
  rule: string;
  time: string;
  category: string;
};

export type MedicineLogs = Record<string, Record<number, string>>;

export const MEDICINE_STORAGE_KEY = "benSip_meds_v2";
export const MEDICINE_LOG_STORAGE_KEY = "benSip_medLogs_v2";
