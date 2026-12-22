"use client";

import { FormEvent, useState } from "react";
import { BookCheck } from "lucide-react";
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
  ComboboxItem,
  ComboboxInput,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createControl } from "../_actions/control";
import {
  CONTROL_DEFAULT_PLACE,
  CONTROL_DEFAULT_TIME,
  CONTROL_LOCATION_OPTIONS,
} from "../_data/control-constants";
import type { PatientControl } from "../_data/control-data";
import type { ControlForm } from "../_data/control-schema";

function today() {
  return new Date().toISOString().slice(0, 10);
}

const CONTROL_INITIAL_DATA: ControlForm = {
  dtmControl: today(),
  dtmControlTime: CONTROL_DEFAULT_TIME,
  szLocation: CONTROL_DEFAULT_PLACE,
  szDescription: "",
};

export default function ControlForm({
  onCreated,
}: {
  onCreated: (control: PatientControl) => void;
}) {
  const [form, setForm] = useState<ControlForm>(CONTROL_INITIAL_DATA);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addControl = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const result = await createControl({
      ...form,
      szLocation: form.szLocation.trim(),
      szDescription: form.szDescription.trim(),
    });

    if (result.success) {
      setForm({ ...CONTROL_INITIAL_DATA, dtmControl: today() });
      onCreated(result.data);
    } else {
      setError(result.message);
    }

    setSubmitting(false);
  };

  return (
    <Card>
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="flex items-center gap-3 text-xl text-sky-700 sm:text-2xl">
          <span className="rounded-md bg-sky-600 p-1.5 text-white">
            <BookCheck aria-hidden="true" className="size-5" />
          </span>
          <span>Kontrolku</span>
        </CardTitle>
        <CardDescription className="mt-2 max-w-2xl text-base leading-snug">
          Catat jadwal pemeriksaan kesehatan Anda.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        <form onSubmit={(event) => void addControl(event)}>
          <FieldGroup className="grid gap-4 md:grid-cols-3">
            <Field>
              <FieldLabel htmlFor="control-date">Tanggal Kontrol</FieldLabel>
              <Input
                id="control-date"
                type="date"
                value={form.dtmControl}
                onChange={(event) =>
                  setForm({ ...form, dtmControl: event.target.value })
                }
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="control-time">Perkiraan Jam</FieldLabel>
              <Input
                id="control-time"
                type="time"
                value={form.dtmControlTime}
                onChange={(event) =>
                  setForm({ ...form, dtmControlTime: event.target.value })
                }
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="control-place">
                Poli / Lokasi Kontrol
              </FieldLabel>
              <Combobox
                items={CONTROL_LOCATION_OPTIONS}
                value={form.szLocation}
                onValueChange={(value) => {
                  if (typeof value === "string") {
                    setForm({ ...form, szLocation: value });
                  }
                }}
              >
                <ComboboxInput
                  id="control-place"
                  className="w-full"
                  placeholder="Pilih lokasi kontrol"
                  required
                />
                <ComboboxContent>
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
            <Field className="md:col-span-3">
              <FieldLabel htmlFor="control-note">
                Catatan Persiapan (Opsional)
              </FieldLabel>
              <Input
                id="control-note"
                value={form.szDescription}
                onChange={(event) =>
                  setForm({ ...form, szDescription: event.target.value })
                }
              />
            </Field>
          </FieldGroup>
          <div className="mt-4 flex w-full justify-end">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Jadwal"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
