import { z } from "zod";

export const medicineFormSchema = z.object({
  szMedName: z.string().trim().min(1, "Nama obat wajib diisi."),
  szMedCategory: z.string().min(1, "Kategori penyakit wajib dipilih."),
  szDose: z.string().min(1, "Dosis wajib dipilih."),
  szSpecialDose: z.string(),
  szRules: z.string().min(1, "Aturan minum wajib dipilih."),
  dtmConsume: z.string().min(1, "Jam pengingat wajib diisi."),
});

export type MedicineForm = z.infer<typeof medicineFormSchema>;
