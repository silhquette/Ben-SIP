"use client";

import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import MedicineContent from "./_partials/medicine-content";
import { useMedicineLogs, type Medicine } from "./_data/medicine-data";
import { getMedicines } from "@/app/actions/medicine";
import { useCallback, useEffect, useState } from "react";

export default function MedicineClient() {
  const [meds, setMeds] = useState<Medicine[]>([]);
  const [logs, setLogs] = useMedicineLogs();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await getMedicines();
    if (result.success) {
      setMeds(result.data);
      setError(null);
    } else {
      setError(result.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <MedicineContent meds={meds} logs={logs} onLogs={setLogs} loading={loading} error={error} reload={load} />
        </section>
      </main>
    </>
  );
}
