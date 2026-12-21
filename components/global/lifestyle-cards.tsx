import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  SCREENING_TYPES,
  type ScreeningRecord,
} from "@/lib/data/screening-types";
import { getLatestScreening, isAngkakuScreening, isSimpleScreening } from "@/lib/domain/screening";
import { calculateFindrisc } from "@/lib/domain/risk-findrisc";
import { getNumberValue } from "@/lib/utils";

type RiskEvaluationCardProps = {
  screenings: ScreeningRecord[];
  profile: {
    iAge: number;
    szSex: string;
  } | null;
};

export function RiskEvaluationCard({
  screenings,
  profile,
}: RiskEvaluationCardProps) {
  const simple = getLatestScreening(screenings, SCREENING_TYPES.SIMPLE);
  const angkaku = getLatestScreening(screenings, SCREENING_TYPES.ANGKAKU);
  const simpleAnswer = isSimpleScreening(simple) ? simple.jsAnswer : undefined;
  const angkakuAnswer = isAngkakuScreening(angkaku) ? angkaku.jsAnswer : undefined;
  const dmRisk = calculateFindrisc({
    age: getNumberValue(profile?.iAge),
    sex: profile?.szSex,
    bmi: getNumberValue(angkakuAnswer?.decImt),
    waist: getNumberValue(angkakuAnswer?.szLp),
    answers: simpleAnswer,
  });
  const sys = getNumberValue(angkakuAnswer?.szSys);
  const dia = getNumberValue(angkakuAnswer?.szDia);
  const hasBloodPressure = sys !== null && dia !== null;

  return (
    <Card>
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="text-lg font-bold text-sky-800">
          Evaluasi Faktor Risiko Diabetes Mellitus &amp; Hipertensi
        </CardTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Penilaian risiko dihitung berdasarkan data Identitas, Screening
          Singkat, dan Pantau Angkaku.
        </p>
      </CardHeader>
      <CardContent>
        {dmRisk.score === null && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm leading-relaxed text-amber-800">
            Data belum lengkap untuk kalkulasi penuh. Lengkapi Identitas,
            Screening Singkat, serta IMT dan Lingkar Perut di Pantau Angkaku.
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Faktor Risiko diabetes mellitus (Findrisc)
            </div>
            <div className="my-2 text-2xl font-extrabold text-slate-800">
              {dmRisk.score === null ? "- / 26" : `${dmRisk.score} / 26 poin`}
            </div>
            <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${dmRisk.className}`}>
              {dmRisk.label}
            </span>
            <div className="mt-4 rounded-lg border-l-4 border-sky-700 bg-white p-3 text-sm leading-relaxed text-slate-600">
              Lengkapi data dan pertahankan pola makan sehat, aktivitas fisik
              minimal 150 menit/minggu, serta evaluasi faktor risiko secara
              berkala.
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Faktor risiko Hipertensi (framingham)
            </div>
            <div className="my-2 text-2xl font-extrabold text-slate-800">
              {hasBloodPressure
                ? sys >= 140 || dia >= 90
                  ? "Risiko tinggi"
                  : "Risiko terpantau"
                : "- %"}
            </div>
            <div className="rounded-lg border-l-4 border-sky-700 bg-white p-3 text-sm leading-relaxed text-slate-600">
              Batasi garam maksimal 5 gram per hari, olahraga teratur, dan
              lakukan pemeriksaan tekanan darah berkala.
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function LifestyleGuideCard() {
  return (
    <Card>
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="text-lg font-bold text-sky-800">
          Panduan Edukasi Gaya Hidupku
        </CardTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Panduan praktis mengatur pola makan, aktivitas fisik, dan kebiasaan
          sehat setiap hari.
        </p>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        <EducationSection
          title="Mengatur Pola Makan"
          items={[
            "Prinsip 3J (Tepat Jadwal, Jenis, dan Jumlah) untuk diabetes.",
            "Batasi garam maksimal 5 gram (1 sendok teh) per hari.",
            "Setengah piring berisi sayur dan buah, seperempat lauk, dan seperempat makanan pokok.",
          ]}
        />
        <EducationSection
          title="Aktivitas Fisik Teratur"
          items={[
            "Lakukan olahraga intensitas sedang minimal 150 menit per minggu.",
            "Pilih jalan santai, senam Prolanis, bersepeda, atau berkebun.",
            "Gunakan alas kaki nyaman dan jangan berolahraga saat tekanan darah sangat tinggi.",
          ]}
        />
        <EducationSection
          title="Terapkan Perilaku CERDIK"
          items={[
            "Cek kesehatan secara rutin.",
            "Enyahkan asap rokok.",
            "Rajin aktivitas fisik.",
            "Diet seimbang rendah gula, garam, dan lemak jenuh.",
            "Istirahat cukup dan kelola stres.",
          ]}
        />
      </CardContent>
    </Card>
  );
}

function EducationSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-xl border border-slate-200 border-l-4 border-l-sky-700 bg-slate-50 p-5">
      <h3 className="mb-3 border-b border-slate-200 pb-2 text-base font-bold text-sky-800">
        {title}
      </h3>
      <ul className="space-y-2 text-sm leading-relaxed text-slate-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-700" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
