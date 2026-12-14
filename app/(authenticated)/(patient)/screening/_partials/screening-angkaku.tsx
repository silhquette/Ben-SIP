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
import ScreeningLastSync, {
  type SyncStatus,
} from "../_components/screening-last-sync";

export type AngkakuForm = {
  date: string;
  sys: string;
  dia: string;
  bg: string;
  bgType: "GDP" | "GDS" | "GD2PP";
  lp: string;
  bb: string;
  tb: string;
  note: string;
};

export type AngkakuRecord = AngkakuForm & {
  imt: number | null;
  savedAt: string;
};

type StatusTone = "default" | "secondary" | "destructive" | "outline";
type StatusValue = [label: string, tone: StatusTone] | null;

type AngkakuProps = {
  onBack: () => void;
};

export const EMPTY_ANGKAKU_FORM: AngkakuForm = {
  date: "",
  sys: "",
  dia: "",
  bg: "",
  bgType: "GDP",
  lp: "",
  bb: "",
  tb: "",
  note: "",
};

const STORAGE_KEY = "benSip_angkaku_v2";
const AUTOSAVE_DELAY = 1000;

function loadAngkaku(): AngkakuRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AngkakuRecord) : null;
  } catch {
    return null;
  }
}

function dateFromValue(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formFromRecord(record: AngkakuRecord | null): AngkakuForm {
  if (!record) return EMPTY_ANGKAKU_FORM;

  return {
    date: record.date,
    sys: record.sys,
    dia: record.dia,
    bg: record.bg,
    bgType: record.bgType,
    lp: record.lp,
    bb: record.bb,
    tb: record.tb,
    note: record.note,
  };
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

function sugarStatus(value: number, type: AngkakuForm["bgType"]): StatusValue {
  if (type === "GDP") {
    if (value >= 126) return ["Tinggi", "destructive"];
    if (value >= 100) return ["Prediabetes", "secondary"];
    if (value >= 70) return ["Normal", "default"];
    return ["Rendah", "outline"];
  }

  if (type === "GD2PP") {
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
  // Ambang sementara memakai klasifikasi dewasa Asia-Pasifik.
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

export default function Angkaku({ onBack }: AngkakuProps) {
  const router = useRouter();
  const [form, setForm] = React.useState<AngkakuForm>(EMPTY_ANGKAKU_FORM);
  const [ready, setReady] = React.useState(false);
  const [hasPendingChanges, setHasPendingChanges] = React.useState(false);
  const [syncStatus, setSyncStatus] = React.useState<SyncStatus>("idle");
  const [lastSyncedAt, setLastSyncedAt] = React.useState<Date | null>(null);

  React.useEffect(() => {
    const current = loadAngkaku();
    setForm(formFromRecord(current));
    setLastSyncedAt(dateFromValue(current?.savedAt));
    setSyncStatus(current ? "synced" : "idle");
    setReady(true);
  }, []);

  const sys = numberValue(form.sys);
  const dia = numberValue(form.dia);
  const bg = numberValue(form.bg);
  const bb = numberValue(form.bb);
  const tb = numberValue(form.tb);
  const imt =
    bb !== null && tb !== null && tb > 0 ? bb / (tb / 100) ** 2 : null;

  React.useEffect(() => {
    if (!ready || !hasPendingChanges) return;

    setSyncStatus("syncing");
    const timeout = window.setTimeout(() => {
      const next: AngkakuRecord = {
        ...form,
        imt,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setLastSyncedAt(dateFromValue(next.savedAt));
      setHasPendingChanges(false);
      setSyncStatus("synced");
    }, AUTOSAVE_DELAY);

    return () => window.clearTimeout(timeout);
  }, [form, hasPendingChanges, imt, ready]);

  function set<K extends keyof AngkakuForm>(key: K, value: AngkakuForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setHasPendingChanges(true);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const next: AngkakuRecord = {
      ...form,
      imt,
      savedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setLastSyncedAt(dateFromValue(next.savedAt));
    setHasPendingChanges(false);
    setSyncStatus("synced");
    router.push("/home");
  }

  if (!ready) return null;

  return (
    <Card>
      <CardHeader className="gap-5">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <div className="flex flex-1 gap-2" aria-label="Langkah 2 dari 2">
            <span className="h-1.5 flex-1 rounded-full bg-teal-600" />
            <span className="h-1.5 flex-1 rounded-full bg-teal-600" />
          </div>
          <span className="shrink-0">2 dari 2 langkah</span>
        </div>

        <div className="space-y-2">
          <CardTitle className="flex items-center gap-3 text-xl text-teal-700 sm:text-2xl">
            <span className="rounded-md bg-teal-600 p-1.5 text-white">
              <ClipboardList aria-hidden="true" className="size-5" />
            </span>
            <span>Pantau Angkaku</span>
          </CardTitle>
          <CardDescription className="max-w-2xl text-base leading-relaxed">
            Catat hasil pemeriksaan Tekanan Darah, Gula Darah, Berat Badan,
            Tinggi Badan, IMT, dan Lingkar Perut Anda.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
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
              bg !== null ? `${bg} mg/dL (${form.bgType})` : "- mg/dL",
              bg !== null ? sugarStatus(bg, form.bgType) : null,
            ],
            [
              "Indeks Massa Tubuh",
              imt !== null ? `${formatImt(imt)} kg/m²` : "- kg/m²",
              imt !== null ? imtStatus(imt) : null,
            ],
            ["Lingkar Perut", form.lp ? `${form.lp} cm` : "- cm", null],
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
                  value={form.date}
                  onChange={(event) => set("date", event.target.value)}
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
                  value={form.sys}
                  onChange={(event) => set("sys", event.target.value)}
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
                  value={form.dia}
                  onChange={(event) => set("dia", event.target.value)}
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
                  value={form.bg}
                  onChange={(event) => set("bg", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Jenis Pemeriksaan Gula Darah</FieldLabel>
                <Select
                  value={form.bgType}
                  onValueChange={(value) =>
                    value && set("bgType", value as AngkakuForm["bgType"])
                  }
                >
                  <SelectTrigger aria-label="Jenis Pemeriksaan Gula Darah">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GDP">Gula Darah Puasa</SelectItem>
                    <SelectItem value="GDS">Gula Darah Sewaktu</SelectItem>
                    <SelectItem value="GD2PP">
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
                  value={form.lp}
                  onChange={(event) => set("lp", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-bb">Berat Badan (kg)</FieldLabel>
                <Input
                  id="angkaku-bb"
                  type="number"
                  min="0"
                  step="0.1"
                  value={form.bb}
                  onChange={(event) => set("bb", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="angkaku-tb">Tinggi Badan (cm)</FieldLabel>
                <Input
                  id="angkaku-tb"
                  type="number"
                  min="0"
                  step="0.1"
                  value={form.tb}
                  onChange={(event) => set("tb", event.target.value)}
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
                value={form.note}
                onChange={(event) => set("note", event.target.value)}
                rows={3}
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
            <Button type="button" variant="outline" onClick={onBack}>
              <ArrowLeft data-icon="inline-start" />
              Kembali ke Screening Singkat
            </Button>
            <Button type="submit" form="angkaku-form">
              <Save data-icon="inline-start" />
              Simpan
            </Button>
          </div>
      </CardFooter>
    </Card>
  );
}
