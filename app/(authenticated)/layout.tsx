import { Footer } from "@/components/global/footer";

export default function AuthenticatedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="flex min-h-[calc(100svh-177px)] flex-col">{children}</div>
      <Footer />
    </>
  );
}
