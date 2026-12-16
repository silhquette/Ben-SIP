"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
} from "lucide-react";
import { QUESTIONS } from "../_constants/screening-question";
import ScreeningLastSync, {
  type SyncStatus,
} from "../_components/screening-last-sync";
import { Alert, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { createSimpleScreeningAction } from "@/app/actions/screening";
import { KEYS } from "@/lib/storage/keys";
import { removeKey } from "@/lib/storage/store";
import {
  loadScreening,
  saveScreening,
  type Screening,
} from "../_data/screening-data";

const AUTOSAVE_DELAY = 1000;

function dateFromValue(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

type SimpleScreeningProps = {
  onContinue?: () => void;
  useStepper?: boolean;
};

export default function SimpleScreening({ onContinue, useStepper = true }: SimpleScreeningProps) {
  const [answers, setAnswers] = useState<Screening>({});
  const [saved, setSaved] = useState<Screening | null>(null);
  const [ready, setReady] = useState(false);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const current = loadScreening();
    setAnswers(current ?? {});
    setSaved(current);
    setLastSyncedAt(dateFromValue(current?.updated_at));
    setSyncStatus(current ? "synced" : "idle");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !hasPendingChanges) return;

    setSyncStatus("syncing");
    const timeout = window.setTimeout(() => {
      const next: Screening = {
        ...answers,
        updated_at: new Date().toISOString(),
      };
      saveScreening(next);
      setSaved(next);
      setLastSyncedAt(dateFromValue(next.updated_at));
      setHasPendingChanges(false);
      setSyncStatus("synced");
    }, AUTOSAVE_DELAY);

    return () => window.clearTimeout(timeout);
  }, [answers, hasPendingChanges, ready]);

  function handleAnswerChange(id: string, value: string) {
    setAnswers((current) => ({ ...current, [id]: value }));
    setHasPendingChanges(true);
    setError(null);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const incomplete = QUESTIONS.some(([id]) => !answers[id]?.trim());

    if (incomplete) {
      setError("Semua 7 pertanyaan wajib diisi sebelum melanjutkan.");
      return;
    }

    const draft = { ...answers, updated_at: new Date().toISOString() };
    const apiAnswers = Object.fromEntries(
      QUESTIONS.map(([id]) => [id, answers[id]]),
    );
    saveScreening(draft);
    setIsSubmitting(true);
    setError(null);

    const result = await createSimpleScreeningAction(apiAnswers);
    setIsSubmitting(false);

    if (!result.success) {
      setError(result.message ?? "Data screening gagal disimpan. Coba lagi.");
      return;
    }

    removeKey(KEYS.screening);
    setSaved(draft);
    setLastSyncedAt(dateFromValue(draft.updated_at));
    setSyncStatus("synced");
    setHasPendingChanges(false);
    onContinue?.();
  }

  if (!ready) return null;

  return (
    <Card>
      <CardHeader className="gap-5">
        {useStepper !== false && (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex flex-1 gap-2" aria-label="Langkah 1 dari 2">
              <span className="h-1.5 flex-1 rounded-full bg-teal-600" />
              <span className="h-1.5 flex-1 rounded-full bg-muted" />
            </div>
            <span className="shrink-0">1 dari 2 langkah</span>
          </div>
        )}

        <div className="space-y-2">
          <CardTitle className="flex items-center gap-3 text-xl text-teal-700 sm:text-2xl">
            <span className="rounded-md bg-teal-600 p-1.5 text-white">
              <ClipboardCheck aria-hidden="true" className="size-5" />
            </span>
            <span>Screening Singkat</span>
          </CardTitle>
          <CardDescription className="max-w-2xl text-base leading-relaxed">
            Jawab 7 pertanyaan berikut untuk membantu menghitung faktor risiko
            Diabetes Melitus dan Hipertensi Anda.
          </CardDescription>
        </div>
      </CardHeader>

      <Separator />

      <form onSubmit={submit}>
        <CardContent className="flex flex-col gap-4 pb-5">
          {saved && (
            <Alert className="border-amber-400 bg-amber-50 text-amber-700">
              <CheckCircle2 aria-hidden="true" />
              <AlertTitle>Data screening tersimpan otomatis</AlertTitle>
            </Alert>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>{error}</AlertTitle>
            </Alert>
          )}

          <div className="flex flex-col gap-3">
            {QUESTIONS.map(([id, question, options], index) => (
              <fieldset
                key={id}
                className="rounded-xl border bg-card p-4 transition-colors has-checked:border-primary/50 has-checked:bg-primary/5"
              >
                <legend className="max-w-full px-1 text-sm font-semibold leading-relaxed">
                  {index + 1}. {question}
                </legend>
                <RadioGroup
                  value={answers[id] ?? ""}
                  onValueChange={(value) => handleAnswerChange(id, value)}
                  className="mt-4 flex flex-wrap gap-2.5"
                  aria-label={question}
                  required
                >
                  {options.map((option) => {
                    const optionId = `${id}-${option}`;
                    return (
                      <label
                        key={option}
                        htmlFor={optionId}
                        className="flex min-w-28 cursor-pointer items-center gap-3 rounded-lg border bg-background px-4 py-3 text-sm font-medium transition-colors hover:bg-muted has-checked:border-primary has-checked:bg-primary/10 sm:min-w-32"
                      >
                        <RadioGroupItem id={optionId} value={option} />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </RadioGroup>
              </fieldset>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex-col items-stretch gap-3 border-t bg-muted/20 sm:flex-row sm:items-center sm:justify-between">
          <ScreeningLastSync
            syncStatus={syncStatus}
            lastSyncedAt={lastSyncedAt}
          />
          {onContinue && (
            <Button type="submit" variant="outline" size="lg" disabled={isSubmitting}>
              Lanjut ke Pantau Angkaku
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
