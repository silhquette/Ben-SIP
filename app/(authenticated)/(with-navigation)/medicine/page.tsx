import MedicinePage from "./_partials/medicine-page";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";
import { authedFetch } from "@/lib/data/auth";
import type { MedicineData } from "./_data/medicine-data";

export default async function Page() {
  await requireCompletedScreening();

  const initialData = await authedFetch<MedicineData[]>("/api/v1/patient-medicine");

  return <MedicinePage data={initialData} />;
}
