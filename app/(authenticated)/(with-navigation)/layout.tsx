import Header from "@/components/global/header";
import Navbar from "@/components/global/navbar";
import type { ProfileResponse } from "@/lib/data/profile-types";
import { authedFetch } from "@/lib/data/auth";

export default async function NavigationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await authedFetch<ProfileResponse>("/api/v1/profile");

  return (
    <>
      <Header profile={profile} permissions={profile.permissions} />
      <Navbar permissions={profile.permissions} />
      {children}
    </>
  );
}
