import { Footer } from "@/components/global/footer";
import { getProfile } from "@/lib/repository/profile";

export default async function AuthenticatedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await getProfile();

  return (
    <>
      <div className="flex min-h-[calc(100svh-177px)] flex-col">
        {children}
      </div>
      <Footer permissions={profile.permissions} />
    </>
  );
}
