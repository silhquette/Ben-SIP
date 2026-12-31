"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { NAV_ITEMS } from "@/lib/constants";
import { LogOut, Menu, Pencil, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import type { ProfileResponse } from "@/lib/data/profile-types";
import { Button } from "../ui/button";
import AuthLogoutModal from "../modals/auth-logout-modal";

export type HeaderUser = {
  szName: string;
  szPhone: string | null;
  iAge: string;
  szSex: string;
  szJob: string;
  szsAddress: string;
  diagnose: string | null;
};

export function toHeaderUser(profile: ProfileResponse): HeaderUser {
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
    return (
      currentPath === "/" ||
      currentPath === "/home" ||
      currentPath.startsWith("/home/")
    );
  }

  return currentPath === href || currentPath.startsWith(`${href}/`);
}

const menuVariants: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: 0.15, ease: "easeIn", staggerChildren: 0.03 },
  },
};

const menuItemVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.1, ease: "easeIn" } },
};

function getVisibleNavItems(permissions: string[]) {
  const availablePermissions = new Set(permissions);

  return NAV_ITEMS.filter(
    ({ permission }) =>
      !permission || availablePermissions.has(permission),
  );
}

export function NavigationBar({
  className,
  permissions = [],
}: {
  className?: string;
  permissions?: string[];
}) {
  const pathname = usePathname();
  const visibleNavItems = getVisibleNavItems(permissions);

  return (
    <nav
      aria-label="Navigasi utama"
      className={cn("items-stretch justify-center gap-1", className)}
    >
      {visibleNavItems.map(({ href, label }) => {
        const isActive = isNavItemActive(pathname, href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 sm:flex-none sm:px-5",
              isActive
                ? "border-b-2 border-b-primary font-semibold text-primary"
                : "text-slate-500 hover:text-primary",
            )}
          >
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function NavigationMenu({
  className,
  profile = null,
  permissions = [],
}: {
  className?: string;
  profile?: ProfileResponse | null;
  permissions?: string[];
}) {
  const pathname = usePathname();
  const menuId = useId();
  const [isOpen, setOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const visibleNavItems = getVisibleNavItems(permissions);
  const user = profile ? toHeaderUser(profile) : null;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={cn("items-center justify-center", className)}>
      <Button
        type="button"
        variant="secondary"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setOpen(true)}
      >
        <Menu aria-hidden="true" />
        <span>Menu</span>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-navigation"
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex flex-col gap-4 overflow-y-auto bg-neutral-100 p-5 text-primary lg:hidden"
          >
            <motion.div
              variants={menuItemVariants}
              className="flex items-center justify-between"
            >
              <span className="text-sm font-semibold tracking-wide uppercase">
                Menu
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Tutup menu"
                className="hover:bg-neutral-200"
                onClick={() => setOpen(false)}
              >
                <X aria-hidden="true" />
              </Button>
            </motion.div>

            <nav aria-label="Navigasi utama" className="flex flex-col gap-1">
              {visibleNavItems.map(({ href, label, icon: Icon }) => {
                const isActive = isNavItemActive(pathname, href);

                return (
                  <motion.div key={href} variants={menuItemVariants}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-base whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2",
                        isActive
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-primary hover:bg-neutral-200",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5 shrink-0" />
                      <span>{label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {user && (
              <motion.section
                variants={menuItemVariants}
                aria-label="Akun"
                className="mt-auto flex flex-col gap-3 border-t border-neutral-300 pt-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound aria-hidden="true" className="size-5" />
                  </div>
                  <div className="flex min-w-0 grow flex-col">
                    <span className="leading-tight capitalize line-clamp-1">
                      {user.szName}
                    </span>
                    <span className="text-sm leading-tight text-neutral-500 line-clamp-1">
                      {user.iAge} tahun - {user.szSex} - {user.szJob}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-base transition-colors duration-200 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2"
                  >
                    <Pencil aria-hidden="true" className="size-5 shrink-0" />
                    <span>Edit Profile</span>
                  </Link>
                  <Button
                    type="button"
                    variant="destructive"
                    className="min-h-11 justify-start gap-3 px-3 text-base"
                    onClick={() => {
                      setOpen(false);
                      setLogoutOpen(true);
                    }}
                  >
                    <LogOut aria-hidden="true" className="size-5 shrink-0" />
                    <span>Keluar Aplikasi</span>
                  </Button>
                </div>
              </motion.section>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AuthLogoutModal open={logoutOpen} onOpenChange={setLogoutOpen} />
    </div>
  );
}

export function NavigationTrail({
  permissions = [],
}: {
  permissions?: string[];
}) {
  const pathname = usePathname();
  const visibleNavItems = getVisibleNavItems(permissions);

  return (
    <nav
      aria-label="Navigasi utama"
      className="flex flex-col items-start justify-start gap-2"
    >
      {visibleNavItems.map(({ href, label }) => {
        const isActive = isNavItemActive(pathname, href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className="group flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-neutral-200 transition-colors duration-200 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 sm:flex-none sm:px-5"
          >
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
