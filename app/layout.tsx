import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ben-SIP - UPT Puskesmas Benjeng",
  description: "Sistem Pemantauan Mandiri Diabetes Melitus & Hipertensi",
  icons: { icon: "/Lambang_Kabupaten_Gresik.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={cn("font-sans", montserrat.variable)}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
