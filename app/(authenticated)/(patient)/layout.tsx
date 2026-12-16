import { redirect } from "next/navigation";
import { hasCompletedScreening } from "@/lib/data/screening";

export default async function PatientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

export async function requireCompletedScreening() {
  if (!(await hasCompletedScreening())) redirect("/screening");
}
