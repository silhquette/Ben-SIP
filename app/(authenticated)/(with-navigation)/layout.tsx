import Header from "@/components/global/header";
import { getProfile } from "@/lib/repository/profile";

export default async function NavigationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await getProfile();

  return (
    <>
      <Header profile={profile} permissions={profile.permissions} />
      {children}
    </>
  );
}
