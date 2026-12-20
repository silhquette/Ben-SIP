"use client";

import { useState } from "react";
import Angkaku from "./_partials/screening-angkaku";
import SimpleScreening from "./_partials/screening-simple";
import { HospitalLogo, RegencyLogo } from "@/components/global/logo";

export default function Screening() {
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 text-foreground sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <header className="flex items-center gap-3 pb-5 md:pb-7">
          <div className="flex">
            <RegencyLogo />
            <HospitalLogo />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight xl:text-xl">
              Ben-SIP
            </h1>
            <p className="text-sm text-neutral-500 xl:text-base">
              Benjeng Sehat, Informatif, Produktif
            </p>
          </div>
        </header>

        {step === 1 ? (
          <SimpleScreening onContinue={() => setStep(2)} />
        ) : (
          <Angkaku onBack={() => setStep(1)} />
        )}

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          Hasil screening bukan diagnosis medis. Konsultasikan hasilnya dengan
          tenaga kesehatan di UPT Puskesmas Benjeng.
        </p>
      </div>
    </main>
  );
}
