import Link from "next/link";
import { Pencil, Phone, UserRound } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import AuthLogoutModal from "@/components/modals/auth-logout-modal";

export type HeaderUser = {
  szName: string;
  szPhone: string;
  iAge: string;
  szSex: string;
  szJob: string;
  szsAddress: string;
};

export type Authenticated = {
  user: HeaderUser;
};

const DUMMY_AUTH: Authenticated = {
  user: {
    szName: "Budi Santoso",
    szPhone: "0812 3456 7890",
    iAge: "45",
    szSex: "Laki-laki",
    szJob: "Petani",
    szsAddress: "Desa Benjeng, Dusun Krajan",
  },
};

function Logo() {
  return (
    <img
      src="/Lambang_Kabupaten_Gresik.webp"
      alt="Lambang Kabupaten Gresik"
      className="h-14 w-14 shrink-0 rounded-[14px] border border-white/35 bg-white object-contain p-1 shadow"
    />
  );
}

export default function Header({
  auth = DUMMY_AUTH,
}: {
  auth?: Authenticated;
}) {
  const { user } = auth;

  return (
    <header className="bg-linear-to-br from-teal-700 to-teal-950 px-4 py-4 text-white shadow-lg sm:py-5">
      <div className="mx-auto flex max-w-260 flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="hidden md:flex items-center gap-3.5">
          <Logo />
          <div>
            <h1 className="text-[1.45rem] font-bold leading-tight">
              Ben-SIP PKM Benjeng
            </h1>
            <p className="font-semibold text-teal-100">
              Benjeng Sehat, Informatif, Produktif
            </p>
            <p className="text-sm font-semibold">
              UPT Puskesmas Benjeng, Kabupaten Gresik
            </p>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm sm:items-center sm:justify-between sm:p-3.5 lg:min-w-105">
          <div className="flex grow min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
              <UserRound aria-hidden="true" className="size-5" />
            </div>
            <div className="min-w-0 text-sm">
              <p className="truncate font-semibold">{user.szName}</p>
              {/* <p className="flex items-center gap-1.5 truncate text-xs text-teal-100">
                <Phone aria-hidden="true" className="size-3" />
                {user.szPhone}
              </p> */}
              <p className="truncate text-xs text-teal-100">
                {user.iAge} tahun · {user.szSex} · {user.szJob}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 gap-2 items-center">
            <Link
              href="/profile"
              className={cn(
                buttonVariants({ size: "default" }),
                "bg-white text-teal-800 hover:bg-teal-50",
              )}
            >
              <Pencil aria-hidden="true" data-icon="inline-start" />
            </Link>
            <AuthLogoutModal />
          </div>
        </div>
      </div>

      {/* <p className="mx-auto mt-3 max-w-260 text-xs text-teal-100/80 lg:text-right">
        {user.szsAddress}
      </p> */}
    </header>
  );
}
