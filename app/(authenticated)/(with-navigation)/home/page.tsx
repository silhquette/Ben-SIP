import HomeClient from "./home-client";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";

export default async function HomePage() {
  await requireCompletedScreening();
  return <HomeClient />;
}
