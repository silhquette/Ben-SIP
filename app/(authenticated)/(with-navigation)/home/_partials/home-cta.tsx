"use client";

import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "motion/react";
import { revealContainer, revealItem, viewportOnce } from "./home-motion";

export default function HomeCTA() {
  return (
    <section aria-labelledby="home-cta-title" className="mx-auto w-full relative mt-12 px-8 lg:px-0">
      <Image
        height={686}
        width={2049}
        src="/footer-banner-zoom.webp"
        alt=""
        className="absolute z-0 top-0 right-0 h-full w-auto min-w-1/2 object-cover"
      />
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-r from-white from-50% to-white/50 lg:to-transparent to-75%"></div>
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-r from-primary/10 from-50% to-white/50 lg:to-transparent to-75%"></div>
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-t from-white to-transparent to-50%"></div>
      <div aria-hidden="true" className="absolute z-0 top-0 left-0 bottom-0 right-0 bg-linear-to-t from-primary/10 to-transparent to-50%"></div>
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-20 mx-auto w-full max-w-261 py-15"
      >
        <motion.div variants={revealItem} className="max-w-xl">
          <h2 id="home-cta-title" className="font-semibold text-3xl">Punya Pertanyaan Seputar Diabetes Melitus atau Hipertensi?</h2>
          <p className="font-normal mt-1">Temukan jawaban seputar diabetes melitus, hipertensi, pemeriksaan kesehatan, dan pola hidup sehat.</p>
        </motion.div>
        <motion.div variants={revealItem} className="mt-8">
          <Link
            href="https://wa.me/628xxxxxxxxxx"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-primary text-primary hover:text-primary hover:bg-primary/10 bg-transparent"
            )}
          >
            Hubungi Kami
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
