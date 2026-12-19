"use client";

import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import MedicineForm from "./medicine-form";
import MedicineList from "./medicine-list";
import { useMedicineLogs, type MedicineData } from "../_data/medicine-data";
import { useState } from "react";

export default function MedicinePage({ data }: { data: MedicineData[] }) {
  const [meds, setMeds] = useState(data);
  const [logs, setLogs] = useMedicineLogs();

  const medicineNames = Array.from(
    new Set(meds.map((medicine) => medicine.szMedName.trim()).filter(Boolean)),
  );

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <MedicineForm
            medicineNames={medicineNames}
            onCreated={(medicine) => setMeds((current) => [...current, medicine])}
          />
          <MedicineList
            meds={meds}
            logs={logs}
            onLogs={setLogs}
            onDeleted={(szMedicineId) => setMeds((current) => current.filter((medicine) => medicine.szMedicineId !== szMedicineId))}
          />
        </section>
      </main>
    </>
  );
}
