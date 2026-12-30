"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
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
        <section aria-labelledby="health-activities" className="mx-auto w-full max-w-260 py-14">
          <header>
            <h1 id="health-activities" className="text-3xl font-semibold leading-snug">Aktivitas Kesehatan Anda</h1>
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

        <section aria-labelledby="disease-education" className="mx-auto w-full max-w-260 py-14">
          <header>
            <h2 id="disease-education" className="text-3xl font-semibold leading-snug">Kenali Mitos, Temukan Faktanya!</h2>
            <p className="text-neutral-500">Jangan mudah percaya informasi kesehatan. Kenali fakta medis seputar diabetes melitus dan hipertensi.</p>
          </header>
          <div className="flex flex-col gap-3 mt-6">
            <div role="search" className="flex justify-between items-center gap-28">
              <div role="group" aria-label="Filter kategori" className="inline-flex p-2 border border-neutral-200 rounded-xl shrink-0">
                <Button type="button" aria-pressed={filter === "ALL"} onClick={() => setFilter("ALL")} className="cursor-pointer bg-primary/10 hover:bg-primary/10 text-base text-primary h-10 w-40">Semua</Button>
                <Button type="button" aria-pressed={filter === "DM"} onClick={() => setFilter("DM")} className="cursor-pointer bg-transparent hover:bg-primary/10 text-base text-black h-10 w-40">Diabetes Melitus</Button>
                <Button type="button" aria-pressed={filter === "HT"} onClick={() => setFilter("HT")} className="cursor-pointer bg-transparent hover:bg-primary/10 text-base text-black h-10 w-40">Hipertensi</Button>
              </div>
              <label htmlFor="mitos-fakta-keyword" className="sr-only">Cari mitos atau fakta kesehatan</label>
              <input type="text" id="mitos-fakta-keyword" name="mitos-fakta-keyword" className="px-10 h-14 grow border border-neutral-200 rounded-xl" placeholder="Cari mitos atau fakta yang Anda ketahui" />
            </div>
            <table>
              <caption className="sr-only">Daftar mitos dan fakta seputar diabetes melitus dan hipertensi</caption>
              <thead className="font-semibold text-xl text-left">
                <tr>
                  <th scope="col" className="py-3 px-8">No</th>
                  <th scope="col" className="py-3 px-8">Mitos</th>
                  <th scope="col" className="py-3 px-8">Fakta Medis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-3 px-8">1</td>
                  <td className="py-3 px-8">Gula merah, gula batu, atau madu boleh dikonsumsi bebas oleh penderita diabetes karena alami.</td>
                  <td className="py-3 px-8">Salah. Gula merah, gula aren, gula batu, dan madu tetap mengandung karbohidrat sederhana yang dapat menaikkan kadar gula darah jika dikonsumsi berlebihan.</td>
                </tr>
                <tr>
                  <td className="py-3 px-8">1</td>
                  <td className="py-3 px-8">Gula merah, gula batu, atau madu boleh dikonsumsi bebas oleh penderita diabetes karena alami.</td>
                  <td className="py-3 px-8">Salah. Gula merah, gula aren, gula batu, dan madu tetap mengandung karbohidrat sederhana yang dapat menaikkan kadar gula darah jika dikonsumsi berlebihan.</td>
                </tr>
              </tbody>
            </table>
            <div className="flex justify-end">
              {/* Pagination */}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
