"use client";

import { useEffect, useState } from "react";
import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import MedicineContent from "./_partials/medicine-content";
import {
  MEDICINE_LOG_STORAGE_KEY,
  MEDICINE_STORAGE_KEY,
  Medicine,
  MedicineLogs,
} from "./_constants/medicine";

export default function MedicinePage() {
  const [meds, setMeds] = useState<Medicine[]>([]);
  const [logs, setLogs] = useState<MedicineLogs>({});

  useEffect(() => {
    try {
      const storedMeds = localStorage.getItem(MEDICINE_STORAGE_KEY);
      const storedLogs = localStorage.getItem(MEDICINE_LOG_STORAGE_KEY);
      if (storedMeds) setMeds(JSON.parse(storedMeds) as Medicine[]);
      if (storedLogs) setLogs(JSON.parse(storedLogs) as MedicineLogs);
    } catch {
      setMeds([]);
      setLogs({});
    }
  }, []);

  const updateMeds = (value: Medicine[]) => {
    setMeds(value);
    localStorage.setItem(MEDICINE_STORAGE_KEY, JSON.stringify(value));
  };

  const updateLogs = (value: MedicineLogs) => {
    setLogs(value);
    localStorage.setItem(MEDICINE_LOG_STORAGE_KEY, JSON.stringify(value));
  };

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <MedicineContent
            meds={meds}
            logs={logs}
            onMeds={updateMeds}
            onLogs={updateLogs}
          />
        </section>
      </main>
    </>
  );
}
