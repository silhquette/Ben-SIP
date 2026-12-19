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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { MedicineNameCombobox } from "@/components/ui/medicine-name-combobox";
import { MedicineCombobox } from "../_components/medicine-combobox";
import { Pill } from "lucide-react";

import { createMedicine } from "@/app/actions/medicine";
import { MEDICINE_CATEGORY, MEDICINE_DOSE, MEDICINE_RULE} from "../_data/medicine-constants";
import { type MedicineData } from "../_data/medicine-data";
import type { MedicineForm } from "../_data/medicine-schema";

const MEDICINE_INITIAL_DATA: MedicineForm = {
  szMedName: "",
  szMedCategory: MEDICINE_CATEGORY.HYPERTENSION,
  szDose: MEDICINE_DOSE.ONCE,
  szSpecialDose: "",
  szRules: MEDICINE_RULE.AFTER_MEAL,
  dtmConsume: "",
};

export default function MedicineForm({ medicineNames, onCreated }: {
  medicineNames: string[];
  onCreated: (medicine: MedicineData) => void;
}) {
  const [form, setForm] = useState<MedicineForm>(MEDICINE_INITIAL_DATA);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addMedicine = async (event: FormEvent) => {
    event.preventDefault();

    setSubmitting(true);
    setError(null);
    
    const result = await createMedicine({ ...form, szMedName: form.szMedName.trim(), szSpecialDose: form.szDose === MEDICINE_DOSE.CUSTOM ? form.szSpecialDose.trim() : "" });
    
    if (result.success) {
      setForm({ ...MEDICINE_INITIAL_DATA });
      onCreated(result.data);
    }
    else
    {
      setError(result.message);
    }
    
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
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        <form onSubmit={(event) => void addMedicine(event)}>
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <MedicineNameCombobox
              value={form.szMedName}
              items={medicineNames}
              onValueChange={(szMedName) => setForm({ ...form, szMedName })}
            />
            <MedicineCombobox
              id="medicine-category"
              label="Kategori Penyakit"
              value={form.szMedCategory}
              items={[MEDICINE_CATEGORY.HYPERTENSION, MEDICINE_CATEGORY.DIABETES, MEDICINE_CATEGORY.OTHER]}
              onValueChange={(szMedCategory) => setForm({ ...form, szMedCategory })}
            />
            <MedicineCombobox
              id="medicine-dose"
              label="Dosis / Aturan Pakai *"
              value={form.szDose}
              items={[MEDICINE_DOSE.ONCE, MEDICINE_DOSE.TWICE, MEDICINE_DOSE.THRICE, MEDICINE_DOSE.CUSTOM]}
              onValueChange={(szDose) => setForm({ ...form, szDose })}
            />
            {form.szDose === MEDICINE_DOSE.CUSTOM && (
              <Field>
                <FieldLabel htmlFor="medicine-custom-dose">Dosis khusus</FieldLabel>
                <Input id="medicine-custom-dose" value={form.szSpecialDose} onChange={(event) => setForm({ ...form, szSpecialDose: event.target.value })} required />
              </Field>
            )}
            <MedicineCombobox
              id="medicine-rule"
              label="Aturan Minum *"
              value={form.szRules}
              items={[MEDICINE_RULE.BEFORE_MEAL, MEDICINE_RULE.AFTER_MEAL, MEDICINE_RULE.BEFORE_SLEEP, MEDICINE_RULE.AFTER_WAKE, MEDICINE_RULE.MORNING, MEDICINE_RULE.NIGHT]}
              onValueChange={(szRules) => setForm({ ...form, szRules })}
            />
            <Field>
              <FieldLabel htmlFor="medicine-time">Jam Pengingat Minum *</FieldLabel>
              <Input id="medicine-time" type="time" value={form.dtmConsume} onChange={(event) => setForm({ ...form, dtmConsume: event.target.value })} required />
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
  </div>;
}
