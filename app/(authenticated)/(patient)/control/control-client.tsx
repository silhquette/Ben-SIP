"use client";

import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import ControlContent from "./_partials/control-content";
import { useControls } from "./_data/control-data";

export default function ControlClient() {
  const [controls, setControls] = useControls();

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <ControlContent controls={controls} onSave={setControls} />
        </section>
      </main>
    </>
  );
}
