"use server";

import { z } from "zod";
import { ApiError } from "@/lib/api/client";
import { authedFetch } from "@/lib/data/auth";

const ProfileSchema = z.object({
  szName: z.string().trim().min(2, "Nama lengkap wajib diisi."),
  iAge: z.coerce.number().int().min(1).max(120),
  szSex: z.string().min(1, "Jenis kelamin wajib dipilih."),
  szJob: z.string().trim().min(1, "Pekerjaan wajib diisi."),
  szAddress1: z.string().trim().min(1, "Alamat wajib diisi."),
  szAddress2: z.string().min(1, "Desa wajib dipilih."),
  szAddress3: z.string().min(1, "Dusun wajib dipilih."),
});

export type ProfileActionState = {
  message?: string;
  fields?: Record<string, string[]>;
  success?: boolean;
};

export async function updateProfileAction(
  _previous: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const parsed = ProfileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fields: parsed.error.flatten().fieldErrors };

  try {
    await authedFetch("/api/v1/profile", {
      method: "PUT",
      body: parsed.data,
    });
    return { message: "Profil berhasil disimpan.", success: true };
  } catch (error) {
    if (error instanceof ApiError) {
      return { message: error.message, fields: error.fields };
    }
    return { message: "Profil tidak dapat disimpan. Coba lagi." };
  }
}
