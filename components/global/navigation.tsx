"use client";

import { NAV_ITEMS } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

export function NavigationBar({
  permissions = [],
}: {
  permissions?: string[];
}) {
  const pathname = usePathname();
  const availablePermissions = new Set(permissions);

  return (
    <nav
      aria-label="Navigasi utama"
      className="col-span-5 flex items-stretch justify-center gap-1"
    >
      {NAV_ITEMS
        .filter(
          ({ permission }) =>
            !permission || availablePermissions.has(permission),
        )
        .map(({ href, label }) => {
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
    </nav>
  );
}

export function NavigationTrail({
  permissions = [],
}: {
  permissions?: string[];
}) {
  const pathname = usePathname();
  const availablePermissions = new Set(permissions);

  return (
    <nav
      aria-label="Navigasi utama"
      className="col-span-5 flex items-stretch justify-center gap-1"
    >
      {NAV_ITEMS
        .filter(
          ({ permission }) =>
            !permission || availablePermissions.has(permission),
        )
        .map(({ href, label }) => {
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
    </nav>
  );
}
