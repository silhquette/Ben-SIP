import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRightIcon, Calendar, CalendarClock, Clock } from "lucide-react";
import { cn } from "cn";
import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import { formatControlDate, getTodayInJakarta } from "@/lib/utils";
import Image from "next/image";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function HomeSectionActivities({
  controls,
  canViewControl,
  canViewMedicine,
}: {
  controls: PatientControl[];
  canViewControl: boolean;
  canViewMedicine: boolean;
}) {
  const today = getTodayInJakarta();
  const currentMonth = today.slice(0, 7);

  const upcomingControls = controls
    .filter((control) => !control.bFinished && control.dtmControl.startsWith(currentMonth) && control.dtmControl >= today)
    .sort((a, b) => a.dtmControl.localeCompare(b.dtmControl) || a.dtmControlTime.localeCompare(b.dtmControlTime));

  return (
    <section aria-labelledby="health-activities" className="mx-auto w-full max-w-260 py-14 px-8 lg:px-0">
      <header>
        <h2 id="health-activities" className="text-2xl lg:text-3xl font-semibold leading-snug">Aktivitas Kesehatan Anda</h2>
        <p className="text-neutral-500">Pantau jadwal kontrol dan konsumsi obat agar kesehatan Anda tetap terjaga.</p>
      </header>
      {canViewControl && (
        <section aria-labelledby="control-schedule-title" className="flex flex-col gap-3 mt-12">
          <div className="flex flex-col lg:flex-row justify-between">
            <h3 id="control-schedule-title" className="text-lg lg:text-xl font-semibold">Jadwal Kontrol Bulan Ini</h3>
            <Link className="flex items-center gap-2 text-primary" href="/control">Lihat Jadwal Lainnya <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          {upcomingControls.length > 0 ? (
            <ul role="list" className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {upcomingControls.slice(0,2).map((control) => {
                const { dayName, fullDate } = formatControlDate(control.dtmControl);

                return (
                  <li key={control.szControlId} className="flex items-center gap-3 border border-neutral-200 rounded-lg p-3">
                    <Image
                      height={612}
                      width={612}
                      src="/placeholder.webp"
                      alt="Hospital Photo"
                      className="hidden lg:block aspect-square h-33.5 w-33.5 rounded-md"
                      />
                    <div className="flex flex-col gap-1">
                      <h4 className="text-lg line-clamp-1 leading-tight">{control.szLocation}</h4>
                      <p className="line-clamp-2 font-light leading-snug">Jl. Raya Nyanyat No. 34, Benjeng, Desa Bulurejo, Kec. Benjeng, Kabupaten Gresik.</p>
                      <p className="flex gap-2 mt-1"><Calendar className="text-primary" aria-hidden="true" /> {dayName}, <time dateTime={control.dtmControl}>{fullDate}</time></p>
                      <p className="flex gap-2 mt-1"><Clock className="text-primary" aria-hidden="true" /> <time dateTime={control.dtmControlTime}>{control.dtmControlTime} WIB</time></p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <Empty className="pb-0 px-0">
              <EmptyHeader className="max-w-md">
                <EmptyMedia variant="icon">
                  <CalendarClock />
                </EmptyMedia>
                <EmptyTitle>Belum ada jadwal kontrol bulan ini.</EmptyTitle>
                <EmptyDescription>
                  Silakan buat jadwal kontrol baru atau minta jadwal dari nakes.
                </EmptyDescription>
              </EmptyHeader>
              <Button variant="link" className="text-muted-foreground" size="sm" nativeButton={false} render={<a href="/control">Menu Kontrolku <ArrowUpRightIcon /></a>} />
            </Empty>
          )}
        </section>
      )}
      {canViewMedicine && (
        <section aria-labelledby="medicine-cta-title" className="px-6 py-4 flex flex-col lg:flex-row justify-between lg:items-center gap-4 lg:gap-0 rounded-xl bg-linear-to-r from-primary/15 to-75% to-primary/5 mt-12">
          <h3 id="medicine-cta-title" className="lg:font-semibold lg:text-xl">Cek daftar dan jadwal obat yang perlu Anda konsumsi hari ini</h3>
          <Link href="/medicine" className={cn(buttonVariants({ size: "lg" }), "text-neutral-100")}>Lihat Obatku <ArrowRight aria-hidden="true" /></Link>
        </section>
      )}
    </section>
  );
}
