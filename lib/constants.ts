import { Calendar, ClipboardList, HeartPulse, House, Pill } from "lucide-react";

export const LOCALE = "id-ID";
export const TIME_ZONE = "Asia/Jakarta";

export const PERMISSIONS = {
  PATIENT_MEDICINE_ACCESS: "patient-medicine.access",
  PATIENT_CONTROL_ACCESS: "patient-control.access",
} as const;

/**
 * Navigation used in NavigationBar and NavigationTrail
 */
export const NAV_ITEMS = [
  { href: "/home", label: "Beranda", icon: House },
  { href: "/screening/angkaku", label: "Pantau Angkaku", icon: ClipboardList },
  {
    href: "/medicine",
    label: "Obatku",
    icon: Pill,
    permission: PERMISSIONS.PATIENT_MEDICINE_ACCESS,
  },
  {
    href: "/control",
    label: "Kontrolku",
    icon: Calendar,
    permission: PERMISSIONS.PATIENT_CONTROL_ACCESS,
  },
  { href: "/lifestyle", label: "Gaya Hidup", icon: HeartPulse },
];

/**
 * Coonst
 */
export const DESA = [
  "Balongmojo",
  "Balongtunjung",
  "Bengkelolor",
  "Bulangkulon",
  "Bulurejo",
  "Deliksumber",
  "Dermo",
  "Gluranploso",
  "Kedungsekar",
  "Kedungrukem",
  "Klampok",
  "Lundo",
  "Munggugianti",
  "Sedapurklagen",
  "Sirnoboyo",
];

export const DUSUN = [
  "Balong",
  "Balong Kepuh",
  "Balong Tunjung",
  "Balong wangon",
  "Balongmojo Kidul",
  "Balongmojo Kulon",
  "Balongmojo Krajan",
  "Balongmojo Sawahan",
  "Batokan",
  "Benjeng",
  "Bengkelo Kidul",
  "Bengkelo Lor",
  "Boro",
  "BPH Blok K",
  "Bulakploso",
  "Bulangkulon",
  "Bulurejo",
  "Deliksumber",
  "Dermo",
  "Gempal",
  "Gempol",
  "Gluran",
  "Jemek",
  "Jeruk 1",
  "Jeruk 2",
  "Kacangan",
  "Kalipang",
  "Karangasem",
  "Karangploso",
  "Kedungkakap",
  "Kedungploso",
  "Kedungsambi",
  "Kedungsekar",
  "Kedungsekar Lor",
  "Klampok",
  "Krajan",
  "Lepit",
  "Lidah Buaya (Bulang)",
  "Lumpang",
  "Lundo",
  "Mawar (Delik Kulon)",
  "Melati (Delik Wetan)",
  "Melati BPH Blok L",
  "Mergayu",
  "Ngablak",
  "Ngegot",
  "Ngepung",
  "Nyayat",
  "Paras",
  "Patuk",
  "Ploso",
  "Prambon",
  "Rayung",
  "Sedapurklagen",
  "Sensifera (Sumber)",
  "Setran",
  "Sirnoboyo",
  "Sumberrejo",
  "Telbek",
  "Wonokerto",
];

/**
 * Lifestyle Risk Content
 */
export type LifestyleRiskEducation = {
  title: string;
  items: string[];
};

export const FINDRISC_EDUCATION: Array<
  LifestyleRiskEducation & { minScore: number; maxScore: number }
