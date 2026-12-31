"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { ChevronsLeft, ChevronsRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

type MythCategory = "DM" | "HT";
type Filter = "ALL" | MythCategory;
type Myth = [category: MythCategory, myth: string, fact: string];

const MYTHS: Myth[] = [
  ["HT", "Minum obat hipertensi terus-menerus akan merusak ginjal.", "Salah. Justru tekanan darah tinggi yang tidak terkontrol secara perlahan dapat merusak pembuluh darah ginjal dan menyebabkan gagal ginjal. Obat hipertensi dari dokter bertujuan melindungi ginjal, jantung, dan otak Anda."],
  ["HT", "Kalau kepala tidak pusing dan tengkuk tidak pegal, berarti tensi normal sehingga tidak perlu minum obat.", "Salah. Hipertensi disebut silent killer karena sering kali tidak menimbulkan gejala meski tekanan darah sangat tinggi. Obat tetap harus diminum rutin sesuai anjuran dokter."],
  ["DM", "Gula merah, gula batu, atau madu boleh dikonsumsi bebas oleh penderita diabetes karena alami.", "Salah. Gula merah, gula aren, gula batu, dan madu tetap mengandung karbohidrat sederhana yang dapat menaikkan kadar gula darah jika dikonsumsi berlebihan."],
  ["DM", "Penderita diabetes sama sekali tidak boleh makan nasi atau buah.", "Salah. Penderita diabetes tetap membutuhkan karbohidrat dan vitamin. Yang terpenting adalah mengatur porsi, jenis, dan jadwal makan."],
  ["DM", "Diabetes hanya bisa terkena pada orang tua atau karena faktor keturunan saja.", "Salah. Pola makan tinggi gula dan lemak, kurang bergerak, serta kelebihan berat badan membuat orang usia muda pun berisiko terkena Diabetes Melitus Tipe 2."],
  ["DM", "Diabetes hanya menyerang orang tua atau orang dengan keturunan diabetes.", "Salah. Diabetes dapat menyerang siapa saja, termasuk usia muda. Pola makan tidak sehat, kurang aktivitas fisik, dan kelebihan berat badan dapat meningkatkan risiko Diabetes Melitus Tipe 2. Faktor keturunan juga dapat berpengaruh."],
  ["DM", "Orang yang tidak memiliki gejala berarti tidak terkena diabetes.", "Salah. Diabetes dapat berkembang tanpa gejala yang jelas, terutama pada tahap awal. Pemeriksaan gula darah diperlukan untuk mengetahui kondisi tersebut, meskipun tubuh terasa sehat."],
  ["HT", "Penderita hipertensi cukup menghindari garam meja saja.", "Kurang tepat. Natrium tinggi banyak tersembunyi di makanan kemasan, mi instan, kerupuk, ikan asin, kecap, saus, dan penyedap rasa."],
];

const CATEGORY_LABEL: Record<MythCategory, string> = {
  DM: "Diabetes Melitus",
  HT: "Hipertensi",
};

const PAGE_SIZE = 5;

