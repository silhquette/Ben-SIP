"use client";

import { FormEvent, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LOCALE } from "@/lib/constants";
import { createMedicine, deleteMedicine } from "@/app/actions/medicine";
import { MEDICINE_CATEGORY, MEDICINE_DOSE, MEDICINE_RULE, type Medicine, type MedicineLogs } from "../_data/medicine-data";
import { Pill } from "lucide-react";

function today() {
  return new Date().toISOString().slice(0, 10);
}

type MedicineForm = { name: string; category: string; dose: string; custom: string; rule: string; time: string };

function MedicineCombobox({
  id,
  label,
  value,
  items,
  onValueChange,
}: {
  id: string;
  label: string;
  value: string;
  items: readonly string[];
  onValueChange: (value: string) => void;
}) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Combobox
        items={items}
        value={value}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") onValueChange(nextValue);
        }}
      >
        <ComboboxInput id={id} className="w-full" placeholder={label} />
        <ComboboxContent>
          <ComboboxEmpty>Tidak ada pilihan.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}

function MedicineNameCombobox({
  value,
  items,
  onValueChange,
}: {
  value: string;
  items: readonly string[];
  onValueChange: (value: string) => void;
}) {
  const selectedValue = items.includes(value) ? value : null;

  return (
    <Field>
      <FieldLabel htmlFor="medicine-name">Nama Obat *</FieldLabel>
      <Combobox
        items={items}
        value={selectedValue}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") onValueChange(nextValue);
        }}
        onInputValueChange={onValueChange}
      >
        <ComboboxInput
          id="medicine-name"
          className="w-full"
          placeholder="Cari atau ketik nama obat"
          required
        />
        <ComboboxContent>
          <ComboboxEmpty>
            Nama baru bisa langsung diketik dan disimpan.
          </ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}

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
  const medicineNames = Array.from(
    new Set(meds.map((medicine) => medicine.szMedName.trim()).filter(Boolean)),
  );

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
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="flex items-center gap-3 text-xl text-teal-700 sm:text-2xl">
          <span className="rounded-md bg-teal-600 p-1.5 text-white">
            <Pill aria-hidden="true" className="size-5" />
          </span>
          <span>Obatku</span>
        </CardTitle>
        <CardDescription className="mt-2 max-w-2xl text-base leading-snug">
          Atur jadwal minum obat dan tandai catatan harian konsumsi obat Anda.
        </CardDescription>
        <Button
          className="mt-2 w-fit"
          type="button"
          variant="outline"
          onClick={() => {
            if (!("Notification" in window)) return;
            void Notification.requestPermission().then((permission) => {
              if (permission === "granted") {
                new Notification("Ben-SIP UPT PKM Benjeng", {
                  body: "Pengingat telah diaktifkan.",
                });
              }
            });
          }}
        >
          Aktifkan Pengingat Perangkat
        </Button>
      </CardHeader>
      <CardContent className="pb-2">
        {(error || actionError) && <p className="mb-4 text-sm text-red-600">{error || actionError}</p>}
        <form onSubmit={(event) => void addMedicine(event)}>
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <MedicineNameCombobox
              value={form.name}
              items={medicineNames}
              onValueChange={(name) => setForm({ ...form, name })}
            />
            <MedicineCombobox
              id="medicine-category"
              label="Kategori Penyakit"
              value={form.category}
              items={[MEDICINE_CATEGORY.HYPERTENSION, MEDICINE_CATEGORY.DIABETES, MEDICINE_CATEGORY.OTHER]}
              onValueChange={(category) => setForm({ ...form, category })}
            />
            <MedicineCombobox
              id="medicine-dose"
              label="Dosis / Aturan Pakai *"
              value={form.dose}
              items={[MEDICINE_DOSE.ONCE, MEDICINE_DOSE.TWICE, MEDICINE_DOSE.THRICE, MEDICINE_DOSE.CUSTOM]}
              onValueChange={(dose) => setForm({ ...form, dose })}
            />
            {form.dose === MEDICINE_DOSE.CUSTOM && (
              <Field>
                <FieldLabel htmlFor="medicine-custom-dose">Dosis khusus</FieldLabel>
                <Input id="medicine-custom-dose" value={form.custom} onChange={(event) => setForm({ ...form, custom: event.target.value })} required />
              </Field>
            )}
            <MedicineCombobox
              id="medicine-rule"
              label="Aturan Minum *"
              value={form.rule}
              items={[MEDICINE_RULE.BEFORE_MEAL, MEDICINE_RULE.AFTER_MEAL, MEDICINE_RULE.BEFORE_SLEEP, MEDICINE_RULE.AFTER_WAKE, MEDICINE_RULE.MORNING, MEDICINE_RULE.NIGHT]}
              onValueChange={(rule) => setForm({ ...form, rule })}
            />
            <Field>
              <FieldLabel htmlFor="medicine-time">Jam Pengingat Minum *</FieldLabel>
              <Input id="medicine-time" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required />
            </Field>
          </FieldGroup>
          <div className="mt-4 flex w-full justify-end">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Tambah Jadwal Obat"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
    <Card><CardHeader><CardTitle className="text-lg font-bold text-teal-800">Catatan Harian Konsumsi Obat ({new Date().toLocaleDateString(LOCALE, { dateStyle: "long" })})</CardTitle><CardDescription>Klik tombol Tandai Sudah Diminum setelah meminum obat.</CardDescription></CardHeader><CardContent>
      {loading ? <p className="p-3 text-center text-slate-500">Memuat jadwal obat...</p> : meds.length ? meds.map((medicine) => { const taken = log[medicine.szMedicineId]; return <article key={medicine.szMedicineId} className={`mb-3 rounded-xl border p-4 ${taken ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="font-bold">Pukul {medicine.dtmConsume} — {medicine.szMedName} <span className="ml-1 inline-flex rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-700">{medicine.szMedCategory}</span></div><div className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold"><span className="rounded-md bg-slate-100 px-2.5 py-1">Dosis: {medicine.szSpecialDose || medicine.szDose}</span><span className="rounded-md bg-slate-100 px-2.5 py-1">Aturan: {medicine.szRules}</span></div>{taken && <div className="mt-1.5 text-xs font-semibold text-green-700">Status: Sudah diminum pukul {taken}</div>}</div><div className="flex flex-wrap gap-2"><Button type="button" variant={taken ? "secondary" : "outline"} onClick={() => toggleTaken(medicine)}>{taken ? "Batalkan" : "Tandai Sudah Diminum"}</Button><Button type="button" variant="destructive" disabled={submitting} onClick={() => void removeMedicine(medicine)}>Hapus</Button></div></div></article>; }) : <p className="p-3 text-center text-slate-500">Belum ada jadwal obat. Tambahkan jadwal obat Anda di atas.</p>}
    </CardContent></Card>
  </div>;
}
