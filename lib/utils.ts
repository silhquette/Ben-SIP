import { LOCALE, TIME_ZONE } from "./constants";

export { cn } from "cn";
export type AnswerValue = string | number | null | undefined;

/**
 * Returns a displayable answer value.
 *
 * Empty, null, and undefined values are replaced with the provided fallback.
 * Other values are converted to strings.
 */
export function getAnswerValue(value: AnswerValue, fallback = "-"): string {
  return value === undefined || value === null || value === ""
    ? fallback
    : String(value);
}

/**
 * Converts an unknown value to a finite number.
 *
 * Returns null when the value cannot be converted to a valid number.
 */
export function getNumberValue(value: unknown): number | null {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
}

/**
 * Formats a date or timestamp for display using the Indonesian locale.
 *
 * Returns "-" for an empty value and returns the original value when it is
 * not a valid date.
 */
export function formatDate(value: AnswerValue): string {
  if (!value) return "-";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/**
 * Escapes text for use in an iCalendar (ICS) file.
 *
 * Backslashes, semicolons, commas, and line breaks must be escaped according
 * to the iCalendar text format.
 */
export function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * Formats a date as YYYYMMDD in the given time zone.
 *
 * This format is useful for date-only values in calendar files because it does
 * not include a time or time-zone offset.
 */
export function formatDateInTimeZone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  return `${values.year}${values.month}${values.day}`;
}

/**
 * Formats a date as an iCalendar UTC timestamp.
 *
 * The result uses the compact format YYYYMMDDTHHMMSSZ.
 */
export function formatTimestamp(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

export function getTodayInJakarta() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function formatControlDate(date: string) {
  const parsed = new Date(`${date}T00:00:00`);

  return {
    dayName: new Intl.DateTimeFormat(LOCALE, { weekday: "long" }).format(
      parsed,
    ),
    fullDate: new Intl.DateTimeFormat(LOCALE, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(parsed),
  };
}