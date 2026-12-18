"use client";

import Link from "next/link";
import { Calendar, ClipboardList, HeartPulse, House, Pill } from "lucide-react";
import { usePathname } from "next/navigation";
import ScreeningAngkakuDialog from "@/app/(authenticated)/(patient)/screening/_components/screening-angkaku-dialog";

const navItems = [
  { href: "/home", label: "Beranda", icon: House },
  { href: "/screening", label: "Pantau Angkaku", icon: ClipboardList },
  { href: "/medicine", label: "Obatku", icon: Pill },
  { href: "/control", label: "Kontrolku", icon: Calendar },
  { href: "/lifestyle", label: "Gaya Hidup", icon: HeartPulse },
];

const navActionItems = [
  { label: "Pantau Angkaku", icon: ClipboardList },
];

function isNavItemActive(pathname: string | null, href: string) {
  const currentPath = pathname ?? "/";

  if (href === "/home") {
    return currentPath === "/" || currentPath === "/home" || currentPath.startsWith("/home/");
  }

  return currentPath === href || currentPath.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-[0_8px_24px_rgba(29,36,51,0.04)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-260 items-center justify-start overflow-x-auto px-4 py-3 sm:px-6">
        <div className="flex items-center gap-1 rounded-2xl border border-slate-200 bg-slate-50/80 p-1.5 sm:w-auto sm:min-w-0">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = isNavItemActive(pathname, href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`group flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:flex-none sm:px-5 ${
                  isActive
                    ? "bg-teal-800 text-white shadow-sm"
                    : "text-slate-500 hover:bg-white hover:text-teal-800"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`size-4 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? "text-teal-100" : "text-slate-400 group-hover:text-teal-700"
                  }`}
                />
                <span>{label}</span>
              </Link>
            );
          })}
          {navActionItems.map(({ label, icon: Icon }) => (
            <ScreeningAngkakuDialog key={label} label={label} icon={Icon} />
          ))}
        </div>
      </div>
    </nav>
  );
}
