import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const monitoringHistory = [
  {
    date: "12 Juni 2025",
    bloodPressure: "128/82 mmHg",
    bloodSugar: "118 mg/dL",
    anthropometry: "BB 68 kg · IMT 24,9",
    note: "Kondisi cukup baik",
  },
  {
    date: "5 Juni 2025",
    bloodPressure: "135/88 mmHg",
    bloodSugar: "124 mg/dL",
    anthropometry: "BB 68,5 kg · IMT 25,1",
    note: "Kurangi makanan asin",
  },
] as const;

export function MonitoringHistoryCard() {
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
              {monitoringHistory.map((item) => (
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

        {/* Tampilan card untuk mobile */}
        <div className="space-y-3 md:hidden">
          {monitoringHistory.map((item) => (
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
