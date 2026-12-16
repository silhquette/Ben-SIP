import ControlClient from "./control-client";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";

export default async function ControlPage() {
  await requireCompletedScreening();
  return <ControlClient />;
}
