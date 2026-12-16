import "server-only";

import { cookies } from "next/headers";
import { EncryptJWT, jwtDecrypt } from "jose";

/**
 * Satu-satunya tempat yang membaca dan menulis cookie sesi.
 *
 * Isi cookie adalah JWE (terenkripsi), bukan sekadar JWT yang ditandatangani.
 * Alasannya: di dalamnya ada Sanctum token. Kalau hanya ditandatangani, token
 * itu masih bisa dibaca siapa pun yang memegang cookie.
 */

const COOKIE_NAME = "ben_sip_session";
const SESSION_DAYS = 30;

function getKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET belum diisi di .env.local");
  }
  return Buffer.from(secret, "base64");
}

export type Session = {
  /** Sanctum token. Hanya dipakai di server, tidak pernah dikirim ke browser. */
  token: string;
  userId: string;
  roles: string[];
};

export async function createSession(session: Session) {
  const encrypted = await new EncryptJWT({ ...session })
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .encrypt(getKey());

  const store = await cookies();
  store.set(COOKIE_NAME, encrypted, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + SESSION_DAYS * 86_400_000),
  });
}

/**
 * Mengembalikan null kalau cookie tidak ada, rusak, atau sudah kedaluwarsa.
 * Pemanggil tidak perlu membedakan ketiga kasus itu.
 */
export async function readSession(): Promise<Session | null> {
  const raw = (await cookies()).get(COOKIE_NAME)?.value;
  if (!raw) return null;

  try {
    const { payload } = await jwtDecrypt(raw, getKey());
    return payload as unknown as Session;
  } catch {
    return null;
  }
}

export async function deleteSession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}