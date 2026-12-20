import { z } from "zod";

export const controlFormSchema = z.object({
  dtmControl: z.string().min(1, "Tanggal kontrol wajib diisi."),
  dtmControlTime: z.string().min(1, "Jam kontrol wajib diisi."),
  szLocation: z.string().trim().min(1, "Lokasi kontrol wajib diisi."),
  szDescription: z.string(),
});

export type ControlForm = z.infer<typeof controlFormSchema>;
