import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import { RiskEvaluationCard } from "@/components/global/lifestyle-cards";
import { MonitoringHistoryCard } from "./_partials/lifestyle-monitoring-history";
import { authedFetch } from "@/lib/data/auth";
import { getMyScreenings } from "@/lib/data/screening";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";

type ProfileResponse = {
  szName: string;
  szPhone: string;
  patientProfile: {
    iAge: number;
    szSex: string;
  } | null;
};

export default async function LifestylePage() {
  await requireCompletedScreening();
  const [screenings, profile] = await Promise.all([
    getMyScreenings(),
    authedFetch<ProfileResponse>("/api/v1/profile"),
  ]);

  return (
    <>
      <Header />
      <Navbar />
      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto flex w-full max-w-260 flex-col gap-6">
          <div className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold text-primary">
              Gaya hidup sehat
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-3xl">
              Kenali risiko dan pantau kesehatanmu
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Gunakan informasi berikut sebagai panduan untuk menjaga pola hidup
              sehat dan memantau kondisi tubuh secara berkala.
            </p>
          </div>

          <RiskEvaluationCard
            screenings={screenings}
            profile={profile.patientProfile}
          />
          <MonitoringHistoryCard screenings={screenings} />
        </section>
      </main>
    </>
  );
}
