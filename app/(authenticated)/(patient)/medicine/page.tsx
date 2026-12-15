"use client";

import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import MedicineContent from "./_partials/medicine-content";
import { useMedicineLogs, useMedicines } from "./_data/medicine-data";

export default function MedicinePage() {
  const [meds, setMeds] = useMedicines();
  const [logs, setLogs] = useMedicineLogs();

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <MedicineContent
            meds={meds}
            logs={logs}
            onMeds={setMeds}
            onLogs={setLogs}
          />
        </section>
      </main>
    </>
  );
}