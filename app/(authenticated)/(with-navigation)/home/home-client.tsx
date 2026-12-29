"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LifestyleGuideCard } from "@/components/global/lifestyle-cards";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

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
        <section className="mx-auto w-full max-w-260">
          <header>
            <h1 className="text-3xl font-semibold leading-snug">Aktivitas Kesehatan Anda</h1>
            <span className="text-neutral-500">Pantau jadwal kontrol dan konsumsi obat agar kesehatan Anda tetap terjaga.</span>
          </header>
          <div className="flex flex-col gap-3 mt-12">
            <div className="flex justify-between">
              <h2 className="text-xl font-semibold">Jadwal Kontrol Bulan Ini</h2>
              <Link className="flex items-center gap-2 text-primary" href="/control">Lihat Jadwal Lainnya <ArrowRight size={16} /></Link>
            </div>
            <div className="grid grid-cols-3">
              <div className="flex flex-col gap-1 border border-neutral-200 rounded-lg p-3">
                <h3 className="text-lg line-clamp-1 leading-tight">UPT PKM Benjeng - Poli PTM / Prolanis</h3>
                <p className="line-clamp-2 font-light leading-snug">Jl. Raya Nyanyat No. 34, Benjeng, Desa Bulurejo, Kec. Benjeng, Kabupaten Gresik.</p>
                <div className="flex gap-2 mt-1"><Calendar/> Sabtu, 12 Desember 2026</div>
                <div className="flex gap-2 mt-1"><Clock/> 08:00 WIB</div>
              </div>
            </div>
          </div>
          <div aria-description="Action Banner" className="px-6 py-4 flex justify-between items-center rounded-xl bg-primary/10 mt-12">
            <h2 className="font-semibold text-xl">Cek daftar dan jadwal obat yang perlu Anda konsumsi hari ini</h2>
            <Button size="lg" className="text-neutral-100">Lihat Obatku <ArrowRight /></Button>
          </div>
        </section>
      </main>
    </>
  );
}
