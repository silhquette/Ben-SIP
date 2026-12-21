import {
  escapeIcsText,
  formatTimestamp,
} from "@/lib/utils";
import type { PatientControl } from "../_data/control-data";

const CALENDAR_LINE_BREAK = "\r\n";

function createEvent(control: PatientControl, now: Date, timeZone: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(control.dtmControl)) {
    throw new Error("Invalid control date");
  }

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(control.dtmControlTime)) {
    throw new Error("Invalid control time");
  }

  const [hours, minutes] = control.dtmControlTime.split(":");
  const start = `${control.dtmControl.replace(/-/g, "")}T${hours}${minutes}00`;
  const description = [
    `Lokasi: ${control.szLocation}`,
    control.szDescription ? `Catatan: ${control.szDescription}` : null,
  ].filter(Boolean).join("\\n");

  return [
    "BEGIN:VEVENT",
    `UID:control-${escapeIcsText(control.szControlId)}@ben-sip`,
    `DTSTAMP:${formatTimestamp(now)}`,
    `DTSTART;TZID=${timeZone}:${start}`,
    "DURATION:PT30M",
    `SUMMARY:${escapeIcsText(`Jadwal kontrol - ${control.szLocation}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "TRIGGER:PT0M",
    `DESCRIPTION:${escapeIcsText("Waktunya kontrol kesehatan")}`,
    "END:VALARM",
    "END:VEVENT",
  ].join(CALENDAR_LINE_BREAK);
}

export function createControlCalendar(controls: PatientControl[]) {
  const now = new Date();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BEN-SIP//Jadwal Kontrol//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...controls
      .filter((control) => !control.bFinished)
      .map((control) => createEvent(control, now, timeZone)),
    "END:VCALENDAR",
    "",
  ].join(CALENDAR_LINE_BREAK);
}