export default function HomeSectionMitosFakta() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  const query = keyword.trim().toLowerCase();
  const filteredMyths = MYTHS.filter(([category, myth, fact]) => {
    const matchesCategory = filter === "ALL" || category === filter;
    const matchesKeyword = !query || myth.toLowerCase().includes(query) || fact.toLowerCase().includes(query);
    return matchesCategory && matchesKeyword;
  });

  const totalPages = Math.max(1, Math.ceil(filteredMyths.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedMyths = filteredMyths.slice(startIndex, startIndex + PAGE_SIZE);

  const changeFilter = (value: Filter) => {
    setFilter(value);
    setPage(1);
  };

  const changeKeyword = (value: string) => {
    setKeyword(value);
    setPage(1);
  };

  return (
    <section aria-labelledby="disease-mitos-fakta" className="mx-auto w-full max-w-260 py-14 px-8 lg:px-0">
      <header>
        <h2 id="disease-mitos-fakta" className="text-2xl lg:text-3xl font-semibold leading-snug">Kenali Mitos, Temukan Faktanya!</h2>
        <p className="text-neutral-500">Jangan mudah percaya informasi kesehatan. Kenali fakta medis seputar diabetes melitus dan hipertensi.</p>
      </header>
      <div className="flex flex-col gap-3 mt-6">
        <div role="search" aria-label="Cari mitos dan fakta" className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 lg:gap-28">
          <div role="group" aria-label="Filter kategori" className="inline-flex flex-col lg:flex-row p-2 border border-neutral-200 rounded-xl shrink-0">
            <Button
              type="button"
              aria-pressed={filter === "ALL"}
              onClick={() => changeFilter("ALL")}
              className={cn(
                "cursor-pointer text-base h-10 w-full lg:w-40",
                filter === "ALL"
                  ? "bg-primary/10 hover:bg-primary/10 text-primary"
                  : "bg-transparent hover:bg-primary/10 text-black font-normal",
              )}
            >
              Semua
            </Button>
            <Button
              type="button"
              aria-pressed={filter === "DM"}
              onClick={() => changeFilter("DM")}
              className={cn(
                "cursor-pointer text-base h-10 w-full lg:w-40",
                filter === "DM"
                  ? "bg-primary/10 hover:bg-primary/10 text-primary"
                  : "bg-transparent hover:bg-primary/10 text-black font-normal",
              )}
            >
              Diabetes Melitus
            </Button>
            <Button
              type="button"
              aria-pressed={filter === "HT"}
              onClick={() => changeFilter("HT")}
              className={cn(
                "cursor-pointer text-base h-10 w-full lg:w-40",
                filter === "HT"
                  ? "bg-primary/10 hover:bg-primary/10 text-primary"
                  : "bg-transparent hover:bg-primary/10 text-black font-normal",
              )}
            >
              Hipertensi
            </Button>
          </div>
          <label htmlFor="mitos-fakta-keyword" className="sr-only">Cari mitos atau fakta kesehatan</label>
          <InputGroup 
              className="px-2 h-13 grow border border-neutral-200 rounded-xl" >
            <InputGroupInput 
              type="search"
              id="mitos-fakta-keyword"
              name="mitos-fakta-keyword"
              value={keyword}
              onChange={(event) => changeKeyword(event.target.value)}
              placeholder="Cari mitos atau fakta yang Anda ketahui" />
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <span aria-live="polite">{filteredMyths.length} hasil</span>
            </InputGroupAddon>
          </InputGroup>
        </div>

        {/* Table View */}
        <table className="hidden lg:table">
          <caption className="sr-only">Daftar mitos dan fakta seputar diabetes melitus dan hipertensi</caption>
          <thead className="font-semibold text-xl text-left">
            <tr>
              <th scope="col" className="py-3 px-8">No</th>
              <th scope="col" className="py-3 px-8">Mitos</th>
              <th scope="col" className="py-3 px-8">Fakta Medis</th>
            </tr>
          </thead>
          <tbody>
            {paginatedMyths.length > 0 ? (
              paginatedMyths.map(([category, myth, fact], index) => (
                <tr key={`${category}-${myth}`}>
                  <td className="py-3 px-8">{startIndex + index + 1}</td>
                  <td className="py-3 px-8">{myth}</td>
                  <td className="py-3 px-8">{fact}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="py-3 px-8 text-center text-neutral-500">
                  Mitos atau fakta tidak ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Card View */}
        <ul role="list" className="flex flex-col lg:hidden gap-4">
            {paginatedMyths.length > 0 ? (
              paginatedMyths.map(([category, myth, fact], index) => (
                <li key={`${category}-${myth}`} className="flex flex-col p-4 border border-neutral-200 rounded-xl">
                  <div className="flex gap-2 mb-3">
                    <Badge variant="destructive">Mitos</Badge>
                    <Badge variant="secondary">{CATEGORY_LABEL[category]}</Badge>
                  </div>
                  <p>{myth}</p>
                  <Marker variant="separator">
                    <MarkerContent>Vs</MarkerContent>
                  </Marker>
                  <p><strong>Faktanya: </strong>{fact}</p>
                </li>
              ))
            ) : (
              <li className="py-3 px-8 text-center text-neutral-500">
                Mitos atau fakta tidak ditemukan.
              </li>
            )}
        </ul>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-3">
          <Button
            type="button"
            variant="outline"
            aria-label="Halaman sebelumnya"
            disabled={currentPage <= 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            <ChevronsLeft aria-hidden="true" />
            <span className="hidden lg:inline">Sebelumnya</span>
          </Button>
          <span aria-live="polite" className="text-sm text-neutral-600">
            Halaman {currentPage} dari {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            aria-label="Halaman berikutnya"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          >
            <span className="hidden lg:inline">Berikutnya</span>
            <ChevronsRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
