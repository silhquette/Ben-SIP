import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import type { HeaderProfile } from "@/app/actions/header";
import { authedFetch } from "@/lib/data/auth";

export default async function NavigationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await authedFetch<HeaderProfile>("/api/v1/profile");

  return (
    <>
      <Header profile={profile} />
      <Navbar />
      {children}
    </>
  );
}
