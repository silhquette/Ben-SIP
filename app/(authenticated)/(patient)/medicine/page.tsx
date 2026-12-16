import MedicineClient from "./medicine-client";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";

export default async function MedicinePage() {
  await requireCompletedScreening();
  return <MedicineClient />;
}
