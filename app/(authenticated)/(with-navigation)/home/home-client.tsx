"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { LifestyleGuideCard } from "@/components/global/lifestyle-cards";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { cn } from "cn";

type MythCategory = "DM" | "HT";
type Filter = "ALL" | MythCategory;
type Myth = [category: MythCategory, myth: string, fact: string];

const MYTHS: Myth[] = [
  ["HT", "Minum obat hipertensi terus-menerus akan merusak ginjal.", "Salah. Justru tekanan darah tinggi yang tidak terkontrol secara perlahan dapat merusak pembuluh darah ginjal dan menyebabkan gagal ginjal. Obat hipertensi dari dokter bertujuan melindungi ginjal, jantung, dan otak Anda."],
  ["HT", "Kalau kepala tidak pusing dan tengkuk tidak pegal, berarti tensi normal sehingga tidak perlu minum obat.", "Salah. Hipertensi disebut silent killer karena sering kali tidak menimbulkan gejala meski tekanan darah sangat tinggi. Obat tetap harus diminum rutin sesuai anjuran dokter."],
  ["DM", "Gula merah, gula batu, atau madu boleh dikonsumsi bebas oleh penderita diabetes karena alami.", "Salah. Gula merah, gula aren, gula batu, dan madu tetap mengandung karbohidrat sederhana yang dapat menaikkan kadar gula darah jika dikonsumsi berlebihan."],
  ["DM", "Penderita diabetes sama sekali tidak boleh makan nasi atau buah.", "Salah. Penderita diabetes tetap membutuhkan karbohidrat dan vitamin. Yang terpenting adalah mengatur porsi, jenis, dan jadwal makan."],
  ["DM", "Diabetes hanya bisa terkena pada orang tua atau karena faktor keturunan saja.", "Salah. Pola makan tinggi gula dan lemak, kurang bergerak, serta kelebihan berat badan membuat orang usia muda pun berisiko terkena Diabetes Melitus Tipe 2."],
  ["HT", "Penderita hipertensi cukup menghindari garam meja saja.", "Kurang tepat. Natrium tinggi banyak tersembunyi di makanan kemasan, mi instan, kerupuk, ikan asin, kecap, saus, dan penyedap rasa."],
];

export default function HomeClient() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const myths = filter === "ALL" ? MYTHS : MYTHS.filter(([category]) => category === filter);

  return (
    <>
      <main className="flex-1 px-4 py-8 sm:py-10">
        <section aria-labelledby="home-title" className="mx-auto w-full max-w-260">
          <header>
            <h1 id="home-title" className="text-3xl font-semibold leading-snug">Aktivitas Kesehatan Anda</h1>
            <p className="text-neutral-500">Pantau jadwal kontrol dan konsumsi obat agar kesehatan Anda tetap terjaga.</p>
          </header>
          <section aria-labelledby="control-schedule-title" className="flex flex-col gap-3 mt-12">
            <div className="flex justify-between">
              <h2 id="control-schedule-title" className="text-xl font-semibold">Jadwal Kontrol Bulan Ini</h2>
              <Link className="flex items-center gap-2 text-primary" href="/control">Lihat Jadwal Lainnya <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <ul role="list" className="grid grid-cols-3">
              <li className="flex flex-col gap-1 border border-neutral-200 rounded-lg p-3">
                <h3 className="text-lg line-clamp-1 leading-tight">UPT PKM Benjeng - Poli PTM / Prolanis</h3>
                <p className="line-clamp-2 font-light leading-snug">Jl. Raya Nyanyat No. 34, Benjeng, Desa Bulurejo, Kec. Benjeng, Kabupaten Gresik.</p>
                <p className="flex gap-2 mt-1"><Calendar className="text-primary" aria-hidden="true" /> Sabtu, <time dateTime="2026-12-12">12 Desember 2026</time></p>
                <p className="flex gap-2 mt-1"><Clock className="text-primary" aria-hidden="true" /> <time dateTime="08:00">08:00 WIB</time></p>
              </li>
            </ul>
          </section>
          <section aria-labelledby="medicine-cta-title" className="px-6 py-4 flex justify-between items-center rounded-xl bg-primary/10 mt-12">
            <h2 id="medicine-cta-title" className="font-semibold text-xl">Cek daftar dan jadwal obat yang perlu Anda konsumsi hari ini</h2>
            <Link href="/medicine" className={cn(buttonVariants({ size: "lg" }), "text-neutral-100")}>Lihat Obatku <ArrowRight aria-hidden="true" /></Link>
          </section>
        </section>
      </main>
    </>
  );
}
