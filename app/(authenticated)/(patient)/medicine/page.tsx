import MedicineClient from "./medicine-client";
import { requireCompletedScreening } from "../layout";

export default async function MedicinePage() {
  await requireCompletedScreening();
  return <MedicineClient />;
}
