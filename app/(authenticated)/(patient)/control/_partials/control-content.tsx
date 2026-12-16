"use client";

import { FormEvent, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LOCALE } from "@/lib/constants";
import {
  CONTROL_DEFAULT_PLACE,
  CONTROL_DEFAULT_TIME,
  type ControlSchedule,
} from "../_data/control-data";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function saveToCalendar(filename: string, date: string, time: string, title: string, description: string) {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  const end = new Date(start);
  end.setMinutes(end.getMinutes() + 60);
  const format = (value: Date) =>
    `${value.getFullYear()}${String(value.getMonth() + 1).padStart(2, "0")}${String(value.getDate()).padStart(2, "0")}T${String(value.getHours()).padStart(2, "0")}${String(value.getMinutes()).padStart(2, "0")}00`;
  const escape = (value: string) => value.replace(/[\\;,]/g, (match) => `\\${match}`).replace(/\n/g, "\\n");
  const content = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ben-SIP//UPT Puskesmas Benjeng//ID", "BEGIN:VEVENT",
    `UID:bensip-${Date.now()}@pkmbenjeng`, `DTSTART:${format(start)}`, `DTEND:${format(end)}`,
    `SUMMARY:${escape(title)}`, `DESCRIPTION:${escape(description)}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type: "text/calendar" }));
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function googleCalendarUrl(title: string, date: string, time: string, details: string) {
  const start = `${date.replaceAll("-", "")}T${time.replace(":", "")}00`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${start}&details=${encodeURIComponent(details)}&ctz=Asia/Jakarta`;
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="mb-4 block text-sm font-semibold text-slate-700">{label}<input {...props} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10" /></label>;
}

export default function ControlContent({ controls, onSave }: { controls: ControlSchedule[]; onSave: (value: ControlSchedule[]) => void }) {
  const [form, setForm] = useState({ date: today(), time: CONTROL_DEFAULT_TIME, place: CONTROL_DEFAULT_PLACE, note: "" });

  const addSchedule = (event: FormEvent) => {
    event.preventDefault();
    onSave([...controls, { iId: Date.now(), dtmDate: form.date, szTime: form.time, szPlace: form.place, szNote: form.note, done: false }].sort((a, b) => a.dtmDate.localeCompare(b.dtmDate)));
    setForm({ ...form, note: "" });
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-lg font-bold text-teal-800">Kontrolku</CardTitle>
          <p className="text-sm leading-relaxed text-muted-foreground">Jadwal kontrol rutin ke UPT Puskesmas Benjeng dan sambungkan langsung ke kalender atau pengingat HP Anda.</p>
        </CardHeader>
        <CardContent className="pt-5">
          <form onSubmit={addSchedule}>
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Tanggal Kontrol *" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required />
              <Field label="Perkiraan Jam *" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required />
              <Field label="Poli / Lokasi Kontrol" value={form.place} onChange={(event) => setForm({ ...form, place: event.target.value })} required />
            </div>
            <Field label="Catatan Persiapan (Opsional)" value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} />
            <Button>Simpan Jadwal Kontrol</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-lg font-bold text-teal-800">Daftar Jadwal Kontrol Anda</CardTitle></CardHeader>
        <CardContent>
          {controls.length ? controls.map((control) => (
            <article key={control.iId} className={`mb-3 rounded-xl border p-4 ${control.done ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-bold">
                    {new Date(`${control.dtmDate}T00:00:00`).toLocaleDateString(LOCALE, { dateStyle: "full" })} • Pukul {control.szTime}{" "}
                    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${control.done ? "border-green-200 bg-green-50 text-green-700" : "border-amber-200 bg-amber-50 text-amber-700"}`}>{control.done ? "Selesai Kontrol" : "Terjadwal"}</span>
                  </div>
                  <div className="mt-1 text-sm text-slate-600">Lokasi: {control.szPlace}</div>
                  {control.szNote && <div className="text-sm text-slate-500">Catatan: {control.szNote}</div>}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="secondary" onClick={() => saveToCalendar(`jadwal-kontrol-${control.dtmDate}.ics`, control.dtmDate, control.szTime, `Jadwal Kontrol Kesehatan - ${control.szPlace}`, control.szNote)}>Kalender HP (.ics)</Button>
                  <a className="inline-flex items-center rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700" target="_blank" rel="noreferrer" href={googleCalendarUrl(`Jadwal Kontrol Kesehatan - ${control.szPlace}`, control.dtmDate, control.szTime, control.szNote)}>Google Calendar</a>
                  <Button type="button" variant={control.done ? "secondary" : "outline"} onClick={() => onSave(controls.map((item) => item.iId === control.iId ? { ...item, done: !item.done } : item))}>{control.done ? "Batalkan" : "Selesai Kontrol"}</Button>
                  <Button type="button" variant="destructive" onClick={() => onSave(controls.filter((item) => item.iId !== control.iId))}>Hapus</Button>
                </div>
              </div>
            </article>
          )) : <p className="text-center text-slate-500">Belum ada jadwal kontrol terjadwal.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