> = [
  {
    minScore: 0,
    maxScore: 6,
    title: "0–6 poin | Risiko rendah",
    items: [
      "Pertahankan pola makan teratur dengan ½ piring berisi sayur dan buah, serta ½ lainnya nasi dan lauk.",
      "Batasi minuman manis, seperti teh manis, sirup, dan minuman kemasan.",
      "Lakukan jalan kaki atau olahraga ringan minimal 30 menit sehari, 5 hari seminggu.",
      "Pertahankan berat badan sehat.",
    ],
  },
  {
    minScore: 7,
    maxScore: 11,
    title: "7–11 poin | Risiko sedikit meningkat",
    items: [
      "Kurangi minuman manis dan ganti dengan air putih.",
      "Atur porsi makan menggunakan prinsip ½ piring sayur dan buah, ¼ nasi, dan ¼ lauk berprotein.",
      "Batasi gorengan dan makanan tinggi gula.",
      "Jalan kaki minimal 30 menit sehari, 5 hari seminggu.",
      "Pantau berat badan dan lingkar perut secara berkala.",
    ],
  },
  {
    minScore: 12,
    maxScore: 14,
    title: "12–14 poin | Risiko sedang",
    items: [
      "Batasi minuman manis dan ganti dengan air putih.",
      "Isi ½ piring dengan sayur dan buah, ¼ nasi, dan ¼ lauk seperti ikan, telur, tahu, atau tempe.",
      "Kurangi gorengan dan makanan tinggi lemak.",
      "Jalan cepat atau bersepeda minimal 30 menit sehari, 5 hari seminggu.",
      "Periksa gula darah di Puskesmas.",
    ],
  },
  {
    minScore: 15,
    maxScore: 20,
    title: "15–20 poin | Risiko tinggi",
    items: [
      "Segera periksa gula darah puasa dan/atau HbA1c di Puskesmas.",
      "Hindari minuman manis dan batasi makanan tinggi gula.",
      "Atur porsi makan dengan ½ piring sayur dan buah, ¼ makanan pokok, dan ¼ lauk.",
      "Lakukan olahraga intensitas sedang minimal 150 menit seminggu.",
      "Bila berat badan berlebih, targetkan penurunan berat badan 5–7% secara bertahap.",
    ],
  },
  {
    minScore: 21,
    maxScore: 26,
    title: "21–26 poin | Risiko sangat tinggi",
    items: [
      "Segera konsultasi dan periksa gula darah di Puskesmas.",
      "Ganti minuman manis dengan air putih.",
      "Lakukan aktivitas fisik bertahap hingga mencapai 150 menit seminggu.",
      "Ikuti pendampingan tenaga kesehatan untuk mengatur pola makan dan berat badan.",
    ],
  },
];

export const HYPERTENSION_EDUCATION: Record<
  "lower" | "increased" | "highest",
  LifestyleRiskEducation
> = {
  lower: {
    title: "Risiko relatif lebih rendah",
    items: [
      "Pertahankan pola makan sehat dengan memperbanyak sayur dan buah.",
      "Batasi konsumsi garam maksimal 5 gram atau 1 sendok teh per hari.",
      "Lakukan aktivitas fisik minimal 150 menit per minggu.",
      "Pertahankan berat badan ideal.",
      "Hindari rokok dan paparan asap rokok.",
      "Lakukan pemeriksaan tekanan darah secara berkala.",
    ],
  },
  increased: {
    title: "Risiko relatif meningkat",
    items: [
      "Terapkan pola makan DASH (Dietary Approaches to Stop Hypertension).",
      "Kurangi makanan tinggi garam, makanan olahan, dan lemak jenuh.",
      "Tingkatkan aktivitas fisik minimal 150 menit per minggu.",
      "Turunkan berat badan apabila mengalami overweight atau obesitas.",
      "Hentikan kebiasaan merokok.",
      "Pantau tekanan darah secara rutin, misalnya setiap 1–3 bulan.",
      "Evaluasi faktor risiko lain seperti riwayat keluarga dan pola hidup.",
    ],
  },
  highest: {
    title: "Risiko relatif paling tinggi",
    items: [
      "Terapkan diet rendah garam dan pola makan DASH.",
      "Lakukan aktivitas fisik teratur.",
      "Lakukan pengendalian berat badan secara terarah.",
      "Hindari rokok, alkohol, dan konsumsi kafein berlebihan.",
      "Lakukan pemantauan tekanan darah lebih sering.",
    ],
  },
};
