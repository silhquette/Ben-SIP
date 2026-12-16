"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { ApiError } from "@/lib/api/client";
import { checkNik, logout, login, register, type IdentityType } from "@/lib/repository/auth";
import { createSession, deleteSession, readSession } from "@/lib/session";

/**
 * Server Action untuk auth.
 *
 * Server Action adalah endpoint POST publik. Jadi semua input di sini
 * divalidasi, dan tidak ada nilai rahasia yang dikembalikan ke client.
 */

export type LoginState = {
  /** Pesan umum, misalnya "NIK atau kata sandi salah." */
  message?: string;
  /** Error per field dari zod, misalnya { szUsername: ["NIK wajib diisi."] } */
  fields?: Record<string, string[]>;
};

const LoginSchema = z.object({
  szIdentity: z.string().trim().min(1, "NIK atau username wajib diisi."),
  szIdentityType: z.enum(["NIK", "USERNAME"]),
  szPassword: z.string().min(1, "Kata sandi wajib diisi."),
});

const NikSchema = z.object({
  szNIK: z.string().trim().min(1, "NIK wajib diisi."),
});

const RegisterSchema = z.object({
  szName: z.string().trim().min(2, "Nama lengkap wajib diisi."),
  szNIK: z.string().trim().min(1, "NIK wajib diisi."),
  szPhone: z.string().trim().min(1, "Nomor HP wajib diisi."),
  iAge: z.coerce.number().int().min(1).max(120),
  szSex: z.string().min(1, "Jenis kelamin wajib dipilih."),
  szJob: z.string().trim().min(1, "Pekerjaan wajib diisi."),
  szAddress1: z.string().trim().min(1, "Alamat wajib diisi."),
  szAddress2: z.string().trim().min(1, "Desa wajib dipilih."),
  szAddress3: z.string().trim().min(1, "Dusun wajib dipilih."),
  szPassword: z.string().min(8, "Password minimal 8 karakter."),
  szPassword_confirmation: z.string().min(1, "Konfirmasi password wajib diisi."),
}).refine((data) => data.szPassword === data.szPassword_confirmation, {
  path: ["szPassword_confirmation"],
  message: "Konfirmasi password tidak sama.",
});

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = LoginSchema.safeParse({
    // `?? ""` supaya field yang tidak dikirim menghasilkan pesan
    // "NIK wajib diisi." dari zod, bukan pesan tipe data bawaan zod.
    szIdentity: formData.get("szIdentity") ?? "",
    szIdentityType: formData.get("szIdentityType") ?? "NIK",
    szPassword: formData.get("szPassword") ?? "",
  });

  if (!parsed.success) {
    return { fields: parsed.error.flatten().fieldErrors };
  }

  try {
    const result = await login(parsed.data.szIdentity, parsed.data.szIdentityType as IdentityType, parsed.data.szPassword);

    await createSession({
      token: result.token,
      userId: result.user.szUserId,
      roles: result.user.roles ?? [],
    });
  } catch (error) {
    if (error instanceof ApiError) {
      // 422 dari Laravel juga berarti kredensial salah, bukan error teknis.
      if (error.status === 401 || error.status === 422) {
        return { message: "Identitas atau kata sandi salah." };
      }
      if (error.status === 429) {
        return { message: "Terlalu banyak percobaan. Coba lagi beberapa saat." };
      }
    }
    return { message: "Tidak dapat terhubung ke server. Coba lagi." };
  }

  redirect("/home");
}

export type CheckNikState = { message?: string; fields?: Record<string, string[]> };

export async function checkNikAction(_previous: CheckNikState, formData: FormData): Promise<CheckNikState> {
  const parsed = NikSchema.safeParse({ szNIK: formData.get("szNIK") ?? "" });
  if (!parsed.success) return { fields: parsed.error.flatten().fieldErrors };

  try {
    const result = await checkNik(parsed.data.szNIK);
    if (result.exists) return { message: "REGISTER_REQUIRED" };
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) {
      return { message: "Terlalu banyak percobaan. Coba lagi nanti." };
    }
    return { message: "Tidak dapat memeriksa NIK. Coba lagi." };
  }

  redirect(`/register?nik=${encodeURIComponent(parsed.data.szNIK)}`);
}

export type RegisterState = { message?: string; fields?: Record<string, string[]> };

export async function registerAction(_previous: RegisterState, formData: FormData): Promise<RegisterState> {
  const parsed = RegisterSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fields: parsed.error.flatten().fieldErrors };

  try {
    const result = await register(parsed.data);
    await createSession({ token: result.token, userId: result.user.szUserId, roles: result.user.roles ?? [] });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 422) return { fields: error.fields, message: error.message };
      if (error.status === 429) return { message: "Terlalu banyak percobaan. Coba lagi nanti." };
      return { fields: error.fields, message: error.message };
    }
    return { message: "Tidak dapat membuat akun. Coba lagi." };
  }

  redirect("/home");
}

export async function logoutAction() {
  const session = await readSession();

  if (session) {
    // Cookie tetap dihapus walau API gagal, supaya user tidak terjebak login.
    await logout(session.token).catch(() => {});
  }

  await deleteSession();
  redirect("/login");
}
