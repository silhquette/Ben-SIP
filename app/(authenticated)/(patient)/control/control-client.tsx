"use client";

import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import ControlContent from "./_partials/control-content";
import { getControls } from "@/app/actions/control";
import { useCallback, useEffect, useState } from "react";
import type { PatientControl } from "./_data/control-data";

export default function ControlClient() {
  const [controls, setControls] = useState<PatientControl[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await getControls();
    if (result.success) {
      setControls(result.data);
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
          <ControlContent controls={controls} setControls={setControls} loading={loading} error={error} reload={load} />
        </section>
      </main>
    </>
  );
}
