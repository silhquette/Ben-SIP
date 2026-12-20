export interface ScreeningSimpleAnswer {
  q_01: "Ya" | "Tidak";
  q_02: "Ya" | "Tidak";
  q_03: "Ya" | "Tidak";
  q_04: "Ya" | "Tidak";
  q_05: "Ya" | "Tidak";
  q_06: "Ya" | "Tidak";
  q_07: "Tidak ada" | "Keluarga lain" | "Keluarga inti";
}

export interface ScreeningAngkakuAnswer {
  dtmDate: string;
  szSys: string;
  szDia: string;
  szBg: string;
  szBgType: "GDP" | "GDS" | "GD2PP";
  szLp: string;
  szBb: string;
  szTb: string;
  szNote: string;
  decImt: number | null;
  dtmSavedAt: string;
}

export type MonitoringHistoryItem = {
  id: string;
  date: string;
  bloodPressure: string;
  bloodSugar: string;
  anthropometry: string;
  note: string;
};
