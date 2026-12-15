import { NextResponse, type NextRequest } from "next/server";

/**
 * Pemeriksaan awal sebelum halaman dirender.
 *
 * Ini SENGAJA hanya mengecek ada atau tidaknya cookie, tanpa mendekripsi dan
 * tanpa memanggil API. Middleware berjalan di setiap request (termasuk
 * prefetch), jadi pekerjaan berat di sini akan terasa di seluruh aplikasi.
 *
 * Konsekuensinya: cookie yang sudah kedaluwarsa tetap lolos tahap ini.
 * Pemeriksaan sebenarnya ada di `verifySession()` (lib/data/auth.ts).
 *
 * Nama cookie harus sama dengan COOKIE_NAME di lib/session.ts.
 */
const COOKIE_NAME = "ben_sip_session";

/** Halaman yang boleh dibuka tanpa login. */
const PUBLIC_ROUTES = ["/", "/login", "/register"];
const AUTHENTICATED_ONLY_ROUTES = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const hasSession = request.cookies.has(COOKIE_NAME);

  if (hasSession && AUTHENTICATED_ONLY_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  if (!hasSession && !PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  // Jalankan di semua halaman, kecuali aset statis dan file ber-ekstensi.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
