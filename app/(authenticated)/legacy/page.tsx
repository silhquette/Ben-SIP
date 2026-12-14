"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Tab = "screening" | "pantau" | "obat" | "kontrol" | "gayahidup" | "mitos";
type Patient = {
  nama: string;
  usia: string;
  jk: string;
  pekerjaan: string;
  jalan: string;
  desa: string;
  dusun: string;
};
type Screening = Record<string, string> & { updatedAt?: string };
type Metric = {
  id: number;
  date: string;
  sys: number | null;
  dia: number | null;
  bg: number | null;
  bgType: string;
  bb: number | null;
  tb: number | null;
  imt: number | null;
  lp: number | null;
  note: string;
};
type Med = {
  id: number;
  name: string;
  dose: string;
  rule: string;
  time: string;
  cat: string;
};
type Control = {
  id: number;
  date: string;
  time: string;
  place: string;
  note: string;
  done: boolean;
};
type Logs = Record<string, Record<number, string>>;
type Habits = Record<string, Record<string, boolean>>;

const KEYS = {
  auth: "benSip_auth_v3",
  patient: "benSip_patient_v2",
  screening: "benSip_screening_v2",
  metrics: "benSip_metrics_v2",
  meds: "benSip_meds_v2",
  logs: "benSip_medLogs_v2",
  controls: "benSip_controls_v2",
  habits: "benSip_habits_v2",
};
const DESA = [
  "Desa Balongmojo",
  "Desa Balongtunjung",
  "Desa Bengkelolor",
  "Desa Bulangkulon",
  "Desa Bulurejo",
  "Desa Deliksumber",
  "Desa Dermo",
  "Desa Gluranploso",
  "Desa Kedungrukem",
  "Desa Kedungsekar",
  "Desa Klampok",
  "Desa Lundo",
  "Desa Munggugianti",
  "Desa Sedapurklagen",
  "Desa Sirnoboyo",
].sort();
const DUSUN = [
  "Bulurejo",
  "Nyayat",
  "Rayung",
  "Benjeng",
  "Balong wangon",
  "Kacangan",
  "Klampok",
  "Ngepung",
  "Kalipang",
  "Karangploso",
  "Dermo",
  "Kedungkakap",
  "Kedungsekar",
  "Kedungsambi",
  "Kedungsekar Lor",
  "Paras",
  "Karangasem",
  "Sirnoboyo",
  "Wonokerto",
  "Setran",
  "Melati BPH Blok L",
  "BPH Blok K",
  "Kedungrukem",
  "Bulakploso",
  "Ngablak",
  "Jeruk 1",
  "Jeruk 2",
  "Mawar (Delik Kulon)",
  "Lidah Buaya (Bulang)",
  "Sensifera (Sumber)",
  "Melati (Delik Wetan)",
  "Sedapurklagen",
  "Lumpang",
  "Kedungploso",
  "Telbek",
  "Ngegot",
  "Lundo",
  "Jemek",
  "Patuk",
  "Gempal",
  "Bulangkulon",
  "Prambon",
  "Mergayu",
  "Boro",
  "Bengkelo Lor",
  "Batokan",
  "Gluran",
  "Lepit",
  "Bengkelo Kidul",
  "Ploso",
  "Balong Tunjung",
  "Balong Kepuh",
  "Balongmojo Kidul",
  "Balongmojo Kulon",
  "Balongmojo Krajan",
  "Balongmojo Sawahan",
].sort();
const QUESTIONS = [
  [
    "q_aktivitas",
    "Apakah rutin melakukan aktivitas fisik minimal 30 menit setiap hari?",
    ["Ya", "Tidak"],
  ],
  ["q_sayur", "Apakah konsumsi sayur atau buah setiap hari?", ["Ya", "Tidak"]],
  [
    "q_obat_ht",
    "Apakah terdapat riwayat penggunaan obat antihipertensi?",
    ["Ya", "Tidak"],
  ],
  [
    "q_ht_ortu",
    "Apakah terdapat riwayat hipertensi pada orang tua?",
    ["Ya", "Tidak"],
  ],
  ["q_rokok", "Apakah terdapat kebiasaan merokok?", ["Ya", "Tidak"]],
  [
    "q_gula_tinggi",
    "Apakah terdapat riwayat gula darah tinggi sebelumnya?",
    ["Ya", "Tidak"],
  ],
  [
    "q_dm_keluarga",
    "Apakah terdapat riwayat DM dalam keluarga?",
    ["Tidak ada", "Keluarga lain", "Keluarga inti"],
  ],
] as const;
const MYTHS = [
  [
    "HT",
    "Minum obat hipertensi terus-menerus akan merusak ginjal.",
    "Salah. Justru tekanan darah tinggi yang TIDAK terkontrol yang secara perlahan merusak pembuluh darah ginjal dan menyebabkan gagal ginjal. Obat hipertensi dari dokter bertujuan melindungi ginjal, jantung, dan otak Anda.",
  ],
  [
    "HT",
    "Kalau kepala tidak pusing dan tengkuk tidak pegal, berarti tensi saya normal sehingga tidak perlu minum obat.",
    "Salah. Hipertensi disebut Silent Killer karena sering kali tidak menimbulkan gejala apa pun meski tekanan darah sangat tinggi. Obat tetap harus diminum rutin sesuai anjuran dokter.",
  ],
  [
    "DM",
    "Gula merah, gula batu, atau madu boleh dikonsumsi bebas oleh penderita diabetes karena alami.",
    "Salah. Gula merah, gula aren, gula batu, dan madu tetap mengandung karbohidrat sederhana yang dapat menaikkan kadar gula darah jika berlebihan.",
  ],
  [
    "DM",
    "Penderita diabetes sama sekali tidak boleh makan nasi atau buah.",
    "Salah. Penderita diabetes tetap membutuhkan karbohidrat dan vitamin. Yang terpenting adalah mengatur porsi, jenis, dan jadwal makan.",
  ],
  [
    "DM",
    "Diabetes hanya bisa terkena pada orang tua atau karena faktor keturunan saja.",
    "Salah. Pola makan tinggi gula/lemak, kurang gerak, dan kelebihan berat badan membuat orang usia muda pun berisiko terkena Diabetes Melitus Tipe 2.",
  ],
  [
    "HT",
    "Penderita hipertensi cukup menghindari garam meja saja.",
    "Kurang tepat. Natrium tinggi banyak tersembunyi di makanan kemasan, mi instan, kerupuk, ikan asin, kecap, saus, dan penyedap rasa.",
  ],
] as const;
const HABITS = [
  "Mengurangi garam, penyedap, dan makanan asin hari ini",
  "Membatasi minuman manis, kue manis, dan gula tambahan",
  "Makan sayur dan buah dengan porsi seimbang",
  "Berjalan kaki / berolahraga minimal 30 menit hari ini",
  "Tidak merokok dan menghindari paparan asap rokok",
  "Minum air putih cukup (sekitar 8 gelas/hari, kecuali ada batasan dokter)",
];

