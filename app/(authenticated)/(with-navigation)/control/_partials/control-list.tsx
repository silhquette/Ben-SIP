"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LOCALE } from "@/lib/constants";
import { Calendar } from "lucide-react";
import {
  deleteControl,
  updateControl,
} from "../_actions/control";
import type { PatientControl } from "../_data/control-data";
import { createControlCalendar } from "../_utils/control-calendar";

export default function ControlList({
  controls,
  onUpdated,
  onDeleted,
}: {
  controls: PatientControl[];
  onUpdated: (control: PatientControl) => void;
  onDeleted: (id: string) => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeControls = controls.filter((control) => !control.bFinished);

  const downloadCalendar = () => {
    if (!activeControls.length || isGenerating) return;

    setIsGenerating(true);
    try {
      const calendar = createControlCalendar(activeControls);
      const blob = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "jadwal-kontrol.ics";
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      // Invalid control data should not trigger a download.
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleFinished = async (control: PatientControl) => {
    setSubmitting(true);
    setError(null);

    const result = await updateControl(control, {
      dtmControl: control.dtmControl,
      dtmControlTime: control.dtmControlTime,
      szLocation: control.szLocation,
      szDescription: control.szDescription,
      bActive: control.bActive,
      bFinished: !control.bFinished,
    });

    if (result.success) onUpdated(result.data);
    else setError(result.message);

    setSubmitting(false);
  };

  const removeControl = async (control: PatientControl) => {
    setSubmitting(true);
    setError(null);

    const result = await deleteControl(control.szControlId);

    if (result.success) onDeleted(control.szControlId);
    else setError(result.message);

    setSubmitting(false);
  };

  return (
    <Card className="mt-5">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-sky-800">
          Daftar Jadwal Kontrol Anda
        </CardTitle>
        <CardDescription>
          Tandai jadwal sebagai selesai setelah pemeriksaan dilakukan.
        </CardDescription>
        <Button
          type="button"
          variant="outline"
          className="text-primary"
          disabled={!activeControls.length || isGenerating}
          onClick={downloadCalendar}
        >
          <Calendar />
          <span>Unduh Jadwal Kontrol (.ics)</span>
        </Button>
      </CardHeader>
      <CardContent>
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        {controls.length ? (
          controls.map((control) => (
            <article
              key={control.szControlId}
              className={`mb-3 rounded-xl border p-4 ${control.bFinished ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}
            >
              <div className="flex flex-wrap md:items-end items-stretch justify-between gap-3">
                <div>
                  <span
                    className={`mb-2 inline-flex lg:hidden rounded-full border px-2.5 py-1 text-xs font-bold ${control.bFinished ? "border-green-200 bg-green-50 text-green-700" : "border-amber-200 bg-amber-50 text-amber-700"}`}
                  >
                    {control.bFinished ? "Selesai Kontrol" : "Terjadwal"}
                  </span>
                  <div className="font-bold flex items-center gap-2">
                    <span>
                      {new Date(
                      `${control.dtmControl}T00:00:00`,
                      ).toLocaleDateString(LOCALE, { dateStyle: "full" })} •
                      Pukul {control.dtmControlTime}{" "}
                      </span>
                    <span
                      className={`ml-1 lg:inline-flex hidden rounded-full border px-2.5 py-1 text-xs font-bold ${control.bFinished ? "border-green-200 bg-green-50 text-green-700" : "border-amber-200 bg-amber-50 text-amber-700"}`}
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
                <div className="flex flex-wrap gap-2 items-center justify-end">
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
  );
}
