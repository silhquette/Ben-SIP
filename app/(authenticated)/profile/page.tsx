import { RegencyLogo, HospitalLogo } from "@/components/global/logo";
import { authedFetch } from "@/lib/data/auth";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";
import ProfileForm from "./_partials/profile-form";
import ProfileBackButton from "./_components/profile-back-button";

type ProfileResponse = {
  szName: string;
  szPhone: string;
  patientProfile: {
    iAge: number;
    szSex: string;
    szJob: string;
    szAddress1: string;
    szAddress2: string;
    szAddress3: string;
    updated_at: string;
  } | null;
};

export default async function ProfilePage() {
  await requireCompletedScreening();
  const profile = await authedFetch<ProfileResponse>("/api/v1/profile");
  const patient = profile.patientProfile;

  return (
    <main className="bg-muted/40 px-4 py-8 text-foreground sm:py-12">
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

        <ProfileBackButton />

        <ProfileForm
          initial={
            patient
              ? {
                  szName: profile.szName,
                  iAge: String(patient.iAge),
                  szSex: patient.szSex,
                  szJob: patient.szJob,
                  szAddress1: patient.szAddress1,
                  szAddress2: patient.szAddress2,
                  szAddress3: patient.szAddress3,
                  phone: profile.szPhone,
                  updatedAt: patient.updated_at,
                }
              : {
                  szName: profile.szName,
                  iAge: "",
                  szSex: "",
                  szJob: "",
                  szAddress1: "",
                  szAddress2: "",
                  szAddress3: "",
                  phone: profile.szPhone,
                }
          }
        />

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          Pastikan data identitas yang Anda masukkan sudah benar. Data ini akan
          digunakan untuk membantu personalisasi pemantauan kesehatan Anda.
        </p>
      </div>
    </main>
  );
}
