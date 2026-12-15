"use client";

import { FormEvent, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LOCALE } from "@/lib/constants";
import {
  MEDICINE_CATEGORY,
  MEDICINE_DOSE,
  MEDICINE_RULE,
  type Medicine,
  type MedicineLogs,
} from "../_data/medicine-data";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function saveToCalendar(filename: string, date: string, time: string, title: string, description: string) {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  const end = new Date(start);
  end.setMinutes(end.getMinutes() + 15);
  const format = (value: Date) =>
    `${value.getFullYear()}${String(value.getMonth() + 1).padStart(2, "0")}${String(value.getDate()).padStart(2, "0")}T${String(value.getHours()).padStart(2, "0")}${String(value.getMinutes()).padStart(2, "0")}00`;
  const escape = (value: string) => value.replace(/[\\;,]/g, (match) => `\\${match}`).replace(/\n/g, "\\n");
  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ben-SIP//UPT Puskesmas Benjeng//ID",
    "BEGIN:VEVENT",
    `UID:bensip-${Date.now()}@pkmbenjeng`,
    `DTSTART:${format(start)}`,
    `DTEND:${format(end)}`,
    "RRULE:FREQ=DAILY",
    `SUMMARY:${escape(title)}`,
    `DESCRIPTION:${escape(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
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
  return (
    <label className="mb-4 block text-sm font-semibold text-slate-700">
      {label}
      <input
        {...props}
        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
      />
    </label>
  );
}

function Select({ label, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="mb-4 block text-sm font-semibold text-slate-700">
      {label}
      <select
        {...props}
        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
      >
        {children}
      </select>
    </label>
  );
}

type MedicineForm = {
  name: string;
  category: string;
  dose: string;
  custom: string;
  rule: string;
  time: string;
};

export default function MedicineContent({ meds, logs, onMeds, onLogs }: {
  meds: Medicine[];
  logs: MedicineLogs;
  onMeds: (value: Medicine[]) => void;
  onLogs: (value: MedicineLogs) => void;
}) {
  const [form, setForm] = useState<MedicineForm>({ name: "", category: MEDICINE_CATEGORY.HYPERTENSION, dose: MEDICINE_DOSE.ONCE, custom: "", rule: MEDICINE_RULE.AFTER_MEAL, time: "" });
  const log = logs[today()] || {};

  const addMedicine = (event: FormEvent) => {
    event.preventDefault();
    const dose = form.dose === MEDICINE_DOSE.CUSTOM ? form.custom : form.dose;
    if (!form.name.trim() || !dose || !form.time) return;
    onMeds([...meds, { iId: Date.now(), szName: form.name.trim(), szDose: dose, szRule: form.rule, szTime: form.time, szCategory: form.category }].sort((a, b) => a.szTime.localeCompare(b.szTime)));
    setForm({ ...form, name: "", custom: "", time: "" });
  };

  const toggleTaken = (medicine: Medicine) => {
    const next = { ...logs, [today()]: { ...log } };
    if (log[medicine.iId]) delete next[today()][medicine.iId];
    else next[today()][medicine.iId] = new Date().toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });
    onLogs(next);
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-lg font-bold text-teal-800">Obatku</CardTitle>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Atur jadwal minum obat, tandai catatan harian, dan sambungkan ke pengingat atau kalender HP Anda.
          </p>
          <div className="pt-2">
            <Button type="button" variant="outline" onClick={() => {
              if (!("Notification" in window)) return;
              void Notification.requestPermission().then((permission) => {
                if (permission === "granted") new Notification("Ben-SIP UPT PKM Benjeng", { body: "Pengingat telah diaktifkan." });
              });
            }}>
              Aktifkan Pengingat Perangkat
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="mb-4 rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50 to-slate-50 p-3.5 text-sm">
            Gunakan tombol <strong>Simpan ke Kalender HP (.ics)</strong> atau <strong>Google Calendar</strong> pada daftar obat.
          </div>
          <form onSubmit={addMedicine} className="border-t border-slate-200 pt-5">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Nama Obat *" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
              <Select label="Kategori Penyakit" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                <option>{MEDICINE_CATEGORY.HYPERTENSION}</option><option>{MEDICINE_CATEGORY.DIABETES}</option><option>{MEDICINE_CATEGORY.OTHER}</option>
              </Select>
              <Select label="Dosis / Aturan Pakai *" value={form.dose} onChange={(event) => setForm({ ...form, dose: event.target.value })}>
                <option>{MEDICINE_DOSE.ONCE}</option><option>{MEDICINE_DOSE.TWICE}</option><option>{MEDICINE_DOSE.THRICE}</option><option>{MEDICINE_DOSE.CUSTOM}</option>
              </Select>
              {form.dose === MEDICINE_DOSE.CUSTOM && <Field label="Dosis khusus" value={form.custom} onChange={(event) => setForm({ ...form, custom: event.target.value })} required />}
              <Select label="Aturan Minum *" value={form.rule} onChange={(event) => setForm({ ...form, rule: event.target.value })}>
                <option>{MEDICINE_RULE.BEFORE_MEAL}</option><option>{MEDICINE_RULE.AFTER_MEAL}</option><option>{MEDICINE_RULE.BEFORE_SLEEP}</option><option>{MEDICINE_RULE.AFTER_WAKE}</option><option>{MEDICINE_RULE.MORNING}</option><option>{MEDICINE_RULE.NIGHT}</option>
              </Select>
              <Field label="Jam Pengingat Minum *" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required />
            </div>
            <Button>Tambah Jadwal Obat</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold text-teal-800">Catatan Harian Konsumsi Obat ({new Date().toLocaleDateString(LOCALE, { dateStyle: "long" })})</CardTitle>
          <p className="text-sm text-muted-foreground">Klik tombol Tandai Sudah Diminum setelah meminum obat.</p>
        </CardHeader>
        <CardContent>
          {meds.length ? meds.map((medicine) => {
            const taken = log[medicine.iId];
            const title = `Minum Obat: ${medicine.szName} (${medicine.szDose})`;
            return (
              <article key={medicine.iId} className={`mb-3 rounded-xl border p-4 ${taken ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-bold">Pukul {medicine.szTime} — {medicine.szName} <span className="ml-1 inline-flex rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-700">{medicine.szCategory}</span></div>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold"><span className="rounded-md bg-slate-100 px-2.5 py-1">Dosis: {medicine.szDose}</span><span className="rounded-md bg-slate-100 px-2.5 py-1">Aturan: {medicine.szRule}</span></div>
                    {taken && <div className="mt-1.5 text-xs font-semibold text-green-700">Status: Sudah diminum pukul {taken}</div>}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="secondary" onClick={() => saveToCalendar(`pengingat-obat-${medicine.iId}.ics`, today(), medicine.szTime, title, `Kategori: ${medicine.szCategory}`)}>Kalender HP (.ics)</Button>
                    <a className="inline-flex items-center rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700" target="_blank" rel="noreferrer" href={googleCalendarUrl(title, today(), medicine.szTime, `Dosis: ${medicine.szDose}\nAturan: ${medicine.szRule}`)}>Google Calendar</a>
                    <Button type="button" variant={taken ? "secondary" : "outline"} onClick={() => toggleTaken(medicine)}>{taken ? "Batalkan" : "Tandai Sudah Diminum"}</Button>
                    <Button type="button" variant="destructive" onClick={() => onMeds(meds.filter((item) => item.iId !== medicine.iId))}>Hapus</Button>
                  </div>
                </div>
              </article>
            );
          }) : <p className="p-3 text-center text-slate-500">Belum ada jadwal obat. Tambahkan jadwal obat Anda di atas.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
