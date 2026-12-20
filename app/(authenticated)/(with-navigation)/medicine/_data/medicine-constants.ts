export const MEDICINE_CATEGORY = {
  HYPERTENSION: "Hipertensi (Tensi)",
  DIABETES: "Diabetes (Gula)",
  OTHER: "Vitamin / Lainnya",
} as const;

export const MEDICINE_DOSE = {
  ONCE: "1x1 (Satu kali sehari)",
  TWICE: "2x1 (Dua kali sehari)",
  THRICE: "3x1 (Tiga kali sehari)",
  CUSTOM: "Lainnya (Tulis manual)",
} as const;

export const MEDICINE_RULE = {
  BEFORE_MEAL: "Sebelum makan",
  AFTER_MEAL: "Sesudah makan",
  BEFORE_SLEEP: "Sebelum tidur",
  AFTER_WAKE: "Setelah tidur",
  MORNING: "Pagi hari",
  NIGHT: "Malam hari",
} as const;