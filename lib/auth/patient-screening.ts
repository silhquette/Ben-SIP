import { redirect } from "next/navigation";
import { hasCompletedScreening } from "@/lib/data/screening";

export async function requireCompletedScreening() {
  if (!(await hasCompletedScreening())) redirect("/screening");
}
