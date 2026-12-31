"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Calendar, CalendarClock, Clock } from "lucide-react";
import { cn } from "cn";
import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import { formatControlDate } from "@/lib/utils";
import Image from "next/image";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { motion } from "motion/react";
import { revealContainer, revealItem, viewportOnce } from "@/components/home/home-motion";

export default function HomeSectionActivities({
  controls,
  canViewControl,
  canViewMedicine,
}: {
  controls: PatientControl[];
  canViewControl: boolean;
  canViewMedicine: boolean;
}) {
  // TODO: ambil "hari ini" dari server (props) saat integrasi; untuk sementara di-hardcode
  // agar nilai render server dan client identik (mencegah hydration mismatch).
  const today = "2027-01-01";
  const currentMonth = today.slice(0, 7);

  const upcomingControls = controls
    .filter((control) => !control.bFinished && control.dtmControl.startsWith(currentMonth) && control.dtmControl >= today)
    .sort((a, b) => a.dtmControl.localeCompare(b.dtmControl) || a.dtmControlTime.localeCompare(b.dtmControlTime));

  return (
    <section aria-labelledby="health-activities" className="mx-auto w-full max-w-260 py-14 px-8 lg:px-0">
      <motion.header
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.h2 variants={revealItem} id="health-activities" className="text-2xl lg:text-3xl font-semibold leading-snug">Aktivitas Kesehatan Anda</motion.h2>
        <motion.p variants={revealItem} className="text-neutral-500">Pantau jadwal kontrol dan konsumsi obat agar kesehatan Anda tetap terjaga.</motion.p>
      </motion.header>
      {canViewControl && (
        <section aria-labelledby="control-schedule-title" className="flex flex-col gap-3 mt-12">
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col lg:flex-row justify-between"
          >
            <h3 id="control-schedule-title" className="text-lg lg:text-xl font-semibold">Jadwal Kontrol Bulan Ini</h3>
            <Link className="flex items-center gap-2 text-primary" href="/control">Lihat Jadwal Lainnya <ArrowRight size={16} aria-hidden="true" /></Link>
          </motion.div>
          {upcomingControls.length > 0 ? (
            <motion.ul
              role="list"
              variants={revealContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-1 lg:grid-cols-2 gap-3"
            >
              {upcomingControls.slice(0,2).map((control) => {
                const { dayName, fullDate } = formatControlDate(control.dtmControl);

                return (
                  <motion.li variants={revealItem} key={control.szControlId} className="flex items-center gap-3 border border-neutral-200 rounded-lg p-3">
                    <Image
                      height={612}
                      width={612}
                      src="/placeholder.webp"
                      alt=""
                      className="hidden lg:block aspect-square h-33.5 w-33.5 rounded-md"
                      />
                    <div className="flex flex-col gap-1">
                      <h4 className="text-lg line-clamp-1 leading-tight">{control.szLocation}</h4>
                      <p className="line-clamp-2 font-light leading-snug">Jl. Raya Nyanyat No. 34, Benjeng, Desa Bulurejo, Kec. Benjeng, Kabupaten Gresik.</p>
                      <p className="flex gap-2 mt-1"><Calendar className="text-primary" aria-hidden="true" /> {dayName}, <time dateTime={control.dtmControl}>{fullDate}</time></p>
                      <p className="flex gap-2 mt-1"><Clock className="text-primary" aria-hidden="true" /> <time dateTime={control.dtmControlTime}>{control.dtmControlTime} WIB</time></p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          ) : (
            <motion.div
              variants={revealItem}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <Empty className="pb-0 px-0">
                <EmptyHeader className="max-w-md">
                  <EmptyMedia variant="icon">
                    <CalendarClock aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle>Belum ada jadwal kontrol bulan ini.</EmptyTitle>
                  <EmptyDescription>
                    Silakan buat jadwal kontrol baru atau minta jadwal dari nakes.
                  </EmptyDescription>
                </EmptyHeader>
                <Button variant="link" className="text-muted-foreground" size="sm" nativeButton={false} render={<Link href="/control">Menu Kontrolku <ArrowRight aria-hidden="true" /></Link>} />
              </Empty>
            </motion.div>
          )}
        </section>
      )}
      {canViewMedicine && (
        <motion.section
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          aria-labelledby="medicine-cta-title"
          className="px-6 py-4 flex flex-col lg:flex-row justify-between lg:items-center gap-4 lg:gap-0 rounded-xl bg-linear-to-r from-primary/15 to-75% to-primary/5 mt-12"
        >
          <h3 id="medicine-cta-title" className="lg:font-semibold lg:text-xl">Cek daftar dan jadwal obat yang perlu Anda konsumsi hari ini</h3>
          <Link href="/medicine" className={cn(buttonVariants({ size: "lg" }), "text-neutral-100")}>Lihat Obatku <ArrowRight aria-hidden="true" /></Link>
        </motion.section>
      )}
    </section>
  );
}
