import { ArrowRight, Dot } from "lucide-react";
import Image from "next/image";
import { Fragment } from "react";
import { LOCALE, TIME_ZONE } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

const ARTICLES = [
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szTitle: "Kenali Pola Makan Sehat untuk Membantu Mengontrol Gula Darah",
    szDesc: "Pola makan seimbang berperan penting dalam menjaga kadar gula darah. Kenali pilihan makanan dan cara mengatur porsi yang tepat.",
    dtmUpload: new Date("2026-11-18"),
    szCategory: "Diabetes Melitus",
  },
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szTitle: "Kenali Pola Makan Sehat untuk Membantu Mengontrol Gula Darah",
    szDesc: "Pola makan seimbang berperan penting dalam menjaga kadar gula darah. Kenali pilihan makanan dan cara mengatur porsi yang tepat.",
    dtmUpload: new Date("2026-11-18"),
    szCategory: "Diabetes Melitus",
  },
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szTitle: "Kenali Pola Makan Sehat untuk Membantu Mengontrol Gula Darah",
    szDesc: "Pola makan seimbang berperan penting dalam menjaga kadar gula darah. Kenali pilihan makanan dan cara mengatur porsi yang tepat.",
    dtmUpload: new Date("2026-11-18"),
    szCategory: "Diabetes Melitus",
  },
  {
    szThumbnail: "https://i.ytimg.com/vi/Kd6HToSgk80/hq720.jpg",
    szTitle: "Kenali Pola Makan Sehat untuk Membantu Mengontrol Gula Darah",
    szDesc: "Pola makan seimbang berperan penting dalam menjaga kadar gula darah. Kenali pilihan makanan dan cara mengatur porsi yang tepat.",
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

type Article = (typeof ARTICLES)[number];

function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex items-center gap-1 text-sm text-neutral-500">
      <span>{article.szCategory}</span>
      <Dot size={16} aria-hidden="true" />
      <time dateTime={article.dtmUpload.toISOString()}>
        {uploadDateFormatter.format(article.dtmUpload)}
      </time>
    </div>
  );
}

export default function HomeSectionArticles() {
  const [featured, ...others] = ARTICLES;

  return (
    <section aria-labelledby="home-article-title" className="mx-auto w-full max-w-260 py-14 px-8 lg:px-0">
      <header className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-2">
        <h2 id="home-article-title" className="text-2xl lg:text-3xl font-semibold leading-snug">Informasi Kesehatan Terkini</h2>
        <span aria-disabled="true" className="flex items-center gap-2 text-neutral-400">
          Lihat Informasi Lainnya <ArrowRight size={16} aria-hidden="true" />
        </span>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
        <article className="group hidden lg:flex cursor-pointer flex-col gap-3">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-neutral-100">
            <Image
              src={featured.szThumbnail}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <ArticleMeta article={featured} />
          <h3 className="line-clamp-2 text-xl font-semibold leading-snug transition-colors group-hover:text-primary">{featured.szTitle}</h3>
          <p className="line-clamp-2 text-neutral-500 text-sm">{featured.szDesc}</p>
          <span aria-disabled="true" className="flex w-fit items-center gap-2 text-neutral-400">
            Baca Selengkapnya <ArrowRight size={16} aria-hidden="true" />
          </span>
        </article>

        <div className="flex flex-col gap-5">
          {others.map((article, index) => (
            <Fragment key={`${article.szCategory}-${index}`}>
              {index > 0 && <Separator />}
              <article className="group flex cursor-pointer flex-col gap-1.5">
                <ArticleMeta article={article} />
                <h3 className="line-clamp-2 text-base font-medium leading-snug transition-colors group-hover:text-primary">{article.szTitle}</h3>
                <p className="line-clamp-2 text-neutral-500 text-sm">{article.szDesc}</p>
              </article>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
