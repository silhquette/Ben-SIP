"use client";

import { FormEvent, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LOCALE } from "@/lib/constants";
import { createMedicine, deleteMedicine } from "@/app/actions/medicine";
import { MEDICINE_CATEGORY, MEDICINE_DOSE, MEDICINE_RULE, type Medicine, type MedicineLogs } from "../_data/medicine-data";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="mb-4 block text-sm font-semibold text-slate-700">{label}<input {...props} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10" /></label>;
}

function Select({ label, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return <label className="mb-4 block text-sm font-semibold text-slate-700">{label}<select {...props} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10">{children}</select></label>;
}

type MedicineForm = { name: string; category: string; dose: string; custom: string; rule: string; time: string };

export default function MedicineContent({ meds, logs, onLogs, loading, error, reload }: {
  meds: Medicine[];
  logs: MedicineLogs;
  onLogs: (value: MedicineLogs) => void;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}) {
  const [form, setForm] = useState<MedicineForm>({ name: "", category: MEDICINE_CATEGORY.HYPERTENSION, dose: MEDICINE_DOSE.ONCE, custom: "", rule: MEDICINE_RULE.AFTER_MEAL, time: "" });
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const log = logs[today()] || {};

  const addMedicine = async (event: FormEvent) => {
    event.preventDefault();
    const dose = form.dose === MEDICINE_DOSE.CUSTOM ? form.custom : form.dose;
    if (!form.name.trim() || !dose || !form.time) return;
    setSubmitting(true);
    setActionError(null);
    const result = await createMedicine({ szMedName: form.name.trim(), szMedCategory: form.category, szDose: form.dose, szSpecialDose: form.dose === MEDICINE_DOSE.CUSTOM ? form.custom : null, szRules: form.rule, dtmConsume: form.time });
    if (result.success) {
      setForm({ ...form, name: "", custom: "", time: "" });
      await reload();
    } else setActionError(result.message);
    setSubmitting(false);
  };

  const toggleTaken = (medicine: Medicine) => {
    const next = { ...logs, [today()]: { ...log } };
    if (log[medicine.szMedicineId]) delete next[today()][medicine.szMedicineId];
    else next[today()][medicine.szMedicineId] = new Date().toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });
    onLogs(next);
  };

  const removeMedicine = async (medicine: Medicine) => {
    setSubmitting(true);
    setActionError(null);
    const result = await deleteMedicine(medicine.szMedicineId);
    if (result.success) await reload();
    else setActionError(result.message);
    setSubmitting(false);
  };

  return <div className="space-y-5">
    <Card>
      <CardHeader className="border-b border-slate-100"><CardTitle className="text-lg font-bold text-teal-800">Obatku</CardTitle><p className="text-sm leading-relaxed text-muted-foreground">Atur jadwal minum obat dan tandai catatan harian konsumsi obat Anda.</p><div className="pt-2"><Button type="button" variant="outline" onClick={() => { if (!("Notification" in window)) return; void Notification.requestPermission().then((permission) => { if (permission === "granted") new Notification("Ben-SIP UPT PKM Benjeng", { body: "Pengingat telah diaktifkan." }); }); }}>Aktifkan Pengingat Perangkat</Button></div></CardHeader>
      <CardContent className="pt-4">
        {(error || actionError) && <p className="mb-4 text-sm text-red-600">{error || actionError}</p>}
        <form onSubmit={(event) => void addMedicine(event)} className="border-t border-slate-200 pt-5"><div className="grid gap-4 md:grid-cols-2">
          <Field label="Nama Obat *" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <Select label="Kategori Penyakit" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>{MEDICINE_CATEGORY.HYPERTENSION}</option><option>{MEDICINE_CATEGORY.DIABETES}</option><option>{MEDICINE_CATEGORY.OTHER}</option></Select>
          <Select label="Dosis / Aturan Pakai *" value={form.dose} onChange={(event) => setForm({ ...form, dose: event.target.value })}><option>{MEDICINE_DOSE.ONCE}</option><option>{MEDICINE_DOSE.TWICE}</option><option>{MEDICINE_DOSE.THRICE}</option><option>{MEDICINE_DOSE.CUSTOM}</option></Select>
          {form.dose === MEDICINE_DOSE.CUSTOM && <Field label="Dosis khusus" value={form.custom} onChange={(event) => setForm({ ...form, custom: event.target.value })} required />}
          <Select label="Aturan Minum *" value={form.rule} onChange={(event) => setForm({ ...form, rule: event.target.value })}><option>{MEDICINE_RULE.BEFORE_MEAL}</option><option>{MEDICINE_RULE.AFTER_MEAL}</option><option>{MEDICINE_RULE.BEFORE_SLEEP}</option><option>{MEDICINE_RULE.AFTER_WAKE}</option><option>{MEDICINE_RULE.MORNING}</option><option>{MEDICINE_RULE.NIGHT}</option></Select>
          <Field label="Jam Pengingat Minum *" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required />
        </div><Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Tambah Jadwal Obat"}</Button></form>
      </CardContent>
    </Card>
    <Card><CardHeader><CardTitle className="text-lg font-bold text-teal-800">Catatan Harian Konsumsi Obat ({new Date().toLocaleDateString(LOCALE, { dateStyle: "long" })})</CardTitle><p className="text-sm text-muted-foreground">Klik tombol Tandai Sudah Diminum setelah meminum obat.</p></CardHeader><CardContent>
      {loading ? <p className="p-3 text-center text-slate-500">Memuat jadwal obat...</p> : meds.length ? meds.map((medicine) => { const taken = log[medicine.szMedicineId]; return <article key={medicine.szMedicineId} className={`mb-3 rounded-xl border p-4 ${taken ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="font-bold">Pukul {medicine.dtmConsume} — {medicine.szMedName} <span className="ml-1 inline-flex rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-700">{medicine.szMedCategory}</span></div><div className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold"><span className="rounded-md bg-slate-100 px-2.5 py-1">Dosis: {medicine.szSpecialDose || medicine.szDose}</span><span className="rounded-md bg-slate-100 px-2.5 py-1">Aturan: {medicine.szRules}</span></div>{taken && <div className="mt-1.5 text-xs font-semibold text-green-700">Status: Sudah diminum pukul {taken}</div>}</div><div className="flex flex-wrap gap-2"><Button type="button" variant={taken ? "secondary" : "outline"} onClick={() => toggleTaken(medicine)}>{taken ? "Batalkan" : "Tandai Sudah Diminum"}</Button><Button type="button" variant="destructive" disabled={submitting} onClick={() => void removeMedicine(medicine)}>Hapus</Button></div></div></article>; }) : <p className="p-3 text-center text-slate-500">Belum ada jadwal obat. Tambahkan jadwal obat Anda di atas.</p>}
    </CardContent></Card>
  </div>;
}
