"use client";

import { useState } from "react";
import Header from "@/components/global/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/global/navbar";
import { LifestyleGuideCard } from "@/components/global/lifestyle-cards";

type MythCategory = "DM" | "HT";
type Filter = "ALL" | MythCategory;
type Myth = [category: MythCategory, myth: string, fact: string];

const MYTHS: Myth[] = [
  [
    "HT",
    "Minum obat hipertensi terus-menerus akan merusak ginjal.",
    "Salah. Justru tekanan darah tinggi yang tidak terkontrol secara perlahan dapat merusak pembuluh darah ginjal dan menyebabkan gagal ginjal. Obat hipertensi dari dokter bertujuan melindungi ginjal, jantung, dan otak Anda.",
  ],
  [
    "HT",
    "Kalau kepala tidak pusing dan tengkuk tidak pegal, berarti tensi normal sehingga tidak perlu minum obat.",
    "Salah. Hipertensi disebut silent killer karena sering kali tidak menimbulkan gejala meski tekanan darah sangat tinggi. Obat tetap harus diminum rutin sesuai anjuran dokter.",
  ],
  [
    "DM",
    "Gula merah, gula batu, atau madu boleh dikonsumsi bebas oleh penderita diabetes karena alami.",
    "Salah. Gula merah, gula aren, gula batu, dan madu tetap mengandung karbohidrat sederhana yang dapat menaikkan kadar gula darah jika dikonsumsi berlebihan.",
  ],
  [
    "DM",
    "Penderita diabetes sama sekali tidak boleh makan nasi atau buah.",
    "Salah. Penderita diabetes tetap membutuhkan karbohidrat dan vitamin. Yang terpenting adalah mengatur porsi, jenis, dan jadwal makan.",
  ],
  [
    "DM",
    "Diabetes hanya bisa terkena pada orang tua atau karena faktor keturunan saja.",
    "Salah. Pola makan tinggi gula dan lemak, kurang bergerak, serta kelebihan berat badan membuat orang usia muda pun berisiko terkena Diabetes Melitus Tipe 2.",
  ],
  [
    "HT",
    "Penderita hipertensi cukup menghindari garam meja saja.",
    "Kurang tepat. Natrium tinggi banyak tersembunyi di makanan kemasan, mi instan, kerupuk, ikan asin, kecap, saus, dan penyedap rasa.",
  ],
];

export default function Home() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const myths =
    filter === "ALL" ? MYTHS : MYTHS.filter(([category]) => category === filter);

  return (
    <>
      <Header mode="public" />

      <Navbar />     

      <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
        <section className="mx-auto w-full max-w-260">
          <div className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold text-primary">
              Edukasi kesehatan
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-xl">
              Mitos dan Fakta Seputar DM &amp; Hipertensi
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Jangan mudah percaya kabar yang belum tentu benar. Kenali fakta
              medisnya di sini.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter edukasi">
            <Button
              variant={filter === "ALL" ? "default" : "outline"}
              onClick={() => setFilter("ALL")}
            >
              Semua
            </Button>
            <Button
              variant={filter === "DM" ? "default" : "outline"}
              onClick={() => setFilter("DM")}
            >
              Diabetes Melitus (DM)
            </Button>
            <Button
              variant={filter === "HT" ? "default" : "outline"}
              onClick={() => setFilter("HT")}
            >
              Hipertensi (HT)
            </Button>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            {myths.map(([category, myth, fact]) => (
              <article
                key={myth}
                className="border-l-4 border-teal-700 bg-background px-5 py-5 shadow-sm ring-1 ring-foreground/10"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-red-200 bg-red-50 text-red-700 hover:bg-red-50">
                    MITOS
                  </Badge>
                  <Badge className="border-sky-200 bg-sky-100 text-sky-700 hover:bg-sky-100">
                    {category === "DM" ? "Diabetes Melitus" : "Hipertensi"}
                  </Badge>
                </div>
                <p className="my-4 text-lg font-bold leading-snug text-foreground">
                  “{myth}”
                </p>
                <Badge className="border-green-200 bg-green-50 text-green-700 hover:bg-green-50">
                  FAKTA MEDIS
                </Badge>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {fact}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-7">
            <LifestyleGuideCard />
          </div>
        </section>
      </main>
    </>
  );
}
