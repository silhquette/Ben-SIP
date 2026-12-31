"use client";

import { ArrowRight, ChartLine, Lock, Pill, Stethoscope } from "lucide-react";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "motion/react";
import { revealContainer, revealItem } from "./home-motion";

export default function HomeBanner({
  mode = "authenticated",
  userName,
  riskSummary,
  canViewControl = false,
  canViewMedicine = false,
}: {
  mode?: "authenticated" | "public";
  userName?: string;
  riskSummary?: string;
  canViewControl?: boolean;
  canViewMedicine?: boolean;
}) {
  const isPublic = mode === "public";
  const ctaLabel = isPublic ? "Masuk untuk Mengakses" : "Cek Selengkapnya";

  return (
    <section aria-labelledby="home-banner-title" className="mx-auto w-full relative px-8 lg:px-0">
      <Image
        height={686}
        width={2049}
        src="/header-banner-full.webp"
        alt=""
        className="absolute z-0 top-0 right-0 h-full w-auto min-w-1/2 object-cover"
      />
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-r from-primary from-50% to-primary/50 lg:to-transparent to-75%"></div>
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-t from-primary to-transparent to-50%"></div>
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-br from-black to-black/50 opacity-30"></div>
      <motion.header
        variants={revealContainer}
        initial="hidden"
        animate="visible"
        className="relative z-20 mx-auto w-full max-w-260 pt-19.5"
      >
        <motion.h1 variants={revealItem} id="home-banner-title" className="text-primary-foreground text-3xl font-semibold leading-snug">
          {isPublic ? "Selamat Datang di Ben-SIP" : `Halo, ${userName || "Pengguna"}!`}
        </motion.h1>
        <motion.p variants={revealItem} className="text-neutral-50">
          {isPublic ? "Pantau risiko diabetes melitus dan hipertensi Anda secara mandiri." : "Status Kesehatan Anda:"}
        </motion.p>
        <motion.p variants={revealItem} className="text-neutral-50">
          {isPublic ? "Mulai langkah sehat Anda dengan screening dan pemantauan rutin." : riskSummary || "Lengkapi data screening untuk melihat status risiko Anda."}
        </motion.p>
      </motion.header>
      <div className="relative z-20 mx-auto w-full max-w-260 pt-13 pb-8">
        <motion.p
          variants={revealItem}
          initial="hidden"
          animate="visible"
          className="text-neutral-50"
        >
          Pantau kondisi kesehatan Anda dan tetap jaga kesehatan hari ini.
        </motion.p>
        <motion.ul
          role="list"
          variants={revealContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-3"
        >
          <motion.li variants={revealItem} className="bg-white flex flex-col gap-3 px-4 py-3 rounded-lg">
            <ChartLine className="text-primary" size={28} aria-hidden="true" />
            <div>
              <h2 className="text-xl font-semibold text-neutral-800">Pantau Angkaku</h2>
              <p className="text-sm font-light text-neutral-500">Catat dan pantau hasil pemeriksaan kesehatan Anda.</p>
            </div>
            <Link
              href={isPublic ? "/login" : "/screening/angkaku"}
              aria-label={isPublic ? "Masuk untuk mengakses Pantau Angkaku" : "Cek Selengkapnya Pantau Angkaku"}
              className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-primary p-0 h-fit! w-fit!")}
            >
              {ctaLabel} <ArrowRight aria-hidden="true" />
            </Link>
          </motion.li>
          <motion.li variants={revealItem} className="bg-white flex flex-col gap-3 px-4 py-3 rounded-lg">
            <Pill className="text-primary" size={28} aria-hidden="true" />
            <div>
              <h2 className="text-xl font-semibold text-neutral-800">Obatku</h2>
              <p className="text-sm font-light text-neutral-500">Lihat informasi obat dan pantau konsumsi obat harian Anda.</p>
            </div>
            {isPublic || canViewMedicine ? (
              <Link
                href={isPublic ? "/login" : "/medicine"}
                aria-label={isPublic ? "Masuk untuk mengakses Obatku" : "Cek Selengkapnya Obatku"}
                className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-primary p-0 h-fit! w-fit!")}
              >
                {ctaLabel} <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <span className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-neutral-500 p-0 h-fit! w-fit!")}>Fitur Terkunci <Lock aria-hidden="true" /></span>
            )}
          </motion.li>
          <motion.li variants={revealItem} className="bg-white flex flex-col gap-3 px-4 py-3 rounded-lg">
            <Stethoscope className="text-primary" size={28} aria-hidden="true" />
            <div>
              <h2 className="text-xl font-semibold text-neutral-800">Kontrolku</h2>
              <p className="text-sm font-light text-neutral-500">Lihat jadwal dan riwayat pemeriksaan kesehatan Anda.</p>
            </div>
            {isPublic || canViewControl ? (
              <Link
                href={isPublic ? "/login" : "/control"}
                aria-label={isPublic ? "Masuk untuk mengakses Kontrolku" : "Cek Selengkapnya Kontrolku"}
                className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-primary p-0 h-fit! w-fit!")}
              >
                {ctaLabel} <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <span className={cn(buttonVariants({ size: "lg", variant: "link" }), "text-neutral-500 p-0 h-fit! w-fit!")}>Fitur Terkunci <Lock aria-hidden="true" /></span>
            )}
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
