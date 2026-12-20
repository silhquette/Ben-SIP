import { redirect } from "next/navigation";
import { hasCompletedScreening } from "@/lib/repository/screening";

export async function requireCompletedScreening() {
  if (!(await hasCompletedScreening())) redirect("/screening");
}
