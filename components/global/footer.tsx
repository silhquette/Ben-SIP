import { PhoneCall } from "lucide-react";
import Link from "next/link";
import { BensipLogo, HospitalLogo, RegencyLogo,  } from "./logo";
import { NavigationTrail } from "./navigation";
import { Separator } from "../ui/separator";

export function Footer({
  permissions = [],
}: {
  permissions?: string[];
}) {
  return (
    <footer className="mt-auto bg-primary px-4 py-7 text-sm text-neutral-700 md:py-8">
      <div className="mx-auto max-w-260 flex flex-col gap-6">
        <div className="flex flex-col gap-7 md:flex-row md:items-stretch md:justify-between md:gap-12">
          <div className="max-w-full">
            <div className="flex">
              <RegencyLogo className="size-2" />
              <HospitalLogo className="size-2" />
              <BensipLogo className="size-2" />
            </div>
            <div>
              <p className="text-lg text-primary-foreground">Ben-SIP</p>
              <p className="text-lg text-primary-foreground">Benjeng Sehat, Informatif, Produktif</p>
            </div>
            <p className="mt-2 text-neutral-100">Layanan pemantauan mandiri diabetes melitus dan hipertensi.</p>
          </div>

          <div className="flex flex-col justify-between text-slate-200">
            <div>
              <h3 className="text-lg font-semibold">UPT Puskesmas Benjeng, Kabupaten Gresik</h3>
              <p className="text-slate-300">Jl. Raya Nyanyat No. 34, Bulurejo, Kec. Benjeng, Kabupaten Gresik, Jawa Timur 61172</p>
            </div>
            <div>
              <p>Phone: (031) 7921167 / 0821-4321-3520</p>
              <p>24-Hour / Emergency Line: 0823-3349-9800</p>
              <p>Email: puskbenj@gmail.com</p>
            </div>
          </div>
          
          <NavigationTrail permissions={permissions} />

          {/* Hidden */}
          <div className="w-full max-w-110 gap-4 sm:grid-cols-2 hidden">
            <Link
              className="group flex min-h-11 items-start gap-3 rounded-xl border border-neutral-200 px-3.5 py-3 transition hover:border-sky-600 hover:bg-sky-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-200"
              href="https://wa.me/6282143213520"
              target="_blank"
              rel="noreferrer"
              aria-label="Hubungi Puskesmas Benjeng melalui WhatsApp di 0821 4321 3520"
            >
              <span className="mt-0.5 text-sky-600"><PhoneCall /></span>
              <span>
                <span className="block text-xs font-semibold text-neutral-500">WhatsApp</span>
                <span className="mt-0.5 block font-semibold text-neutral-950 group-hover:text-sky-700">0821 4321 3520</span>
              </span>
            </Link>
            <a
              className="group flex min-h-11 items-start gap-3 rounded-xl border border-neutral-200 px-3.5 py-3 transition hover:border-amber-600 hover:bg-amber-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"
              href="tel:082333499800"
              aria-label="Telepon IGD Puskesmas Benjeng di 0823 3349 9800"
            >
              <span className="mt-0.5 text-amber-600"><PhoneCall /></span>
              <span>
                <span className="block text-xs font-semibold text-neutral-500">IGD</span>
                <span className="mt-0.5 block font-semibold text-neutral-950 group-hover:text-amber-700">0823 3349 9800</span>
              </span>
            </a>
          </div>
        </div>

        <Separator className="bg-border/30" />

        <p className="text-neutral-200">Copyright 2026 &copy; UPT Puskesmas Benjeng. All Right Reserved.</p>
      </div>
    </footer>
  );
}
