import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "DEV - Ben-SIP - UPT Puskesmas Benjeng",
  description: "Sistem Pemantauan Mandiri Diabetes Melitus & Hipertensi",
  icons: { icon: "/Lambang_Kabupaten_Gresik.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={cn("font-sans", geist.variable)}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
