import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  SCREENING_TYPES,
  type ScreeningRecord,
} from "@/lib/data/screening-types";
import type {
  MonitoringHistoryItem,
  ScreeningAngkakuAnswer,
} from "../_data/lifestyle-type";

type AnswerValue = string | number | null | undefined;

function text(value: AnswerValue, fallback = "-") {
  return value === undefined || value === null || value === "" ? fallback : String(value);
}

function formatDate(value: AnswerValue) {
  if (!value) return "-";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function isAngkakuScreening(
  screening: ScreeningRecord,
): screening is ScreeningRecord & { jsAnswer: ScreeningAngkakuAnswer } {
  return screening.szScreeningType === SCREENING_TYPES.ANGKAKU;
}

function toHistory(screenings: ScreeningRecord[]): MonitoringHistoryItem[] {
  return screenings
    .filter(isAngkakuScreening)
    .map((screening) => {
      const answer = screening.jsAnswer;
      const date = answer.dtmDate ?? screening.created_at;
      const weight = text(answer.szBb);
      const imt = answer.decImt === null ? "-" : answer.decImt.toFixed(2);

      return {
        id: screening.szScreeningId,
        date: formatDate(date),
        bloodPressure: `${text(answer.szSys)} / ${text(answer.szDia)} mmHg`,
        bloodSugar: `${text(answer.szBg)} mg/dL (${text(answer.szBgType)})`,
        anthropometry: `BB ${weight} kg · IMT ${imt}`,
        note: text(answer.szNote),
      };
    });
}

export function MonitoringHistoryCard({ screenings }: { screenings: ScreeningRecord[] }) {
  const monitoringHistory = toHistory(screenings);

  return (
    <Card>
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="text-lg font-bold text-teal-800">
          Riwayat Pemantauan
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Tampilan tabel untuk tablet dan desktop */}
        <div className="hidden overflow-x-auto rounded-lg border border-slate-200 md:block">
          <table className="w-full min-w-180 text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                <th className="p-3">Tanggal</th>
                <th className="p-3">Tekanan Darah</th>
                <th className="p-3">Gula Darah</th>
                <th className="p-3">Antropometri</th>
                <th className="p-3">Catatan</th>
              </tr>
            </thead>
            <tbody>
              {monitoringHistory.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-muted-foreground">
                    Belum ada riwayat pemantauan.
                  </td>
                </tr>
              ) : monitoringHistory.map((item) => (
                <tr
                  key={`${item.date}-${item.bloodPressure}`}
                  className="border-t border-slate-200 text-slate-600"
                >
                  <td className="p-3 font-medium text-slate-700">{item.date}</td>
                  <td className="p-3">{item.bloodPressure}</td>
                  <td className="p-3">{item.bloodSugar}</td>
                  <td className="p-3">{item.anthropometry}</td>
                  <td className="p-3">{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 md:hidden">
          {monitoringHistory.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-muted-foreground">
              Belum ada riwayat pemantauan.
            </p>
          ) : monitoringHistory.map((item) => (
            <article
              key={`${item.date}-${item.bloodPressure}-mobile`}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <h3 className="text-sm font-bold text-slate-800">{item.date}</h3>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
                  Tercatat
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Tekanan darah</dt>
                  <dd className="mt-0.5 font-semibold text-slate-700">{item.bloodPressure}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Gula darah</dt>
                  <dd className="mt-0.5 font-semibold text-slate-700">{item.bloodSugar}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Antropometri</dt>
                  <dd className="mt-0.5 font-semibold text-slate-700">{item.anthropometry}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs text-slate-500">Catatan</dt>
                  <dd className="mt-0.5 font-semibold text-slate-700">{item.note}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
