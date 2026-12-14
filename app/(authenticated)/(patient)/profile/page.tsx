"use client";

import { Logo } from "@/components/global/logo";
import ProfileForm from "./_partials/profile-form";

export default function Screening() {
  return (
    <main className="bg-muted/40 px-4 py-8 text-foreground sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <header className="flex items-center gap-3 pb-5 md:pb-7">
          <Logo />
          <div>
            <h1 className="text-lg font-bold leading-tight xl:text-xl">
              Ben-SIP PKM Benjeng
            </h1>
            <p className="text-sm text-neutral-500 xl:text-base">
              Benjeng Sehat, Informatif, Produktif
            </p>
          </div>
        </header>

        <ProfileForm initial={null}/>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          Pastikan data identitas yang Anda masukkan sudah benar. Data ini akan
          digunakan untuk membantu personalisasi pemantauan kesehatan Anda.
        </p>
      </div>
    </main>
  );
}
