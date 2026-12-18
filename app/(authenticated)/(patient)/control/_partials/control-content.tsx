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
import { LOCALE } from "@/lib/constants";
import {
  createControl,
  deleteControl,
  updateControl,
  type ControlValues,
} from "@/app/actions/control";
import {
  CONTROL_DEFAULT_PLACE,
  CONTROL_DEFAULT_TIME,
  type PatientControl,
} from "../_data/control-data";
import { BookCheck } from "lucide-react";

const initialValues: Omit<ControlValues, "bActive" | "bFinished"> = {
  dtmControl: new Date().toISOString().slice(0, 10),
  dtmControlTime: CONTROL_DEFAULT_TIME,
  szLocation: CONTROL_DEFAULT_PLACE,
  szDescription: "",
};

export default function ControlContent({
  controls,
  setControls,
  loading,
  error,
  reload,
}: {
  controls: PatientControl[];
  setControls: (value: PatientControl[]) => void;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}) {
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const addControl = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setActionError(null);
    const result = await createControl({
      ...values,
      bActive: true,
      bFinished: false,
    });
    if (result.success) {
      setValues({
        ...initialValues,
        dtmControl: new Date().toISOString().slice(0, 10),
      });
      await reload();
    } else setActionError(result.message);
    setSubmitting(false);
  };

  const toggleFinished = async (control: PatientControl) => {
    setSubmitting(true);
    setActionError(null);
    const result = await updateControl(control, {
      dtmControl: control.dtmControl,
      dtmControlTime: control.dtmControlTime,
      szLocation: control.szLocation,
      szDescription: control.szDescription,
      bActive: control.bActive,
      bFinished: !control.bFinished,
    });
    if (result.success) await reload();
    else setActionError(result.message);
    setSubmitting(false);
  };

  const removeControl = async (control: PatientControl) => {
    setSubmitting(true);
    setActionError(null);
    const result = await deleteControl(control.szControlId);
    if (result.success) {
      setControls(
        controls.filter((item) => item.szControlId !== control.szControlId),
      );
      await reload();
    } else setActionError(result.message);
    setSubmitting(false);
  };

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
          <CardDescription className="mt-2 max-w-2xl text-base leading-snug">
            Catat jadwal pemeriksaan kesehatan Anda.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-2">
          {(error || actionError) && (
            <p className="mb-4 text-sm text-red-600">{error || actionError}</p>
          )}
          <form onSubmit={(event) => void addControl(event)}>
            <FieldGroup className="grid gap-4 md:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="control-date">Tanggal Kontrol</FieldLabel>
                <Input
                  id="control-date"
                  type="date"
                  value={values.dtmControl}
                  onChange={(event) =>
                    setValues({ ...values, dtmControl: event.target.value })
                  }
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="control-time">Perkiraan Jam</FieldLabel>
                <Input
                  id="control-time"
                  type="time"
                  value={values.dtmControlTime}
                  onChange={(event) =>
                    setValues({ ...values, dtmControlTime: event.target.value })
                  }
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="control-place">
                  Poli / Lokasi Kontrol
                </FieldLabel>
                <Input
                  id="control-place"
                  value={values.szLocation}
                  onChange={(event) =>
                    setValues({ ...values, szLocation: event.target.value })
                  }
                  required
                />
              </Field>
              <Field className="md:col-span-3">
                <FieldLabel htmlFor="control-note">
                  Catatan Persiapan (Opsional)
                </FieldLabel>
                <Input
                  id="control-note"
                  value={values.szDescription}
                  onChange={(event) =>
                    setValues({ ...values, szDescription: event.target.value })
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
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold text-teal-800">
            Daftar Jadwal Kontrol Anda
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center text-slate-500">
              Memuat jadwal kontrol...
            </p>
          ) : controls.length ? (
            controls.map((control) => (
              <article
                key={control.szControlId}
                className={`mb-3 rounded-xl border p-4 ${control.bFinished ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-bold">
                      {new Date(
                        `${control.dtmControl}T00:00:00`,
                      ).toLocaleDateString(LOCALE, { dateStyle: "full" })}{" "}
                      • Pukul {control.dtmControlTime}{" "}
                      <span
                        className={`ml-1 inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${control.bFinished ? "border-green-200 bg-green-50 text-green-700" : "border-amber-200 bg-amber-50 text-amber-700"}`}
                      >
                        {control.bFinished ? "Selesai Kontrol" : "Terjadwal"}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-slate-600">
                      Lokasi: {control.szLocation}
                    </div>
                    {control.szDescription && (
                      <div className="text-sm text-slate-500">
                        Catatan: {control.szDescription}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant={control.bFinished ? "secondary" : "outline"}
                      disabled={submitting}
                      onClick={() => void toggleFinished(control)}
                    >
                      {control.bFinished ? "Batalkan" : "Selesai Kontrol"}
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      disabled={submitting}
                      onClick={() => void removeControl(control)}
                    >
                      Hapus
                    </Button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="text-center text-slate-500">
              Belum ada jadwal kontrol terjadwal.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
