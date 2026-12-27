"use client";

import Link from "next/link";
import { Activity, useState } from "react";
import { ChevronDown, LogIn, Pencil, UserRound } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import AuthLogoutModal from "@/components/modals/auth-logout-modal";
import type { ProfileResponse } from "@/lib/data/profile-types";
import { HospitalLogo, RegencyLogo } from "./logo";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/home", label: "Beranda" },
  { href: "/screening/angkaku", label: "Pantau Angkaku" },
  { href: "/medicine", label: "Obatku", permission: "patient-medicine.access" },
  { href: "/control", label: "Kontrolku", permission: "patient-control.access" },
  { href: "/lifestyle", label: "Gaya Hidup" },
];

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

function isNavItemActive(pathname: string | null, href: string) {
  const currentPath = pathname ?? "/";

  if (href === "/home") {
    return currentPath === "/" || currentPath === "/home" || currentPath.startsWith("/home/");
  }

  return currentPath === href || currentPath.startsWith(`${href}/`);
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
  const loading = mode === "authenticated" && profile === undefined;
  const pathname = usePathname();
    const availablePermissions = new Set(permissions);

  return (
    <header className="bg-neutral-50 px-20 grid grid-cols-9">
      <div className="col-span-2 flex justify-center">
        <RegencyLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
        <HospitalLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
      </div>

      <div className="col-span-5 flex items-stretch justify-center gap-1">
        {navItems.filter(({ permission }) => !permission || availablePermissions.has(permission)).map(({ href, label }) => {
          const isActive = isNavItemActive(pathname, href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`group flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 sm:flex-none sm:px-5 ${
                isActive
                  ? " text-primary font-semibold border-b-2 border-b-primary"
                  : "text-slate-500 hover:text-primary"
              }`}
            >
              <span>{label}</span>
            </Link>
          );
        })}
      </div>

      {mode === "authenticated" && user && (
        <div className="col-span-2 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound aria-hidden="true" className="size-5" />
          </div>
          <div className="flex flex-col grow">
            <span className="order-2 leading-tight capitalize line-clamp-1">
              {user!.szName}
            </span>
            <span className="order-4 leading-tight text-neutral-500">
              {user!.iAge} tahun - {user!.szSex}
            </span>
          </div>
          <Button variant='link' className='order-3'>
            <ChevronDown />
          </Button>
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
