"use client";

import { ArrowRight, Dot, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LOCALE, TIME_ZONE } from "@/lib/constants";
import { motion } from "motion/react";
import { revealContainer, revealItem, viewportOnce } from "./home-motion";

const VIDEOS = [
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szUrl: "https://youtu.be/Kd6HToSgk80?si=fgDlFeZ1C7vmdZjN",
    szTitle: "EDUKASI DIABETES MELITUS",
    szDesc: "Edukasi Diabetes Melitus kolaboratif yang disampaikan oleh Dokter Spesialis Penyakit Dalam, Perawat Luka, Nutrisionis dan Apoteker.",
    iDurationSec: 1422,
    dtmUpload: new Date("2026-11-18"),
    szCategory: "Diabetes Melitus",
  },
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szUrl: "https://youtu.be/Kd6HToSgk80?si=fgDlFeZ1C7vmdZjN",
    szTitle: "EDUKASI DIABETES MELITUS",
    szDesc: "Edukasi Diabetes Melitus kolaboratif yang disampaikan oleh Dokter Spesialis Penyakit Dalam, Perawat Luka, Nutrisionis dan Apoteker.",
    iDurationSec: 1422,
    dtmUpload: new Date("2026-11-18"),
    szCategory: "Diabetes Melitus",
  },
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szUrl: "https://youtu.be/Kd6HToSgk80?si=fgDlFeZ1C7vmdZjN",
    szTitle: "EDUKASI DIABETES MELITUS",
    szDesc: "Edukasi Diabetes Melitus kolaboratif yang disampaikan oleh Dokter Spesialis Penyakit Dalam, Perawat Luka, Nutrisionis dan Apoteker.",
    iDurationSec: 1422,
    dtmUpload: new Date("2026-11-18"),
    szCategory: "Diabetes Melitus",
  },
];

const uploadDateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TIME_ZONE,
});

/**
 * Convert seconds to duration format (MM:SS atau H:MM:SS)
 */
function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export default function HomeSectionVideos() {
  return (
    <section aria-labelledby="home-videos-title" className="mx-auto w-full max-w-260 py-14 px-8 lg:px-0">
      <motion.header
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-2"
      >
        <motion.h2 variants={revealItem} id="home-videos-title" className="text-2xl lg:text-3xl font-semibold leading-snug">Belajar Sehat Jadi Lebih Mudah</motion.h2>
        <motion.span variants={revealItem} className="flex items-center gap-2 text-neutral-500">
          Lihat Video Lainnya <ArrowRight size={16} aria-hidden="true" />
        </motion.span>
      </motion.header>
      <motion.ul
        role="list"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-6"
      >
        {VIDEOS.map((video, index) => (
          <motion.li variants={revealItem} key={`${video.szUrl}-${index}`} className="group relative flex flex-col gap-2">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-neutral-100">
              <Image
                src={video.szThumbnail}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-white/60 text-primary/75 group-hover:text-primary motion-safe:transition-transform motion-safe:group-hover:scale-110">
                  <Play size={24} fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-2 right-2 rounded-md bg-black/75 px-1.5 py-0.5 text-xs font-medium text-white">
                <span className="sr-only">Durasi </span>
                {formatDuration(video.iDurationSec)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm text-neutral-500">
              <span>{video.szCategory}</span>
              <Dot size={16} aria-hidden="true" />
              <time dateTime={video.dtmUpload.toISOString()}>{uploadDateFormatter.format(video.dtmUpload)}</time>
            </div>
            <h3 className="font-semibold leading-snug line-clamp-2">
              <Link
                href={video.szUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:ring-offset-2 group-hover:text-primary"
              >
                {video.szTitle}
                <span className="sr-only"> (membuka di tab baru)</span>
              </Link>
            </h3>
            <p className="text-sm text-neutral-500 line-clamp-2">{video.szDesc}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
