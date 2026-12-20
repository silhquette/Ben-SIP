export { cn } from "cn";
export type AnswerValue = string | number | null | undefined;

export function getAnswerValue(value: AnswerValue, fallback = "-"): string {
  return value === undefined || value === null || value === ""
    ? fallback
    : String(value);
}

// Number
export function getNumberValue(value: unknown): number | null {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
}

export function formatDate(value: AnswerValue): string {
  if (!value) return "-";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