const today = () => new Date().toISOString().slice(0, 10);
const nowLocal = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}
function bp(sys: number | null, dia: number | null) {
  if (!sys || !dia) return null;
  if (sys >= 180 || dia >= 120)
    return [
      "Krisis Hipertensi (Segera ke Faskes)",
      "bg-red-50 text-red-700 border-red-200",
      true,
    ] as const;
  if (sys >= 140 || dia >= 90)
    return [
      "Hipertensi (Tinggi)",
      "bg-red-50 text-red-700 border-red-200",
      false,
    ] as const;
  if (sys >= 120 || dia >= 80)
    return [
      "Pre-Hipertensi (Waspada)",
      "bg-amber-50 text-amber-700 border-amber-200",
      false,
    ] as const;
  if (sys < 90 || dia < 60)
    return [
      "Tekanan Darah Rendah",
      "bg-amber-50 text-amber-700 border-amber-200",
      false,
    ] as const;
  return [
    "Normal",
    "bg-green-50 text-green-700 border-green-200",
    false,
  ] as const;
}
function sugar(value: number | null, type: string) {
  if (!value) return null;
  if (value < 70)
    return [
      "Hipoglikemia (Terlalu Rendah)",
      "bg-red-50 text-red-700 border-red-200",
      true,
    ] as const;
  if (type === "GDP") {
    if (value < 100)
      return [
        "Normal (Puasa)",
        "bg-green-50 text-green-700 border-green-200",
        false,
      ] as const;
    if (value <= 125)
      return [
        "Prediabetes / Waspada",
        "bg-amber-50 text-amber-700 border-amber-200",
        false,
      ] as const;
  } else {
    if (value < 140)
      return [
        "Normal / Terkendali",
        "bg-green-50 text-green-700 border-green-200",
        false,
      ] as const;
    if (value <= 199)
      return [
        "Waspada / Sedang",
        "bg-amber-50 text-amber-700 border-amber-200",
        false,
      ] as const;
  }
  return [
    "Tinggi (Hiperglikemia)",
    "bg-red-50 text-red-700 border-red-200",
    value >= 300,
  ] as const;
}
function imtStatus(value: number | null) {
  if (!value) return null;
  if (value < 18.5)
    return [
      "Berat Badan Kurang",
      "bg-amber-50 text-amber-700 border-amber-200",
    ];
  if (value < 23)
    return ["Normal (Ideal)", "bg-green-50 text-green-700 border-green-200"];
  if (value < 25)
    return [
      "Berisiko / Berlebih",
      "bg-amber-50 text-amber-700 border-amber-200",
    ];
  return [
    value < 30 ? "Obesitas I" : "Obesitas II",
    "bg-red-50 text-red-700 border-red-200",
  ];
}

function Logo() {
  return (
    <img
      src="/Lambang_Kabupaten_Gresik.webp"
      alt="Lambang Kabupaten Gresik"
      className="h-14 w-14 shrink-0 rounded-[14px] border border-white/35 bg-white object-contain p-1 shadow"
    />
  );
}
function Pill({
  children,
  className = "bg-slate-100 text-slate-600 border-slate-300",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-1 text-xs font-bold ${className}`}
    >
      {children}
    </span>
  );
}
function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "soft" | "danger";
}) {
  const colors = {
    primary: "bg-teal-700 text-white hover:bg-teal-800",
    outline: "border border-teal-700 bg-white text-teal-700 hover:bg-teal-50",
    soft: "border border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100",
    danger: "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition active:scale-95 ${colors[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mb-5 rounded-[14px] border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,.05)] ${className}`}
    >
      {children}
    </div>
  );
}
function Head({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-teal-800">
          {title}
        </h2>
        {sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}
      </div>
      {children}
    </div>
  );
}
function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="mb-4 block text-sm font-semibold text-slate-700">
      {label}
      <input
        {...props}
        className="mt-1.5 w-full rounded-[10px] border-[1.5px] border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
      />
    </label>
  );
}
function Select({
  label,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="mb-4 block text-sm font-semibold text-slate-700">
      {label}
      <select
        {...props}
        className="mt-1.5 w-full rounded-[10px] border-[1.5px] border-slate-300 bg-white px-3.5 py-2.5 font-normal text-slate-800 outline-none focus:border-teal-700"
      >
        {children}
      </select>
    </label>
  );
}
function Status({ value }: { value: any }) {
  return value ? <Pill className={value[1]}>{value[0]}</Pill> : null;
}

