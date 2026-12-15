import { Footer } from "@/components/global/footer";
import { verifySession } from "@/lib/data/auth";

export default async function AuthenticatedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Lapis kedua setelah middleware. Middleware hanya mengecek keberadaan
  // cookie; di sini cookie benar-benar dibaca dan divalidasi.
  await verifySession();

  return (
    <>
      <div className="flex min-h-[calc(100svh-177px)] flex-col">{children}</div>
      <Footer />
    </>
  );
}
