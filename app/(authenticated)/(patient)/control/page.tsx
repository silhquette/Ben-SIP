"use client";

import { useEffect, useState } from "react";
import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import ControlContent from "./_partials/control-content";
import { CONTROL_STORAGE_KEY, ControlSchedule } from "./_constants/control";

export default function ControlPage() {
  const [controls, setControls] = useState<ControlSchedule[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONTROL_STORAGE_KEY);
      if (stored) setControls(JSON.parse(stored) as ControlSchedule[]);
    } catch {
      setControls([]);
    }
  }, []);

  const updateControls = (value: ControlSchedule[]) => {
    setControls(value);
    localStorage.setItem(CONTROL_STORAGE_KEY, JSON.stringify(value));
  };

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <ControlContent controls={controls} onSave={updateControls} />
        </section>
      </main>
    </>
  );
}
