"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ClipboardList, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { createAngkakuScreeningAction } from "@/app/actions/screening";
import { KEYS } from "@/lib/storage/keys";
import { removeKey } from "@/lib/storage/store";
import ScreeningLastSync, {
  type SyncStatus,
} from "../_components/screening-last-sync";
import {
  BLOOD_SUGAR_TYPE,
  EMPTY_ANGKAKU_FORM,
  formFromRecord,
  loadAngkaku,
  saveAngkaku,
  type AngkakuForm,
  type AngkakuRecord,
} from "../_data/screening-data";

type StatusTone = "default" | "secondary" | "destructive" | "outline";
type StatusValue = [label: string, tone: StatusTone] | null;

type AngkakuProps = {
  onBack?: () => void;
  useStepper?: boolean;
  redirectOnSubmit?: boolean;
  initialData?: Partial<AngkakuForm>;
};

const AUTOSAVE_DELAY = 1000;

function dateFromValue(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function numberValue(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function bloodPressureStatus(sys: number, dia: number): StatusValue {
  if (sys > 180 || dia > 120) return ["Sangat tinggi", "destructive"];
  if (sys >= 140 || dia >= 90) return ["Hipertensi tahap 2", "destructive"];
  if (sys >= 130 || dia >= 80) return ["Hipertensi tahap 1", "secondary"];
  if (sys >= 120 && dia < 80) return ["Meningkat", "outline"];
  if (sys < 120 && dia < 80) return ["Normal", "default"];
  return null;
}

function sugarStatus(value: number, type: AngkakuForm["szBgType"]): StatusValue {
  if (type === BLOOD_SUGAR_TYPE.FASTING) {
    if (value >= 126) return ["Tinggi", "destructive"];
    if (value >= 100) return ["Prediabetes", "secondary"];
    if (value >= 70) return ["Normal", "default"];
    return ["Rendah", "outline"];
  }

  if (type === BLOOD_SUGAR_TYPE.POST_MEAL) {
    if (value >= 200) return ["Tinggi", "destructive"];
    if (value >= 140) return ["Prediabetes", "secondary"];
    return value >= 70 ? ["Normal", "default"] : ["Rendah", "outline"];
  }

  if (value >= 200) return ["Tinggi", "destructive"];
  return value >= 70
    ? ["Dalam batas skrining", "default"]
    : ["Rendah", "outline"];
}

function imtStatus(value: number): StatusValue {
  if (value < 18.5) return ["Berat badan kurang", "outline"];
  if (value < 23) return ["Normal", "default"];
  if (value < 25) return ["Berat badan lebih", "secondary"];
  if (value < 30) return ["Obesitas tingkat I", "destructive"];
  return ["Obesitas tingkat II", "destructive"];
}

function Status({ value, className }: { value: StatusValue, className?: string }) {
  if (!value) return null;
  return <Badge variant={value[1]} className={className}>{value[0]}</Badge>;
}

function formatImt(value: number | null) {
  return value === null ? "" : value.toFixed(1);
}

function currentDateTimeLocal() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
}

export default function Angkaku({
  onBack,
  useStepper = true,
  redirectOnSubmit = true,
  initialData,
}: AngkakuProps) {
  const router = useRouter();
  const [form, setForm] = React.useState<AngkakuForm>(EMPTY_ANGKAKU_FORM);
  const [ready, setReady] = React.useState(false);
  const [hasPendingChanges, setHasPendingChanges] = React.useState(false);
  const [syncStatus, setSyncStatus] = React.useState<SyncStatus>("idle");
  const [lastSyncedAt, setLastSyncedAt] = React.useState<Date | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    const current = loadAngkaku();
    const nextForm = current
      ? formFromRecord(current)
      : {
          ...EMPTY_ANGKAKU_FORM,
          ...initialData,
          dtmDate: currentDateTimeLocal(),
          szNote: "",
        };

    setForm(nextForm);
    setLastSyncedAt(dateFromValue(current?.dtmSavedAt));
    setSyncStatus(current ? "synced" : "idle");
    setReady(true);
  }, [initialData]);

  const sys = numberValue(form.szSys);
  const dia = numberValue(form.szDia);
  const bg = numberValue(form.szBg);
  const bb = numberValue(form.szBb);
  const tb = numberValue(form.szTb);
  const imt =
    bb !== null && tb !== null && tb > 0 ? bb / (tb / 100) ** 2 : null;

  React.useEffect(() => {
    if (!ready || !hasPendingChanges) return;

    setSyncStatus("syncing");
    const timeout = window.setTimeout(() => {
      const next: AngkakuRecord = {
        ...form,
        decImt: imt,
        dtmSavedAt: new Date().toISOString(),
      };
      saveAngkaku(next);
      setLastSyncedAt(dateFromValue(next.dtmSavedAt));
      setHasPendingChanges(false);
      setSyncStatus("synced");
    }, AUTOSAVE_DELAY);

    return () => window.clearTimeout(timeout);
  }, [form, hasPendingChanges, imt, ready]);

  function set<K extends keyof AngkakuForm>(key: K, value: AngkakuForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setHasPendingChanges(true);
    setError(null);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const required: Array<keyof AngkakuForm> = [
      "dtmDate",
      "szSys",
      "szDia",
      "szBg",
      "szLp",
      "szBb",
      "szTb",
    ];
    if (required.some((key) => !form[key].trim())) {
      setError("Lengkapi seluruh data Pantau Angkaku sebelum menyimpan.");
      return;
    }

    const next: AngkakuRecord = {
      ...form,
      decImt: imt,
      dtmSavedAt: new Date().toISOString(),
    };

    saveAngkaku(next);
    setIsSubmitting(true);
    setError(null);
    const result = await createAngkakuScreeningAction(next);
    setIsSubmitting(false);

    if (!result.success) {
      setError(result.message ?? "Data Pantau Angkaku gagal disimpan. Coba lagi.");
      return;
    }

    removeKey(KEYS.screening);
    removeKey(KEYS.angkaku);
    setLastSyncedAt(dateFromValue(next.dtmSavedAt));
    setHasPendingChanges(false);
    setSyncStatus("synced");

    if (redirectOnSubmit) {
      router.push("/lifestyle");
      return;
    }

    setForm(EMPTY_ANGKAKU_FORM);
    setLastSyncedAt(null);
    setSyncStatus("idle");
  }

  if (!ready) return null;

  return (
    <Card>
      <CardHeader className="gap-5">
        {useStepper !== false && (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex flex-1 gap-2" aria-label="Langkah 2 dari 2">
              <span className="h-1.5 flex-1 rounded-full bg-sky-600" />
              <span className="h-1.5 flex-1 rounded-full bg-sky-600" />
            </div>
            <span className="shrink-0">2 dari 2 langkah</span>
          </div>
        )}

        <div className="space-y-2">
          <CardTitle className="flex items-center gap-3 text-xl text-sky-700 sm:text-2xl">
            <span className="rounded-md bg-sky-600 p-1.5 text-white">
              <ClipboardList aria-hidden="true" className="size-5" />
            </span>
            <span>Pantau Angkaku</span>
          </CardTitle>
          <CardDescription className="max-w-2xl text-base leading-snug">
            Catat hasil pemeriksaan Tekanan Darah, Gula Darah, Berat Badan,
            Tinggi Badan, IMT, dan Lingkar Perut Anda.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-5">
            <AlertTitle>{error}</AlertTitle>
          </Alert>
        )}
        <div className="mb-5 grid gap-3.5 grid-cols-2">
          {[
            [
              "Tekanan Darah",
              sys !== null && dia !== null
                ? `${sys} / ${dia} mmHg`
                : "- / - mmHg",
              sys !== null && dia !== null
                ? bloodPressureStatus(sys, dia)
                : null,
            ],
            [
              "Gula Darah",
              bg !== null ? `${bg} mg/dL (${form.szBgType})` : "- mg/dL",
              bg !== null ? sugarStatus(bg, form.szBgType) : null,
            ],
            [
              "Indeks Massa Tubuh",
              imt !== null ? `${formatImt(imt)} kg/m²` : "- kg/m²",
              imt !== null ? imtStatus(imt) : null,
            ],
            ["Lingkar Perut", form.szLp ? `${form.szLp} cm` : "- cm", null],
          ].map(([label, text, status]) => (
            <div
              key={String(label)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex justify-between">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</div>
                <Status className="hidden xl:inline-flex" value={status as StatusValue} />
              </div>
              <div className="mb-1.5 mt-1.5 xl:mt-0 text-xl font-extrabold">{text}</div>
              <Status className="inline-flex xl:hidden" value={status as StatusValue} />
            </div>
          ))}
        </div>

        <form id="angkaku-form" onSubmit={submit} className="border-t border-slate-200 pt-5">
          <FieldGroup className="gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="angkaku-date">
                  Tanggal & Jam Cek
                </FieldLabel>
                <Input
                  id="angkaku-date"
                  type="datetime-local"
                  value={form.dtmDate}
                  onChange={(event) => set("dtmDate", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-sys">
                  Tekanan Darah Sistolik (Atas)
                </FieldLabel>
                <Input
                  id="angkaku-sys"
                  type="number"
                  min="0"
                  value={form.szSys}
                  onChange={(event) => set("szSys", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-dia">
                  Tekanan Darah Diastolik (Bawah)
                </FieldLabel>
                <Input
                  id="angkaku-dia"
                  type="number"
                  min="0"
                  value={form.szDia}
                  onChange={(event) => set("szDia", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-bg">
                  Kadar Gula Darah (mg/dL)
                </FieldLabel>
                <Input
                  id="angkaku-bg"
                  type="number"
                  min="0"
                  value={form.szBg}
                  onChange={(event) => set("szBg", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Jenis Pemeriksaan Gula Darah</FieldLabel>
                <Select
                  value={form.szBgType}
                  onValueChange={(value) =>
                    value && set("szBgType", value as AngkakuForm["szBgType"])
                  }
                >
                  <SelectTrigger aria-label="Jenis Pemeriksaan Gula Darah">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={BLOOD_SUGAR_TYPE.FASTING}>Gula Darah Puasa</SelectItem>
                    <SelectItem value={BLOOD_SUGAR_TYPE.RANDOM}>Gula Darah Sewaktu</SelectItem>
                    <SelectItem value={BLOOD_SUGAR_TYPE.POST_MEAL}>
                      Gula Darah 2 Jam Setelah Makan
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-lp">Lingkar Perut (cm)</FieldLabel>
                <Input
                  id="angkaku-lp"
                  type="number"
                  min="0"
                  value={form.szLp}
                  onChange={(event) => set("szLp", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-bb">Berat Badan (kg)</FieldLabel>
                <Input
                  id="angkaku-bb"
                  type="number"
                  min="0"
                  step="0.1"
                  value={form.szBb}
                  onChange={(event) => set("szBb", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-tb">Tinggi Badan (cm)</FieldLabel>
                <Input
                  id="angkaku-tb"
                  type="number"
                  min="0"
                  step="0.1"
                  value={form.szTb}
                  onChange={(event) => set("szTb", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-imt">
                  Indeks Massa Tubuh / IMT (Otomatis)
                </FieldLabel>
                <Input id="angkaku-imt" value={formatImt(imt)} readOnly />
                <FieldDescription>
                  {imt !== null ? `Kategori: ${imtStatus(imt)?.[0]}` : ""}
                </FieldDescription>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="angkaku-note">Catatan (Opsional)</FieldLabel>
              <Textarea
                id="angkaku-note"
                value={form.szNote}
                onChange={(event) => set("szNote", event.target.value)}
                rows={3}
                placeholder="Sebaiknya diisi tempat pemeriksaan (Posyandu, Prolanis, dsb.)"
              />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-3 border-t bg-muted/20 sm:flex-row sm:items-center sm:justify-between">
        <ScreeningLastSync
          syncStatus={syncStatus}
          lastSyncedAt={lastSyncedAt}
        />
        <div className="flex flex-wrap gap-2.5 items-center">
            {onBack && (
            <Button type="button" variant="outline" onClick={onBack}>
              <ArrowLeft data-icon="inline-start" />
              Kembali ke Screening Singkat
            </Button>
            )}
            <Button type="submit" form="angkaku-form" disabled={isSubmitting}>
              <Save data-icon="inline-start" />
              Simpan
            </Button>
          </div>
      </CardFooter>
    </Card>
  );
}
