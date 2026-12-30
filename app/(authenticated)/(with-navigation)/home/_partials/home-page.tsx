import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { LifestyleGuideCard } from "@/components/global/lifestyle-cards";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { cn } from "cn";

import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import HomeSectionActivities from "./home-section-activities";
import { Activity } from "react";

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

export default function HomePage({
  controls,
  canViewControl,
  canViewMedicine,
}: {
  controls: PatientControl[];
  canViewControl: boolean;
  canViewMedicine: boolean;
}) {
  return (
    <>
      <main className="flex-1 px-4 py-8 sm:py-10">

        {
          (canViewControl || canViewMedicine) && (
            <HomeSectionActivities
              controls={controls}
              canViewControl={canViewControl}
              canViewMedicine={canViewMedicine}
            />
          )
        }

        <section aria-labelledby="disease-education" className="mx-auto w-full max-w-260 py-14">
          <header>
            <h2 id="disease-education" className="text-3xl font-semibold leading-snug">Kenali Mitos, Temukan Faktanya!</h2>
            <p className="text-neutral-500">Jangan mudah percaya informasi kesehatan. Kenali fakta medis seputar diabetes melitus dan hipertensi.</p>
          </header>
          <div className="flex flex-col gap-3 mt-6">
            <div role="search" className="flex justify-between items-center gap-28">
              <div role="group" aria-label="Filter kategori" className="inline-flex p-2 border border-neutral-200 rounded-xl shrink-0">
                <Button type="button" className="cursor-pointer bg-primary/10 hover:bg-primary/10 text-base text-primary h-10 w-40">Semua</Button>
                <Button type="button" className="cursor-pointer bg-transparent hover:bg-primary/10 text-base text-black h-10 w-40">Diabetes Melitus</Button>
                <Button type="button" className="cursor-pointer bg-transparent hover:bg-primary/10 text-base text-black h-10 w-40">Hipertensi</Button>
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
