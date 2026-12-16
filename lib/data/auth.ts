import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api/client";
import { deleteSession, readSession } from "@/lib/session";

/**
 * Lapisan data untuk auth.
 *
 * `verifySession()` adalah gerbang utama. Middleware hanya mengecek ada atau
 * tidaknya cookie (optimistic), jadi pengecekan yang sebenarnya ada di sini.
 */

/**
 * Mengembalikan sesi yang valid, atau mengalihkan ke /login.
 * Dibungkus `cache()` supaya dalam satu kali render tidak membaca cookie
 * berkali-kali walau dipanggil dari beberapa tempat.
 */
export const verifySession = cache(async () => {
  const session = await readSession();
  if (!session) redirect("/login");
  return session;
});

/**
 * `apiFetch` + token dari cookie, untuk endpoint yang butuh login.
 *
 * Kalau Laravel membalas 401 (token sudah dicabut dari perangkat lain atau
 * kedaluwarsa), sesi dibersihkan lalu user dikirim ke halaman login. Tanpa ini
 * cookie akan jadi zombie sampai 30 hari.
 *
 * Contoh pemakaian di Server Component:
 *   const data = await authedFetch<Screening[]>("/api/v1/screening");
 */
export async function authedFetch<T>(
  path: string,
  options: { method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown } = {},
): Promise<T> {
  const session = await verifySession();

  try {
    return await apiFetch<T>(path, { ...options, token: session.token });
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
  }

  // `redirect()` sengaja di luar try/catch: ia melempar error sebagai kontrol
  // alur, jadi kalau ditaruh di dalam catch ia akan tertangkap sendiri.
  await deleteSession();
  redirect("/login");
}