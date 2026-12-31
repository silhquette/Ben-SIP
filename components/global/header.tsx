"use client";

import Link from "next/link";
import { LogIn, UserRound } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import type { ProfileResponse } from "@/lib/data/profile-types";
import { BensipLogo, HospitalLogo, RegencyLogo } from "./logo";
import { NavigationBar, NavigationMenu, toHeaderUser } from "./navigation";
import { AuthProfileDropdown } from "../modals/auth-profile-dropdown";

export default function Header({
  mode = "authenticated",
  profile = null,
  permissions = [],
}: {
  mode?: "authenticated" | "public";
  profile?: ProfileResponse | null;
  permissions?: string[];
}) {
  const user = profile ? toHeaderUser(profile) : null;

  return (
    <header className="bg-neutral-50 py-2 px-5 lg:px-20 grid grid-cols-4 lg:grid-cols-9 gap-4 sticky top-0 z-50">
      <div className="col-span-3 lg:col-span-2 flex justify-start lg:justify-center">
        <RegencyLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
        <HospitalLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
        <BensipLogo className="md:h-14! md:w-14! shrink-0 rounded-[14px] object-contain" />
      </div>

      <NavigationBar
        className="col-span-1 lg:col-span-5 hidden lg:flex"
        permissions={permissions}
      />

      {mode === "authenticated" && user && (
        <NavigationMenu
          className="col-span-1 lg:col-span-5 lg:hidden flex"
          profile={profile}
          permissions={permissions}
        />
      )}

      {mode === "authenticated" && user && (
        <div className="col-span-4 lg:col-span-2 hidden lg:flex items-center gap-3">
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
        <div className="col-span-1 lg:col-span-2 flex justify-center lg:justify-start items-center gap-3">
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "text-primary",
            )}
          >
            <LogIn className="mr-1" />
            <span>Masuk</span>
          </Link>
        </div>
      )}
    </header>
  );
}
