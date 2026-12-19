import Angkaku from "../_partials/screening-angkaku";
import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import { MonitoringHistoryCard } from "../../lifestyle/_partials/lifestyle-monitoring-history";
import { getMyScreenings } from "@/lib/data/screening";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";

export default async function AngkakuPage() {
  await requireCompletedScreening();
  const screenings = await getMyScreenings();

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto flex w-full max-w-260 flex-col gap-6">
          <Angkaku useStepper={false} />
          <MonitoringHistoryCard screenings={screenings} />
          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Hasil screening bukan diagnosis medis. Konsultasikan hasilnya dengan
            tenaga kesehatan di UPT Puskesmas Benjeng.
          </p>
        </section>
      </main>
    </>
  );
}
