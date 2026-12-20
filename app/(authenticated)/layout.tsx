import { verifySession } from "@/lib/data/auth";
import { Footer } from "@/components/global/footer";

export default async function AuthenticatedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await verifySession();

  return (
    <>
      <div className="flex min-h-[calc(100svh-177px)] flex-col">
        {children}
      </div>
      <Footer />
    </>
  );
}
