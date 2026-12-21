import type { MedicineData } from "../_data/medicine-data";
import { escapeIcsText, formatDateInTimeZone, formatTimestamp } from "@/lib/utils";

const CALENDAR_LINE_BREAK = "\r\n";

function createEvent(medicine: MedicineData, date: Date, timeZone: string) {
  const time = medicine.dtmConsume.trim();
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new Error("Invalid medicine consumption time");
  }

  const [hours, minutes] = time.split(":");
  const start = `${formatDateInTimeZone(date, timeZone)}T${hours}${minutes}00`;
  const dose = medicine.szSpecialDose || medicine.szDose;
  const description = [
    `Dosis: ${dose}`,
    medicine.szSpecialDose ? `Dosis khusus: ${medicine.szSpecialDose}` : null,
    `Aturan: ${medicine.szRules}`,
  ].filter(Boolean).join("\\n");

  return [
    "BEGIN:VEVENT",
    `UID:medicine-${escapeIcsText(medicine.szMedicineId)}@ben-sip`,
    `DTSTAMP:${formatTimestamp(date)}`,
    `DTSTART;TZID=${timeZone}:${start}`,
    "DURATION:PT10M",
    "RRULE:FREQ=DAILY;COUNT=30",
    `SUMMARY:${escapeIcsText(`Minum obat: ${medicine.szMedName}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "TRIGGER:PT0M",
    `DESCRIPTION:${escapeIcsText(`Waktunya minum ${medicine.szMedName}`)}`,
    "END:VALARM",
    "END:VEVENT",
  ].join(CALENDAR_LINE_BREAK);
}

export function createMedicineCalendar(medicines: MedicineData[]) {
  const now = new Date();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BEN-SIP//Pengingat Obat//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...medicines.map((medicine) => createEvent(medicine, now, timeZone)),
    "END:VCALENDAR",
    "",
  ].join(CALENDAR_LINE_BREAK);
}
