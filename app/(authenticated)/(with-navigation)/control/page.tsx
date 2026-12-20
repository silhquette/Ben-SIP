import { requireCompletedScreening } from "@/lib/auth/patient-screening";
import { authedFetch } from "@/lib/data/auth";
import type { PatientControl } from "./_data/control-data";
import ControlPage from "./_partials/control-page";

export default async function Page() {
  await requireCompletedScreening();

  const initialData = await authedFetch<PatientControl[]>(
    "/api/v1/patient-control",
  );

  return <ControlPage data={initialData} />;
}
