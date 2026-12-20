export type {
  ScreeningAngkakuAnswer,
  ScreeningSimpleAnswer,
} from "@/lib/data/screening-types";

export type MonitoringHistoryItem = {
  id: string;
  date: string;
  bloodPressure: string;
  bloodSugar: string;
  anthropometry: string;
  note: string;
};