export default function Home() {
  const [ready, setReady] = useState(false),
    [tab, setTab] = useState<Tab>("screening"),
    [auth, setAuth] = useState<{ phone: string } | null>(null),
    [patient, setPatient] = useState<Patient | null>(null),
    [editing, setEditing] = useState(false);
  const [screening, setScreening] = useState<Screening | null>(null),
    [metrics, setMetrics] = useState<Metric[]>([]),
    [meds, setMeds] = useState<Med[]>([]),
    [logs, setLogs] = useState<Logs>({}),
    [controls, setControls] = useState<Control[]>([]),
    [habits, setHabits] = useState<Habits>({});
  useEffect(() => {
    setAuth(load(KEYS.auth, null));
    setPatient(load(KEYS.patient, null));
    setScreening(load(KEYS.screening, null));
    setMetrics(load(KEYS.metrics, []));
    setMeds(load(KEYS.meds, []));
    setLogs(load(KEYS.logs, {}));
    setControls(load(KEYS.controls, []));
    setHabits(load(KEYS.habits, {}));
    setReady(true);
  }, []);
  const update = (
    key: string,
    value: unknown,
    setter: (value: any) => void,
  ) => {
    save(key, value);
    setter(value);
  };
  const go = (next: Tab) => {
    setTab(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (!ready) return null;
  const due = meds.filter(
    (m) =>
      !logs[today()]?.[m.id] &&
      new Date().getHours() * 60 + new Date().getMinutes() >=
        Number(m.time.slice(0, 2)) * 60 + Number(m.time.slice(3)) - 30,
  ).length;
  const logout = () => {
    if (
      confirm(
        "Keluar dari akun saat ini? Data pemantauan Anda tetap tersimpan di perangkat ini.",
      )
    ) {
      localStorage.removeItem(KEYS.auth);
      setAuth(null);
      setPatient(null);
    }
  };
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800">
      <header className="bg-gradient-to-br from-teal-700 to-teal-900 px-4 py-[18px] text-white shadow-lg">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Logo />
            <div>
              <h1 className="text-[1.45rem] font-bold leading-tight">
                Ben-SIP PKM Benjeng
              </h1>
              <p className="font-semibold text-teal-100">
                Benjeng Sehat, Informatif, Produktif
              </p>
              <p className="text-sm font-semibold">
                UPT Puskesmas Benjeng, Kabupaten Gresik
              </p>
              <p className="text-xs opacity-85">
                Sistem Pemantauan Mandiri Diabetes Melitus &amp; Hipertensi
              </p>
            </div>
          </div>
          {patient && auth && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/30 bg-white/15 px-3.5 py-2.5 text-sm">
              <div>
                <strong>
                  {patient.nama} ({auth.phone})
                </strong>
                <br />
                <small>
                  {patient.usia} thn | {patient.jk} | {patient.pekerjaan} | Dsn.{" "}
                  {patient.dusun}, {patient.desa}
                </small>
              </div>
              <Button
                className="!bg-white !px-3 !py-1.5 !text-xs !text-teal-800"
                onClick={() => setEditing(true)}
              >
                Ubah Data
              </Button>
              <Button
                variant="outline"
                className="!border-white/50 !bg-white/20 !px-3 !py-1.5 !text-xs !text-white"
                onClick={logout}
              >
                Keluar
              </Button>
            </div>
          )}
        </div>
      </header>
      {!auth ? (
        <Auth
          onVerified={(p) => {
            update(KEYS.auth, { phone: p }, setAuth);
          }}
        />
      ) : !patient || editing ? (
        <Identity
          auth={auth}
          initial={patient}
          onSubmit={(p) => {
            update(KEYS.patient, p, setPatient);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-[1040px] gap-2 overflow-x-auto px-4 py-3">
              {(
                [
                  ["screening", "✓", "Screening Singkat"],
                  ["pantau", "↗", "Pantau Angkaku"],
                  ["obat", "◒", "Obatku"],
                  ["kontrol", "□", "Kontrolku"],
                  ["gayahidup", "♢", "Gaya Hidupku"],
                  ["mitos", "?", "Mitos dan Fakta"],
                ] as const
              ).map(([id, icon, label]) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className={`flex shrink-0 items-center gap-2 rounded-[10px] border px-3.5 py-2.5 text-sm font-semibold ${tab === id ? "border-teal-700 bg-teal-700 text-white shadow" : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"}`}
                >
                  {icon} {label}
                  {id === "obat" && due > 0 && (
                    <Pill className="!border-red-600 !bg-red-600 !px-2 !py-0.5 !text-white">
                      {due}
                    </Pill>
                  )}
                </button>
              ))}
            </div>
          </nav>
          <main className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-5">
            {tab === "screening" && (
              <ScreeningView
                value={screening}
                onSave={(v) => update(KEYS.screening, v, setScreening)}
                go={go}
              />
            )}{" "}
            {tab === "pantau" && (
              <MetricsView
                metrics={metrics}
                patient={patient}
                onSave={(v) => update(KEYS.metrics, v, setMetrics)}
                onDelete={(id) =>
                  update(
                    KEYS.metrics,
                    metrics.filter((m) => m.id !== id),
                    setMetrics,
                  )
                }
                go={go}
              />
            )}{" "}
            {tab === "obat" && (
              <MedsView
                meds={meds}
                logs={logs}
                onMeds={(v) => update(KEYS.meds, v, setMeds)}
                onLogs={(v) => update(KEYS.logs, v, setLogs)}
              />
            )}{" "}
            {tab === "kontrol" && (
              <ControlsView
                controls={controls}
                onSave={(v) => update(KEYS.controls, v, setControls)}
              />
            )}{" "}
            {tab === "gayahidup" && (
              <Lifestyle
                patient={patient}
                screening={screening}
                metrics={metrics}
                habits={habits}
                setHabits={(v) => update(KEYS.habits, v, setHabits)}
                go={go}
              />
            )}{" "}
            {tab === "mitos" && <Myths />}
          </main>
        </>
      )}
    </div>
  );
}

function Auth({ onVerified }: { onVerified: (phone: string) => void }) {
  const [phone, setPhone] = useState(""),
    [pending, setPending] = useState(""),
    [code, setCode] = useState(""),
    [error, setError] = useState("");
  return (
    <section className="mx-auto w-full max-w-[500px] flex-1 px-4 py-8">
      <Card>
        <div className="mb-5 text-center">
          <Logo />
          <h2 className="mt-3 text-xl font-bold text-teal-800">
            Masuk ke Ben-SIP
          </h2>
          <p className="text-sm text-slate-500">
            Verifikasi nomor handphone Anda untuk mengakses layanan pemantauan
            DM &amp; Hipertensi.
          </p>
        </div>
        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
            {error}
          </div>
        )}
        {!pending ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const p = phone.replace(/\D/g, "");
              if (
                p.length < 10 ||
                p.length > 15 ||
                (!p.startsWith("08") && !p.startsWith("628"))
              )
                return setError(
                  "Mohon masukkan nomor handphone Indonesia yang valid (diawali 08 atau 628, minimal 10 digit).",
                );
              setError("");
              setCode(String(Math.floor(100000 + Math.random() * 900000)));
              setPending(p);
            }}
          >
            <Field
              label="Nomor Handphone (Aktif / WhatsApp) *"
              type="tel"
              placeholder="Contoh: 081234567890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Button className="w-full">Kirim Kode Verifikasi</Button>
          </form>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem("otp");
              if (input instanceof HTMLInputElement && input.value !== code)
                return setError(
                  "Kode verifikasi tidak sesuai. Silakan periksa kembali kode 6 digit di atas.",
                );
              onVerified(pending);
            }}
          >
            <div className="mb-4 rounded-lg border border-dashed border-teal-700 bg-teal-50 p-3 text-center text-sm text-teal-800">
              Kode verifikasi dikirim ke <strong>{pending}</strong>
              <div className="my-1 text-2xl font-extrabold tracking-[6px] text-teal-700">
                {code}
              </div>
              Masukkan 6 digit kode di atas.
            </div>
            <Field
              label="Masukkan Kode Verifikasi (6 Digit) *"
              name="otp"
              inputMode="numeric"
              maxLength={6}
              required
            />
            <div className="flex gap-2.5">
              <Button className="flex-1">Verifikasi &amp; Masuk</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setPending("")}
              >
                Ganti Nomor
              </Button>
            </div>
          </form>
        )}
      </Card>
    </section>
  );
}
function Identity({
  auth,
  initial,
  onSubmit,
  onCancel,
}: {
  auth: { phone: string };
  initial: Patient | null;
  onSubmit: (p: Patient) => void;
  onCancel: () => void;
}) {
  const [p, setP] = useState<Patient>(
    initial || {
      nama: "",
      usia: "",
      jk: "",
      pekerjaan: "",
      jalan: "",
      desa: "",
      dusun: "",
    },
  );
  const change = (key: keyof Patient, value: string) =>
    setP({ ...p, [key]: value });
  return (
    <section className="mx-auto w-full max-w-[660px] flex-1 px-4 py-7">
      <Card>
        <Head
          title="Identitas Pasien"
          sub={`Nomor HP terverifikasi: ${auth.phone}. Silakan lengkapi data diri Anda sebelum memulai pemantauan.`}
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(p);
          }}
        >
          <Field
            label="Nama Lengkap *"
            value={p.nama}
            onChange={(e) => change("nama", e.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Usia (Tahun) *"
              type="number"
              value={p.usia}
              onChange={(e) => change("usia", e.target.value)}
              required
            />
            <Select
              label="Jenis Kelamin *"
              value={p.jk}
              onChange={(e) => change("jk", e.target.value)}
              required
            >
              <option value="">-- Pilih Jenis Kelamin --</option>
              <option>Laki-laki</option>
              <option>Perempuan</option>
            </Select>
          </div>
          <Field
            label="Pekerjaan *"
            value={p.pekerjaan}
            onChange={(e) => change("pekerjaan", e.target.value)}
            required
          />
          <Field
            label="Alamat Jalan / Gang / RT-RW *"
            value={p.jalan}
            onChange={(e) => change("jalan", e.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Desa *"
              value={p.desa}
              onChange={(e) => change("desa", e.target.value)}
              required
            >
              <option value="">-- Pilih Desa --</option>
              {DESA.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </Select>
            <Select
              label="Dusun *"
              value={p.dusun}
              onChange={(e) => change("dusun", e.target.value)}
              required
            >
              <option value="">-- Pilih Dusun --</option>
              {DUSUN.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </Select>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button className="flex-1">Simpan &amp; Lanjutkan</Button>
            {initial && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Batal
              </Button>
            )}
          </div>
        </form>
      </Card>
    </section>
  );
}
function ScreeningView({
  value,
  onSave,
  go,
}: {
  value: Screening | null;
  onSave: (v: Screening) => void;
  go: (tab: Tab) => void;
}) {
  const [answers, setAnswers] = useState<Screening>(value || {});
  return (
    <Card>
      <Head
        title="Screening Singkat"
        sub="Jawab 7 pertanyaan berikut untuk membantu menghitung faktor risiko DM dan Hipertensi Anda di menu Gaya Hidupku."
      >
        {value && (
          <Pill className="border-green-200 bg-green-50 text-green-700">
            Sudah Diisi
          </Pill>
        )}
      </Head>
      {value && (
        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 p-3.5 text-sm text-green-700">
          <strong>Data Screening Tersimpan.</strong> Silakan lanjutkan ke
          halaman <strong>Pantau Angkaku</strong>.
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ ...answers, updatedAt: new Date().toISOString() });
        }}
      >
        {QUESTIONS.map(([id, question, options], index) => (
          <div
            key={id}
            className="mb-3.5 rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="mb-2.5 font-semibold">
              {index + 1}. {question}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {options.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border-[1.5px] border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <input
                    type="radio"
                    name={id}
                    value={option}
                    checked={answers[id] === option}
                    onChange={() => setAnswers({ ...answers, [id]: option })}
                    required
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-2.5">
          <Button>Simpan Data Screening</Button>
          <Button type="button" variant="outline" onClick={() => go("pantau")}>
            Lanjut ke Pantau Angkaku
          </Button>
        </div>
      </form>
    </Card>
  );
}

function MetricsView({
  metrics,
  patient,
  onSave,
  onDelete,
  go,
}: {
  metrics: Metric[];
  patient: Patient;
  onSave: (v: Metric[]) => void;
  onDelete: (id: number) => void;
  go: (tab: Tab) => void;
}) {
  const [form, setForm] = useState({
    date: nowLocal(),
    sys: "",
    dia: "",
    bg: "",
    bgType: "GDP",
    bb: "",
    tb: "",
    lp: "",
    note: "",
  });
  const n = (x: string) => (x ? Number(x) : null);
  const latest = (key: keyof Metric) =>
    metrics.find((m) => m[key] !== null && m[key] !== undefined);
  const l = latest("sys"),
    g = latest("bg"),
    i = latest("imt"),
    p = latest("lp");
  const live =
    form.bb && form.tb
      ? Math.round((Number(form.bb) / (Number(form.tb) / 100) ** 2) * 10) / 10
      : null;
  const set = (key: string, value: string) =>
    setForm({ ...form, [key]: value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const sys = n(form.sys),
      dia = n(form.dia),
      bg = n(form.bg),
      bb = n(form.bb),
      tb = n(form.tb),
      lp = n(form.lp);
    if (!sys && !dia && !bg && !bb && !tb && !lp)
      return alert("Mohon isi minimal satu hasil pemeriksaan.");
    if ((sys && !dia) || (!sys && dia))
      return alert("Mohon lengkapi angka Sistolik dan Diastolik.");
    if ((bb && !tb) || (!bb && tb))
      return alert("Mohon lengkapi Berat Badan dan Tinggi Badan.");
    const item: Metric = {
      id: Date.now(),
      date: form.date,
      sys,
      dia,
      bg,
      bgType: form.bgType,
      bb,
      tb,
      imt: live,
      lp,
      note: form.note,
    };
    onSave(
      [item, ...metrics].sort((a, b) => +new Date(b.date) - +new Date(a.date)),
    );
    setForm({
      ...form,
      date: nowLocal(),
      sys: "",
      dia: "",
      bg: "",
      bb: "",
      tb: "",
      lp: "",
      note: "",
    });
  };
  return (
    <>
      <Card>
        <Head
          title="Pantau Angkaku"
          sub="Catat hasil pemeriksaan Tekanan Darah, Gula Darah, Berat Badan, Tinggi Badan, IMT, dan Lingkar Perut Anda."
        >
          <Button
            variant="outline"
            className="no-print"
            onClick={() => window.print()}
          >
            Cetak Laporan
          </Button>
        </Head>
        <div className="mb-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "Tekanan Darah",
              l ? `${l.sys} / ${l.dia} mmHg` : "- / - mmHg",
              l && bp(l.sys, l.dia),
            ],
            [
              "Gula Darah",
              g ? `${g.bg} mg/dL (${g.bgType})` : "- mg/dL",
              g && sugar(g.bg, g.bgType),
            ],
            [
              "Indeks Massa Tubuh",
              i ? `${i.imt} kg/m²` : "- kg/m²",
              i && imtStatus(i.imt),
            ],
            ["Lingkar Perut", p ? `${p.lp} cm` : "- cm", p && null],
          ].map(([label, text, status]) => (
            <div
              key={String(label)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {label}
              </div>
              <div className="my-1.5 text-xl font-extrabold">{text}</div>
              <Status value={status as any} />
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="border-t border-slate-200 pt-5">
          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Tanggal & Jam Cek"
              type="datetime-local"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              required
            />
            <Field
              label="Tekanan Darah Sistolik (Atas)"
              type="number"
              value={form.sys}
              onChange={(e) => set("sys", e.target.value)}
            />
            <Field
              label="Tekanan Darah Diastolik (Bawah)"
              type="number"
              value={form.dia}
              onChange={(e) => set("dia", e.target.value)}
            />
            <Field
              label="Kadar Gula Darah (mg/dL)"
              type="number"
              value={form.bg}
              onChange={(e) => set("bg", e.target.value)}
            />
            <Select
              label="Jenis Pemeriksaan Gula Darah"
              value={form.bgType}
              onChange={(e) => set("bgType", e.target.value)}
            >
              <option value="GDP">Gula Darah Puasa</option>
              <option value="GDS">Gula Darah Sewaktu</option>
              <option value="GD2PP">Gula Darah 2 Jam Setelah Makan</option>
            </Select>
            <Field
              label="Lingkar Perut (cm)"
              type="number"
              value={form.lp}
              onChange={(e) => set("lp", e.target.value)}
            />
            <Field
              label="Berat Badan (kg)"
              type="number"
              value={form.bb}
              onChange={(e) => set("bb", e.target.value)}
            />
            <Field
              label="Tinggi Badan (cm)"
              type="number"
              value={form.tb}
              onChange={(e) => set("tb", e.target.value)}
            />
            <div>
              <Field
                label="Indeks Massa Tubuh / IMT (Otomatis)"
                value={live ? `${live} kg/m²` : ""}
                readOnly
              />
              <p className="-mt-3 text-xs text-slate-500">
                {live ? `Kategori: ${imtStatus(live)?.[0]}` : ""}
              </p>
            </div>
          </div>
          <Field
            label="Catatan (Opsional)"
            value={form.note}
            onChange={(e) => set("note", e.target.value)}
          />
          <div className="flex flex-wrap gap-2.5">
            <Button>Simpan Hasil Pemeriksaan</Button>
            <Button
              type="button"
              variant="soft"
              onClick={() => go("gayahidup")}
            >
              Lanjut ke Gaya Hidupku
            </Button>
          </div>
        </form>
      </Card>
      <Card>
        <h3 className="mb-3.5 text-lg font-bold text-teal-800">
          Riwayat Pemantauan
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase text-slate-500">
                <th className="p-3">Tanggal</th>
                <th className="p-3">Tekanan Darah</th>
                <th className="p-3">Gula Darah</th>
                <th className="p-3">Antropometri</th>
                <th className="p-3">Catatan</th>
                <th className="p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {metrics.length ? (
                metrics.map((m) => (
                  <tr
                    key={m.id}
                    className="border-b border-slate-200 align-top"
                  >
                    <td className="p-3">
                      {new Date(m.date).toLocaleString("id-ID")}
                    </td>
                    <td className="p-3">
                      {m.sys && m.dia ? (
                        <>
                          <strong>
                            {m.sys}/{m.dia}
                          </strong>
                          <br />
                          <Status value={bp(m.sys, m.dia)} />
                        </>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="p-3">
                      {m.bg ? (
                        <>
                          <strong>{m.bg}</strong> mg/dL
                          <br />
                          <Status value={sugar(m.bg, m.bgType)} />
                        </>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="p-3">
                      {m.bb && m.tb && (
                        <>
                          BB: {m.bb} kg, TB: {m.tb} cm
                          <br />
                        </>
                      )}
                      {m.imt && (
                        <>
                          IMT: {m.imt} kg/m²
                          <br />
                          <Status value={imtStatus(m.imt)} />
                        </>
                      )}
                      {m.lp && (
                        <>
                          <br />
                          LP: {m.lp} cm
                        </>
                      )}
                    </td>
                    <td className="p-3">{m.note || "-"}</td>
                    <td className="p-3">
                      <Button
                        variant="danger"
                        onClick={() => {
                          if (confirm("Hapus catatan pemeriksaan ini?"))
                            onDelete(m.id);
                        }}
                      >
                        Hapus
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-slate-500">
                    Belum ada riwayat pemeriksaan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function icsDownload(
  filename: string,
  date: string,
  time: string,
  title: string,
  description: string,
  duration = 15,
  repeat = false,
) {
  const [y, m, d] = date.split("-").map(Number),
    [h, min] = time.split(":").map(Number),
    end = new Date(y, m - 1, d, h, min);
  end.setMinutes(end.getMinutes() + duration);
  const pad = (x: number) => String(x).padStart(2, "0"),
    start = `${y}${pad(m)}${pad(d)}T${pad(h)}${pad(min)}00`,
    finish = `${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
    esc = (x: string) =>
      x.replace(/[\\;,]/g, (x) => `\\${x}`).replace(/\n/g, "\\n");
  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ben-SIP//UPT Puskesmas Benjeng//ID",
    "BEGIN:VEVENT",
    `UID:bensip-${Date.now()}@pkmbenjeng`,
    `DTSTART:${start}`,
    `DTEND:${finish}`,
    ...(repeat ? ["RRULE:FREQ=DAILY"] : []),
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type: "text/calendar" }));
  a.download = filename;
  a.click();
}
function gcal(title: string, date: string, time: string, details: string) {
  const start = date.replaceAll("-", "") + "T" + time.replace(":", "") + "00";
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${start}&details=${encodeURIComponent(details)}&ctz=Asia/Jakarta`;
}
function MedsView({
  meds,
  logs,
  onMeds,
  onLogs,
}: {
  meds: Med[];
  logs: Logs;
  onMeds: (v: Med[]) => void;
  onLogs: (v: Logs) => void;
}) {
  const [f, setF] = useState({
    name: "",
    cat: "Hipertensi (Tensi)",
    dose: "1x1",
    custom: "",
    rule: "Sesudah makan",
    time: "",
  });
  const update = (key: string, value: string) => setF({ ...f, [key]: value });
  const add = (e: FormEvent) => {
    e.preventDefault();
    const dose = f.dose === "Lainnya" ? f.custom : f.dose;
    if (!dose) return alert("Mohon isi dosis obat.");
    onMeds(
      [
        ...meds,
        {
          id: Date.now(),
          name: f.name,
          dose,
          rule: f.rule,
          time: f.time,
          cat: f.cat,
        },
      ].sort((a, b) => a.time.localeCompare(b.time)),
    );
    setF({ ...f, name: "", custom: "", time: "" });
  };
  const log = logs[today()] || {};
  return (
    <>
      <Card>
        <Head
          title="Obatku"
          sub="Atur jadwal minum obat, tandai catatan harian, dan sambungkan ke pengingat atau kalender HP Anda."
        >
          <Button
            variant="outline"
            onClick={() => {
              if (!("Notification" in window))
                return alert("Peramban belum mendukung notifikasi.");
              Notification.requestPermission().then(
                (p) =>
                  p === "granted" &&
                  new Notification("Ben-SIP UPT PKM Benjeng", {
                    body: "Pengingat telah diaktifkan.",
                  }),
              );
            }}
          >
            Aktifkan Pengingat Perangkat
          </Button>
        </Head>
        <div className="mb-4 rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50 to-slate-50 p-3.5 text-sm">
          Gunakan tombol <strong>Simpan ke Kalender HP (.ics)</strong> atau{" "}
          <strong>Google Calendar</strong> pada daftar obat.
        </div>
        <form onSubmit={add} className="border-t border-slate-200 pt-5">
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Nama Obat *"
              value={f.name}
              onChange={(e) => update("name", e.target.value)}
              required
            />
            <Select
              label="Kategori Penyakit"
              value={f.cat}
              onChange={(e) => update("cat", e.target.value)}
            >
              <option>Hipertensi (Tensi)</option>
              <option>Diabetes (Gula)</option>
              <option>Vitamin / Lainnya</option>
            </Select>
            <Select
              label="Dosis / Aturan Pakai *"
              value={f.dose}
              onChange={(e) => update("dose", e.target.value)}
            >
              <option>1x1</option>
              <option>2x1</option>
              <option>3x1</option>
              <option>Lainnya</option>
            </Select>
            {f.dose === "Lainnya" && (
              <Field
                label="Dosis khusus"
                value={f.custom}
                onChange={(e) => update("custom", e.target.value)}
                required
              />
            )}
            <Select
              label="Aturan Minum *"
              value={f.rule}
              onChange={(e) => update("rule", e.target.value)}
            >
              <option>Sebelum makan</option>
              <option>Sesudah makan</option>
              <option>Sebelum tidur</option>
              <option>Setelah tidur</option>
              <option>Pagi hari</option>
              <option>Malam hari</option>
            </Select>
            <Field
              label="Jam Pengingat Minum *"
              type="time"
              value={f.time}
              onChange={(e) => update("time", e.target.value)}
              required
            />
          </div>
          <Button>Tambah Jadwal Obat</Button>
        </form>
      </Card>
      <Card>
        <h3 className="mb-1 text-lg font-bold text-teal-800">
          Catatan Harian Konsumsi Obat (
          {new Date().toLocaleDateString("id-ID", { dateStyle: "long" })})
        </h3>
        <p className="mb-4 text-sm text-slate-500">
          Klik tombol Tandai Sudah Diminum setelah meminum obat.
        </p>
        {meds.length ? (
          meds.map((m) => {
            const taken = log[m.id],
              title = `Minum Obat: ${m.name} (${m.dose})`;
            return (
              <div
                key={m.id}
                className={`mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${taken ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}
              >
                <div>
                  <div className="text-base font-bold">
                    Pukul {m.time} — {m.name}{" "}
                    <Pill className="border-sky-200 bg-sky-100 text-sky-700">
                      {m.cat}
                    </Pill>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold">
                      Dosis: {m.dose}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold">
                      Aturan: {m.rule}
                    </span>
                  </div>
                  {taken && (
                    <div className="mt-1.5 text-xs font-semibold text-green-700">
                      Status: Sudah diminum pukul {taken}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="soft"
                    onClick={() =>
                      icsDownload(
                        `pengingat-obat-${m.id}.ics`,
                        today(),
                        m.time,
                        title,
                        `Kategori: ${m.cat}`,
                        15,
                        true,
                      )
                    }
                  >
                    Kalender HP (.ics)
                  </Button>
                  <a
                    className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700"
                    target="_blank"
                    href={gcal(
                      title,
                      today(),
                      m.time,
                      `Dosis: ${m.dose}\nAturan: ${m.rule}`,
                    )}
                  >
                    Google Calendar
                  </a>
                  <Button
                    variant={taken ? "soft" : "outline"}
                    onClick={() => {
                      const next = { ...logs, [today()]: { ...log } };
                      if (taken) delete next[today()][m.id];
                      else
                        next[today()][m.id] = new Date().toLocaleTimeString(
                          "id-ID",
                          { hour: "2-digit", minute: "2-digit" },
                        );
                      onLogs(next);
                    }}
                  >
                    {taken ? "Batalkan" : "Tandai Sudah Diminum"}
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => onMeds(meds.filter((x) => x.id !== m.id))}
                  >
                    Hapus
                  </Button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="p-3 text-center text-slate-500">
            Belum ada jadwal obat. Tambahkan jadwal obat Anda di atas.
          </p>
        )}
      </Card>
    </>
  );
}

function ControlsView({
  controls,
  onSave,
}: {
  controls: Control[];
  onSave: (v: Control[]) => void;
}) {
  const [f, setF] = useState({
    date: today(),
    time: "08:00",
    place: "UPT PKM Benjeng - Poli PTM / Prolanis",
    note: "",
  });
  const add = (e: FormEvent) => {
    e.preventDefault();
    onSave(
      [...controls, { ...f, id: Date.now(), done: false }].sort((a, b) =>
        a.date.localeCompare(b.date),
      ),
    );
    setF({ ...f, note: "" });
  };
  return (
    <>
      <Card>
        <Head
          title="Kontrolku"
          sub="Jadwal kontrol rutin ke UPT Puskesmas Benjeng dan sambungkan langsung ke kalender atau pengingat HP Anda."
        />
        <form onSubmit={add} className="border-t border-slate-200 pt-5">
          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Tanggal Kontrol *"
              type="date"
              value={f.date}
              onChange={(e) => setF({ ...f, date: e.target.value })}
              required
            />
            <Field
              label="Perkiraan Jam *"
              type="time"
              value={f.time}
              onChange={(e) => setF({ ...f, time: e.target.value })}
              required
            />
            <Field
              label="Poli / Lokasi Kontrol"
              value={f.place}
              onChange={(e) => setF({ ...f, place: e.target.value })}
              required
            />
          </div>
          <Field
            label="Catatan Persiapan (Opsional)"
            value={f.note}
            onChange={(e) => setF({ ...f, note: e.target.value })}
          />
          <Button>Simpan Jadwal Kontrol</Button>
        </form>
      </Card>
      <Card>
        <h3 className="mb-3.5 text-lg font-bold text-teal-800">
          Daftar Jadwal Kontrol Anda
        </h3>
        {controls.length ? (
          controls.map((c) => (
            <div
              key={c.id}
              className={`mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${c.done ? "border-green-200 bg-green-50" : "border-slate-200"}`}
            >
              <div>
                <div className="font-bold">
                  {new Date(c.date + "T00:00:00").toLocaleDateString("id-ID", {
                    dateStyle: "full",
                  })}{" "}
                  • Pukul {c.time}{" "}
                  {c.done ? (
                    <Pill className="border-green-200 bg-green-50 text-green-700">
                      Selesai Kontrol
                    </Pill>
                  ) : (
                    <Pill className="border-amber-200 bg-amber-50 text-amber-700">
                      Terjadwal
                    </Pill>
                  )}
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Lokasi: {c.place}
                </div>
                {c.note && (
                  <div className="text-sm text-slate-500">
                    Catatan: {c.note}
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="soft"
                  onClick={() =>
                    icsDownload(
                      `jadwal-kontrol-${c.date}.ics`,
                      c.date,
                      c.time,
                      `Jadwal Kontrol Kesehatan - ${c.place}`,
                      c.note,
                      60,
                    )
                  }
                >
                  Kalender HP (.ics)
                </Button>
                <a
                  className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700"
                  target="_blank"
                  href={gcal(
                    `Jadwal Kontrol Kesehatan - ${c.place}`,
                    c.date,
                    c.time,
                    c.note,
                  )}
                >
                  Google Calendar
                </a>
                <Button
                  variant={c.done ? "soft" : "outline"}
                  onClick={() =>
                    onSave(
                      controls.map((x) =>
                        x.id === c.id ? { ...x, done: !x.done } : x,
                      ),
                    )
                  }
                >
                  {c.done ? "Batalkan" : "Selesai Kontrol"}
                </Button>
                <Button
                  variant="danger"
                  onClick={() => onSave(controls.filter((x) => x.id !== c.id))}
                >
                  Hapus
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-slate-500">
            Belum ada jadwal kontrol terjadwal.
          </p>
        )}
      </Card>
    </>
  );
}

function Lifestyle({
  patient,
  screening,
  metrics,
  habits,
  setHabits,
  go,
}: {
  patient: Patient;
  screening: Screening | null;
  metrics: Metric[];
  habits: Habits;
  setHabits: (v: Habits) => void;
  go: (tab: Tab) => void;
}) {
  const latest = (key: keyof Metric) =>
    metrics.find((m) => m[key] !== null && m[key] !== undefined);
  const bmi = latest("imt")?.imt,
    waist = latest("lp")?.lp,
    sys = latest("sys")?.sys,
    dia = latest("sys")?.dia;
  const complete = Boolean(screening && bmi && waist && sys && dia);
  let dmScore = 0;
  if (screening && bmi && waist) {
    const age = Number(patient.usia);
    dmScore += age >= 45 ? (age >= 65 ? 4 : age >= 55 ? 3 : 2) : 0;
    dmScore += bmi >= 30 ? 3 : bmi >= 25 ? 1 : 0;
    dmScore +=
      patient.jk === "Perempuan"
        ? waist >= 88
          ? 4
          : waist >= 80
            ? 3
            : 0
        : waist >= 102
          ? 4
          : waist >= 94
            ? 3
            : 0;
    dmScore += screening.q_aktivitas === "Tidak" ? 2 : 0;
    dmScore += screening.q_sayur === "Tidak" ? 1 : 0;
    dmScore += screening.q_obat_ht === "Ya" ? 2 : 0;
    dmScore += screening.q_gula_tinggi === "Ya" ? 5 : 0;
    dmScore +=
      screening.q_dm_keluarga === "Keluarga inti"
        ? 5
        : screening.q_dm_keluarga === "Keluarga lain"
          ? 3
          : 0;
  }
  const day = today(),
    checked = habits[day] || {};
  return (
    <>
      <Card>
        <Head
          title="Evaluasi Faktor Risiko DM & Hipertensi"
          sub="Penilaian risiko dihitung otomatis berdasarkan data Identitas, Screening Singkat, dan Pantau Angkaku."
        />
        {!complete && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-800">
            Data belum lengkap untuk kalkulasi penuh. Lengkapi Screening Singkat
            serta IMT, Lingkar Perut, dan Tekanan Darah di Pantau Angkaku.
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-bold uppercase text-slate-500">
              Faktor Risiko DM (FINDRISC)
            </div>
            <div className="my-2 text-2xl font-extrabold">
              {complete ? `${dmScore} / 26 poin` : "- / 26"}
            </div>
            <Pill
              className={
                dmScore >= 15
                  ? "border-red-200 bg-red-50 text-red-700"
                  : dmScore >= 7
                    ? "border-amber-200 bg-amber-50 text-amber-700"
                    : "border-green-200 bg-green-50 text-green-700"
              }
            >
              {complete
                ? `Risiko ${dmScore >= 15 ? "Berat" : dmScore >= 7 ? "Sedang" : "Ringan"}`
                : "Data Belum Lengkap"}
            </Pill>
            <div className="mt-4 rounded-lg border-l-4 border-teal-700 bg-white p-3 text-sm">
              Lengkapi data dan pertahankan pola makan sehat, aktivitas fisik
              minimal 150 menit/minggu, serta evaluasi faktor risiko secara
              berkala.
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-bold uppercase text-slate-500">
              Faktor Risiko HT (Framingham)
            </div>
            <div className="my-2 text-2xl font-extrabold">
              {complete
                ? `${sys! >= 140 || dia! >= 90 ? "Risiko tinggi" : "Risiko terpantau"}`
                : "- %"}
            </div>
            <div className="rounded-lg border-l-4 border-teal-700 bg-white p-3 text-sm">
              Batasi garam maksimal 5 gram per hari, olahraga teratur, dan
              lakukan pemeriksaan tekanan darah berkala.
            </div>
          </div>
        </div>
      </Card>
      <Card>
        <Head
          title="Panduan Edukasi Gaya Hidupku"
          sub="Panduan praktis mengatur pola makan, aktivitas fisik, dan kebiasaan sehat setiap hari."
        />
        <div className="space-y-4">
          <Education
            title="Mengatur Pola Makan"
            items={[
              "Prinsip 3J (Tepat Jadwal, Jenis, dan Jumlah) untuk diabetes.",
              "Batasi garam maksimal 5 gram (1 sendok teh) per hari.",
              "Setengah piring berisi sayur dan buah, seperempat lauk, dan seperempat makanan pokok.",
            ]}
          />
          <Education
            title="Aktivitas Fisik Teratur"
            items={[
              "Lakukan olahraga intensitas sedang minimal 150 menit per minggu.",
              "Pilih jalan santai, senam Prolanis, bersepeda, atau berkebun.",
              "Gunakan alas kaki nyaman dan jangan berolahraga saat tekanan darah sangat tinggi.",
            ]}
          />
          <Education
            title="Terapkan Perilaku CERDIK"
            items={[
              "Cek kesehatan secara rutin.",
              "Enyahkan asap rokok.",
              "Rajin aktivitas fisik.",
              "Diet seimbang rendah gula, garam, dan lemak jenuh.",
              "Istirahat cukup dan kelola stres.",
            ]}
          />
        </div>
      </Card>
      <Card>
        <h3 className="mb-1 text-lg font-bold text-teal-800">
          Target Gaya Hidup Sehat Hari Ini
        </h3>
        <p className="mb-4 text-sm text-slate-500">
          Centang kebiasaan baik yang sudah Anda lakukan hari ini:
        </p>
        {HABITS.map((habit, i) => (
          <label
            key={habit}
            className="mb-2 flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
          >
            <input
              type="checkbox"
              className="h-5 w-5 accent-teal-700"
              checked={Boolean(checked[`h${i}`])}
              onChange={() =>
                setHabits({
                  ...habits,
                  [day]: { ...checked, [`h${i}`]: !checked[`h${i}`] },
                })
              }
            />
            {habit}
          </label>
        ))}
        <Button
          type="button"
          variant="outline"
          className="mt-3"
          onClick={() => go("mitos")}
        >
          Lanjut ke Mitos dan Fakta
        </Button>
      </Card>
    </>
  );
}
function Education({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-slate-200 border-l-4 border-l-teal-700 bg-slate-50 p-5">
      <h4 className="mb-3 border-b border-slate-200 pb-2 text-lg font-bold text-teal-800">
        {title}
      </h4>
      <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
function Myths() {
  const [filter, setFilter] = useState("ALL");
  const list = filter === "ALL" ? MYTHS : MYTHS.filter((x) => x[0] === filter);
  return (
    <Card>
      <Head
        title="Mitos dan Fakta Seputar DM & Hipertensi"
        sub="Jangan mudah percaya kabar yang belum tentu benar. Kenali fakta medisnya di sini."
      />
      <div className="mb-5 flex flex-wrap gap-2">
        <Button
          variant={filter === "ALL" ? "primary" : "outline"}
          onClick={() => setFilter("ALL")}
        >
          Semua
        </Button>
        <Button
          variant={filter === "DM" ? "primary" : "outline"}
          onClick={() => setFilter("DM")}
        >
          Diabetes Melitus (DM)
        </Button>
        <Button
          variant={filter === "HT" ? "primary" : "outline"}
          onClick={() => setFilter("HT")}
        >
          Hipertensi (HT)
        </Button>
      </div>
      {list.map(([cat, myth, fact]) => (
        <div
          key={myth}
          className="mb-4 rounded-xl border border-slate-200 border-l-4 border-l-teal-700 bg-white p-5"
        >
          <Pill className="border-red-200 bg-red-50 text-red-700">MITOS</Pill>
          <Pill className="ml-1.5 border-sky-200 bg-sky-100 text-sky-700">
            {cat === "DM" ? "Diabetes Melitus" : "Hipertensi"}
          </Pill>
          <p className="my-3 text-lg font-bold">“{myth}”</p>
          <Pill className="border-green-200 bg-green-50 text-green-700">
            FAKTA MEDIS
          </Pill>
          <p className="mt-2 leading-relaxed text-slate-700">{fact}</p>
        </div>
      ))}
    </Card>
  );
}
