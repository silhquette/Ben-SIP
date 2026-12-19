"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Pencil, UserRound } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import AuthLogoutModal from "@/components/modals/auth-logout-modal";
import { Badge } from "../ui/badge";
import { getHeaderProfile, type HeaderProfile } from "@/app/actions/header";

export type HeaderUser = {
  szName: string;
  szPhone: string | null;
  iAge: string;
  szSex: string;
  szJob: string;
  szsAddress: string;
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

function toHeaderUser(profile: HeaderProfile): HeaderUser {
  const patient = profile.patientProfile;

  return {
    szName: profile.szName,
    szPhone: profile.szPhone,
    iAge: patient ? String(patient.iAge) : "-",
    szSex: patient?.szSex || "-",
    szJob: patient?.szJob || "-",
    szsAddress: patient
      ? [patient.szAddress1, patient.szAddress2, patient.szAddress3].filter(Boolean).join(", ")
      : "-",
  };
}

export default function Header({ mode = "authenticated" }: { mode?: "authenticated" | "public" }) {
  const [user, setUser] = useState<HeaderUser | null>(null);
  const [loading, setLoading] = useState(mode === "authenticated");

  useEffect(() => {
    if (mode === "public") return;

    let active = true;
    void getHeaderProfile().then((result) => {
      if (!active) return;
      if (result.success && result.data) setUser(toHeaderUser(result.data));
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [mode]);

  return (
    <header className="bg-linear-to-br from-teal-700 to-teal-950 px-4 py-4 text-white shadow-lg sm:py-5">
      <div className="mx-auto flex max-w-260 flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="hidden md:flex items-center gap-3.5">
          <Logo />
          <div>
            <h1 className="text-[1.45rem] font-bold leading-tight">
              Ben-SIP
            </h1>
            <p className="font-semibold text-teal-100">
              Benjeng Sehat, Informatif, Produktif
            </p>
            <p className="text-sm font-semibold">
              UPT Puskesmas Benjeng, Kabupaten Gresik
            </p>
          </div>
        </div>

        {mode === "public" ? (
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "secondary" }), "text-teal-800")}
          >
            Masuk
          </Link>
        ) : (
          <div className="flex gap-3 rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm sm:items-center sm:justify-between sm:p-3.5 lg:min-w-105">
            <div className="flex min-w-0 grow items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                <UserRound aria-hidden="true" className="size-5" />
              </div>
              <div className="min-w-0 text-sm">
                {loading ? (
                  <>
                    <div className="h-4 w-32 animate-pulse rounded bg-white/30" />
                    <div className="mt-2 h-3 w-44 animate-pulse rounded bg-white/20" />
                    <div className="mt-2 h-4 w-20 animate-pulse rounded bg-white/20" />
                  </>
                ) : user ? (
                  <>
                    <p className="truncate font-semibold">{user.szName}</p>
                    <p className="truncate text-xs text-teal-100">
                      {user.iAge} tahun · {user.szSex} · {user.szJob}
                    </p>
                    <Badge variant="secondary" className="mt-1">Resiko Diabetes</Badge>
                  </>
                ) : (
                  <>
                    <p className="truncate font-semibold">Profil belum tersedia</p>
                    <p className="truncate text-xs text-teal-100">Silakan muat ulang halaman</p>
                  </>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/profile"
                aria-label="Edit profil"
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
        )}
      </div>

      {/* <p className="mx-auto mt-3 max-w-260 text-xs text-teal-100/80 lg:text-right">
        {user.szsAddress}
      </p> */}
    </header>
  );
}
