import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import HomeSectionActivities from "./home-section-activities";
import HomeSectionMitosFakta from "./home-section-mitosfakta";
import { ArrowRight, ChartLine, Lock, Pill, Stethoscope } from "lucide-react";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";

export default function HomePage({
  controls,
  canViewControl,
  canViewMedicine,
}: {
  controls: PatientControl[];
  canViewControl: boolean;
  canViewMedicine: boolean;
}) {
  return (
    <>
      <main className="flex-1">

        <section aria-labelledby="health-activities" className="mx-auto w-full relative px-8 lg:px-0">
          <Image
            height={686}
            width={2049}
            src="/header-banner-full.webp"
            alt="Banner Photo"
            className="absolute z-0 top-0 right-0 h-full w-auto min-w-1/2 object-cover"
            />
          <div className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-r from-primary from-50% to-primary/50 lg:to-transparent to-75%"></div>
          <div className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-t from-primary to-transparent to-50%"></div>
          <div className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-br from-black to-black/50 opacity-30"></div>
          <header className="relative z-20 mx-auto w-full max-w-260 pt-19.5">
            <h1 id="health-activities" className="text-primary-foreground text-3xl font-semibold leading-snug">Halo, Andi Wijaya!</h1>
            <p className="text-neutral-50">Status Kesehatan Anda:</p>
            <p className="text-neutral-50">Risiko diabetes rendah dan hipertensi 1%</p>
          </header>
          <section className="relative z-20 mx-auto w-full max-w-260 pt-13 pb-8">
            <p className="text-neutral-50">Pantau kondisi kesehatan Anda dan tetap jaga kesehatan hari ini.</p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-3">
              <div className="bg-white flex flex-col gap-3 px-4 py-3 rounded-lg">
                <ChartLine className="text-primary" size={28} />
                <div>
                  <h2 className="text-xl font-semibold text-neutral-800">Pantau Angkaku</h2>
                  <p className="text-sm font-light text-neutral-500">Catat dan pantau hasil pemeriksaan kesehatan Anda.</p>
                </div>
                <Link href="/screening/angkaku" className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-primary p-0 h-fit! w-fit!")}>Cek Selengkapnya <ArrowRight aria-hidden="true" /></Link>
              </div>
              <div className="bg-white flex flex-col gap-3 px-4 py-3 rounded-lg">
                <Pill className="text-primary" size={28} />
                <div>
                  <h2 className="text-xl font-semibold text-neutral-800">Obatku</h2>
                  <p className="text-sm font-light text-neutral-500">Lihat informasi obat dan pantau konsumsi obat harian Anda.</p>
                </div>
                <Link href="/screening/angkaku" className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-primary p-0 h-fit! w-fit!")}>Cek Selengkapnya <ArrowRight aria-hidden="true" /></Link>
              </div>
              <div className="bg-white flex flex-col gap-3 px-4 py-3 rounded-lg">
                <Stethoscope className="text-primary" size={28} />
                <div>
                  <h2 className="text-xl font-semibold text-neutral-800">Kontrolku</h2>
                  <p className="text-sm font-light text-neutral-500">Lihat jadwal dan riwayat pemeriksaan kesehatan Anda.</p>
                </div>
                <Link href="/screening/angkaku" className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-neutral-400 p-0 h-fit! w-fit!")}>Fitur Terkunci <Lock aria-hidden="true" /></Link>
              </div>
            </div>
          </section>
        </section>

        {
          (canViewControl || canViewMedicine) && (
            <HomeSectionActivities
              controls={controls}
              canViewControl={canViewControl}
              canViewMedicine={canViewMedicine}
            />
          )
        }

        <HomeSectionMitosFakta />
      </main>
    </>
  );
}
