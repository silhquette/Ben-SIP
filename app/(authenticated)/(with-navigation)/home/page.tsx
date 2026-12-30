import HomePage from "./_partials/home-page";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";
import { authedFetch } from "@/lib/data/auth";
import { getProfile } from "@/lib/repository/profile";
import { PERMISSIONS } from "@/lib/constants";
import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";

export default async function Page() {
  await requireCompletedScreening();

  const profile = await getProfile();
  const canViewControl = profile.permissions.includes(PERMISSIONS.PATIENT_CONTROL_ACCESS);
  const canViewMedicine = profile.permissions.includes(PERMISSIONS.PATIENT_MEDICINE_ACCESS);

  const controls = canViewControl
    ? await authedFetch<PatientControl[]>("/api/v1/patient-control")
    : [];

  return (
    <HomePage
      controls={controls}
      canViewControl={canViewControl}
      canViewMedicine={canViewMedicine}
    />
  );
}
