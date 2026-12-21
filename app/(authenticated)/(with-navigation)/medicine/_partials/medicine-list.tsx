"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { deleteMedicine } from "../_actions/medicine";
import { LOCALE } from "@/lib/constants";
import type { MedicineData, MedicineLogs } from "../_data/medicine-data";
import { Bell } from "lucide-react";
import { createMedicineCalendar } from "../_utils/medicine-calendar";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function MedicineList({
  meds,
  logs,
  onLogs,
  onDeleted,
}: {
  meds: MedicineData[];
  logs: MedicineLogs;
  onLogs: (value: MedicineLogs) => void;
  onDeleted: (id: string) => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const log = logs[today()] || {};

  const downloadCalendar = () => {
    if (!meds.length || isGenerating) return;

    setIsGenerating(true);
    try {
      const calendar = createMedicineCalendar(meds);
      const blob = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "pengingat-obat.ics";
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      // Invalid medicine data should not trigger a download.
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleTaken = (medicine: MedicineData) => {
    const next = { ...logs, [today()]: { ...log } };
    if (log[medicine.szMedicineId]) 
      delete next[today()][medicine.szMedicineId];
    else 
      next[today()][medicine.szMedicineId] = new Date().toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });
    onLogs(next);
  };

  const removeMedicine = async (medicine: MedicineData) => {
    setSubmitting(true);
    setError(null);
    
    const result = await deleteMedicine(medicine.szMedicineId);
    
    if (result.success) 
      onDeleted(medicine.szMedicineId);
    else 
      setError(result.message);
    
    setSubmitting(false);
  };

  return (
    <Card className="mt-5">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-sky-800">Catatan Harian Konsumsi Obat ({new Date().toLocaleDateString(LOCALE, { dateStyle: "long" })})</CardTitle>
        <CardDescription>
          <div className="flex flex-col gap-2">
            <span>Klik tombol Tandai Sudah Diminum setelah meminum obat.</span>
            <Button
              type="button"
              variant="outline"
              className="md:max-w-46 text-primary"
              disabled={!meds.length || isGenerating}
              onClick={downloadCalendar}
            >
              <Bell />
              <span>Unduh Pengingat (.ics)</span>
            </Button>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        {meds.length ? meds.map((medicine) => {
          const taken = log[medicine.szMedicineId];
          return (
            <article key={medicine.szMedicineId} className={`mb-3 rounded-xl border p-4 ${taken ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}>
              <div className="flex flex-col md:flex-row flex-wrap md:items-end items-stretch justify-between gap-3">
                <div>
                  <div className="font-bold flex gap-2 items-center"><span>{medicine.szMedName} — Pukul {medicine.dtmConsume}</span><span className="hidden ml-1 md:inline-flex rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-700">{medicine.szMedCategory}</span></div>
                  <span className="md:hidden inline-flex rounded-full border border-sky-200 bg-sky-100 px-2.5 py-1 my-1.5 text-xs font-bold text-sky-700">{medicine.szMedCategory}</span>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold"><span className="rounded-md bg-slate-100 px-2 py-1">Dosis: {medicine.szSpecialDose || medicine.szDose}</span><span className="rounded-md bg-slate-100 px-2 py-1">Aturan: {medicine.szRules}</span></div>
                </div>
                <div className="flex flex-wrap gap-2 items-center justify-end">
                  {taken && <div className="md:inline-block hidden text-xs font-semibold text-green-700">Status: Sudah diminum pukul {taken}</div>}
                  <Button type="button" variant={"outline"} onClick={() => toggleTaken(medicine)}>{taken ? "Batalkan" : "Tandai Sudah Diminum"}</Button>
                  <Button type="button" variant="destructive" disabled={submitting} onClick={() => void removeMedicine(medicine)}>Hapus</Button>
                  {taken && <div className="inline-block md:hidden text-xs font-semibold text-green-700">Status: Sudah diminum pukul {taken}</div>}
                </div>
              </div>
            </article>
          );
        }) : <p className="p-3 text-center text-slate-500">Belum ada jadwal obat. Tambahkan jadwal obat Anda di atas.</p>}
      </CardContent>
    </Card>
  );
}
