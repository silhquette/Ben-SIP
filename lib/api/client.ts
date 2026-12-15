import "server-only";

/**
 * Satu-satunya tempat di project ini yang memanggil `fetch` ke API Laravel.
 *
 * Tugasnya hanya tiga:
 * 1. menyusun URL dan header,
 * 2. membuka envelope `{ success, message, data }` milik Laravel,
 * 3. mengubah response gagal menjadi `ApiError`.
 *
 * Tidak ada logika bisnis di sini. Token dioper lewat parameter, bukan dibaca
 * dari cookie, supaya file ini tetap bisa dipakai untuk request tanpa login
 * (misalnya login itu sendiri).
 */

const BASE_URL = process.env.API_BASE_URL;

export class ApiError extends Error {
  constructor(
    /** HTTP status dari Laravel. 401 = token tidak valid, 422 = validasi gagal. */
    readonly status: number,
    message: string,
    /** Isi `errors` dari Laravel, untuk ditampilkan per field. */
    readonly fields: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  /** Sanctum bearer token. Kosongkan untuk endpoint publik seperti login. */
  token?: string;
};

export async function apiFetch<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  if (!BASE_URL) {
    throw new Error("API_BASE_URL belum diisi di .env.local");
  }

  const response = await fetch(new URL(path, BASE_URL), {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      // Tanpa ini Laravel membalas HTML/redirect saat error, bukan JSON.
      Accept: "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    // Tanpa timeout, satu request yang menggantung bisa menahan halaman.
    signal: AbortSignal.timeout(10_000),
    // Data pasien tidak boleh di-cache.
    cache: "no-store",
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || !json?.success) {
    throw new ApiError(
      response.status,
      json?.message ?? "Layanan sedang tidak tersedia.",
      json?.errors ?? {},
    );
  }

  return json.data as T;
}