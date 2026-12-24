import Angkaku from "../../../screening/_partials/screening-angkaku";
import { MonitoringHistoryCard } from "../../lifestyle/_partials/lifestyle-monitoring-history";
import { getMyScreenings } from "@/lib/repository/screening";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";
import { getLatestScreening, isAngkakuScreening } from "@/lib/domain/screening";
import { SCREENING_TYPES } from "@/lib/data/screening-types";

export default async function AngkakuPage() {
  await requireCompletedScreening();
  const screenings = await getMyScreenings();
  const latestAngkaku = getLatestScreening(screenings, SCREENING_TYPES.ANGKAKU);
  const initialData = isAngkakuScreening(latestAngkaku)
    ? latestAngkaku.jsAnswer
    : undefined;

  return (
    <>
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto flex w-full max-w-260 flex-col gap-6">
          <Angkaku useStepper={false} initialData={initialData} />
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
