"use client";

import { FormEvent, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LOCALE } from "@/lib/constants";
import {
  CONTROL_DEFAULT_PLACE,
  CONTROL_DEFAULT_TIME,
  PatientControl,
  type ControlSchedule,
} from "../_data/control-data";
import { BookCheck } from "lucide-react";

type ControlValues = Omit<PatientControl, "szControlId">

const emptyValues: ControlValues = { 
  dtmControl: new Date().toISOString().slice(0, 10), 
  dtmControlTime: CONTROL_DEFAULT_TIME, 
  szLocation: CONTROL_DEFAULT_PLACE, 
  szDescription: "" 
}

export default function ControlContent({ controls, onSave }: { controls: ControlSchedule[]; onSave: (value: ControlSchedule[]) => void }) {
  const [values, setValues] = useState<ControlValues>(() => emptyValues)

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="flex items-center gap-3 text-xl text-teal-700 sm:text-2xl">
            <span className="rounded-md bg-teal-600 p-1.5 text-white">
              <BookCheck aria-hidden="true" className="size-5" />
            </span>
            <span>Pantau Angkaku</span>
          </CardTitle>
          <CardDescription className="max-w-2xl text-base mt-2 leading-snug">
            Catat hasil pemeriksaan Tekanan Darah, Gula Darah, Berat Badan,
            Tinggi Badan, IMT, dan Lingkar Perut Anda.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-2">
          <form onSubmit={() => {}}>
            <FieldGroup className="grid gap-4 md:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="control-date">Tanggal Kontrol</FieldLabel>
                <Input id="control-date" type="date" value={values.dtmControl} onChange={(event) => setValues({ ...values, dtmControl: event.target.value })} required />
              </Field>
              <Field>
                <FieldLabel htmlFor="control-time">Perkiraan Jam</FieldLabel>
                <Input id="control-time" type="time" value={values.dtmControlTime} onChange={(event) => setValues({ ...values, dtmControlTime: event.target.value })} required />
              </Field>
              <Field>
                <FieldLabel htmlFor="control-place">Poli / Lokasi Kontrol</FieldLabel>
                <Input id="control-place" value={values.szLocation} onChange={(event) => setValues({ ...values, szLocation: event.target.value })} required />
              </Field>
              <Field className="md:col-span-3">
                <FieldLabel htmlFor="control-note">Catatan Persiapan (Opsional)</FieldLabel>
                <Input id="control-note" value={values.szDescription} onChange={(event) => setValues({ ...values, szDescription: event.target.value })} />
              </Field>
            </FieldGroup>
            <div className="flex justify-end mt-4 w-full">
              <Button>Simpan Jadwal</Button>
            </div>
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
                  <Button type="button" variant="secondary" onClick={() => {}}>Kalender HP (.ics)</Button>
                  <a className="inline-flex items-center rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700" target="_blank" rel="noreferrer" href={''}>Google Calendar</a>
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
