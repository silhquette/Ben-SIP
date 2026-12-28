"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, LogIn, Pencil, UserRound } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import AuthLogoutModal from "@/components/modals/auth-logout-modal";
import type { ProfileResponse } from "@/lib/data/profile-types";
import { HospitalLogo, RegencyLogo } from "./logo";
import { NavigationBar } from "./navigation";
import { AuthProfileDropdown } from "../modals/auth-profile-dropdown";

export type HeaderUser = {
  szName: string;
  szPhone: string | null;
  iAge: string;
  szSex: string;
  szJob: string;
  szsAddress: string;
  diagnose: string | null;
};

function toHeaderUser(profile: ProfileResponse): HeaderUser {
  const patient = profile.patientProfile;

  return {
    szName: profile.szName,
    szPhone: profile.szPhone,
    iAge: patient ? String(patient.iAge) : "-",
    szSex: patient?.szSex || "-",
    szJob: patient?.szJob || "-",
    szsAddress: patient
      ? [patient.szAddress1, patient.szAddress2, patient.szAddress3]
          .filter(Boolean)
          .join(", ")
      : "-",
    diagnose: patient?.diagnose?.szDiagnose ?? null,
  };
}

export default function Header({
  mode = "authenticated",
  profile = null,
  permissions = []
}: {
  mode?: "authenticated" | "public";
  profile?: ProfileResponse | null;
  permissions?: string[]
}) {
  const [user] = useState<HeaderUser | null>(() =>
    profile ? toHeaderUser(profile) : null,
  );

  return (
    <header className="bg-neutral-50 px-20 grid grid-cols-9">
      <div className="col-span-2 flex justify-center">
        <RegencyLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
        <HospitalLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
      </div>

      <NavigationBar permissions={permissions} />

      {mode === "authenticated" && user && (
        <div className="col-span-2 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound aria-hidden="true" className="size-5" />
          </div>
          <div className="flex flex-col grow">
            <span className="order-2 leading-tight capitalize line-clamp-1">
              {user.szName}
            </span>
            <span className="order-4 leading-tight text-neutral-500 text-sm line-clamp-1">
              {user.iAge} tahun - {user.szSex} - {user.szJob}
            </span>
          </div>
          <AuthProfileDropdown />
        </div>
      )}

      {mode === "public" && (
        <div className="col-span-2 flex items-center gap-3">
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "secondary" }), "text-primary")}
          >
            <LogIn className="mr-1" />
            <span>Masuk Sebagai Pasien</span>
          </Link>
        </div>
      )}
    </header>
  );
}
