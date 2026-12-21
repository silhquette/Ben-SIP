import "server-only";

import { cookies } from "next/headers";
import { EncryptJWT, jwtDecrypt } from "jose";

/**
 * The only place that reads and writes the session cookie.
 *
 * The cookie contains an encrypted JWE, not only a signed JWT.
 * This is because it contains the Sanctum token. If it were only signed, the
 * token could still be read by anyone who had the cookie.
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
  /** Sanctum token. Used only on the server and never sent to the browser. */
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
 * Returns null if the cookie is missing, invalid, or expired.
 * Callers do not need to distinguish between these cases.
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
