"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { ArrowRight, LockKeyhole, UserRound } from "lucide-react";
import { registerAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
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
import { HospitalLogo, RegencyLogo } from "@/components/global/logo";

const DESA = ["Benjeng", "Bulurejo", "Deliksumber", "Glindah", "Kedungrukem"];
const DUSUN = ["Krajan", "Sumberrejo", "Balong", "Gempol"];

type RegisterValues = {
  szName: string;
  szNIK: string;
  szPhone: string;
  iAge: string;
  szSex: string;
  szJob: string;
  szAddress1: string;
  szAddress2: string;
  szAddress3: string;
  szPassword: string;
  szPassword_confirmation: string;
};

const EMPTY_VALUES: RegisterValues = {
  szName: "",
  szNIK: "",
  szPhone: "",
  iAge: "",
  szSex: "",
  szJob: "",
  szAddress1: "",
  szAddress2: "",
  szAddress3: "",
  szPassword: "",
  szPassword_confirmation: "",
};

function ErrorText({ children }: { children?: string }) {
  return <FieldError>{children}</FieldError>;
}

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerAction, {});
  const [values, setValues] = useState<RegisterValues>(EMPTY_VALUES);

  useEffect(() => {
    const nik = new URLSearchParams(window.location.search).get("nik");
    if (nik) {
      setValues((current) => ({
        ...current,
        szNIK: nik.replace(/\D/g, "").slice(0, 16),
      }));
    }
  }, []);

  function setValue(name: keyof RegisterValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function setNumericValue(name: "szNIK" | "szPhone" | "iAge", value: string) {
    setValue(name, value.replace(/\D/g, ""));
  }

  return (
    <main className="min-h-svh bg-muted/40 px-4 py-8 text-foreground sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6 flex items-center gap-3">
          <div className="flex">
            <RegencyLogo className="md:size-20! size-16!" />
            <HospitalLogo className="md:size-20! size-16!" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Ben-SIP</h1>
            <p className="text-sm text-muted-foreground">Buat akun pasien</p>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
              <span className="rounded-md bg-sky-600 p-1.5 text-white">
                <UserRound className="size-5" />
              </span>
              Data Pasien
            </CardTitle>
            <CardDescription>
              Lengkapi data akun dan data diri untuk mulai menggunakan Ben-SIP.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="flex flex-col gap-6">
              <FieldGroup>
                <Field data-invalid={Boolean(state.fields?.szName)}>
                  <FieldLabel htmlFor="szName">Nama Lengkap</FieldLabel>
                  <Input
                    id="szName"
                    name="szName"
                    autoComplete="name"
                    value={values.szName}
                    onChange={(event) => setValue("szName", event.target.value)}
                    aria-invalid={Boolean(state.fields?.szName)}
                  />
                  <ErrorText>{state.fields?.szName?.[0]}</ErrorText>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field data-invalid={Boolean(state.fields?.szNIK)}>
                    <FieldLabel htmlFor="szNIK">NIK</FieldLabel>
                    <Input
                      id="szNIK"
                      name="szNIK"
                      type="text"
                      inputMode="numeric"
                      maxLength={16}
                      pattern="[0-9]{16}"
                      value={values.szNIK}
                      onChange={(event) =>
                        setNumericValue("szNIK", event.target.value)
                      }
                      aria-invalid={Boolean(state.fields?.szNIK)}
                    />
                    <ErrorText>{state.fields?.szNIK?.[0]}</ErrorText>
                  </Field>
                  <Field data-invalid={Boolean(state.fields?.szPhone)}>
                    <FieldLabel htmlFor="szPhone">Nomor HP</FieldLabel>
                    <Input
                      id="szPhone"
                      name="szPhone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={values.szPhone}
                      onChange={(event) =>
                        setNumericValue("szPhone", event.target.value)
                      }
                      aria-invalid={Boolean(state.fields?.szPhone)}
                    />
                    <ErrorText>{state.fields?.szPhone?.[0]}</ErrorText>
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field data-invalid={Boolean(state.fields?.iAge)}>
                    <FieldLabel htmlFor="iAge">Usia (Tahun)</FieldLabel>
                    <Input
                      id="iAge"
                      name="iAge"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      value={values.iAge}
                      onChange={(event) =>
                        setNumericValue("iAge", event.target.value)
                      }
                      aria-invalid={Boolean(state.fields?.iAge)}
                    />
                    <ErrorText>{state.fields?.iAge?.[0]}</ErrorText>
                  </Field>
                  <Field data-invalid={Boolean(state.fields?.szSex)}>
                    <FieldLabel htmlFor="szSex">Jenis Kelamin</FieldLabel>
                    <Select
                      name="szSex"
                      value={values.szSex}
                      onValueChange={(value) => setValue("szSex", value ?? "")}
                    >
                      <SelectTrigger
                        id="szSex"
                        className="w-full"
                        aria-invalid={Boolean(state.fields?.szSex)}
                      >
                        <SelectValue placeholder="Pilih jenis kelamin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Laki-laki">Laki-laki</SelectItem>
                        <SelectItem value="Perempuan">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                    <ErrorText>{state.fields?.szSex?.[0]}</ErrorText>
                  </Field>
                </div>
                <Field data-invalid={Boolean(state.fields?.szJob)}>
                  <FieldLabel htmlFor="szJob">Pekerjaan</FieldLabel>
                  <Input
                    id="szJob"
                    name="szJob"
                    value={values.szJob}
                    onChange={(event) => setValue("szJob", event.target.value)}
                    aria-invalid={Boolean(state.fields?.szJob)}
                  />
                  <ErrorText>{state.fields?.szJob?.[0]}</ErrorText>
                </Field>
                <Field data-invalid={Boolean(state.fields?.szAddress1)}>
                  <FieldLabel htmlFor="szAddress1">
                    Alamat Jalan / Gang / RT-RW
                  </FieldLabel>
                  <Input
                    id="szAddress1"
                    name="szAddress1"
                    value={values.szAddress1}
                    onChange={(event) =>
                      setValue("szAddress1", event.target.value)
                    }
                    aria-invalid={Boolean(state.fields?.szAddress1)}
                  />
                  <ErrorText>{state.fields?.szAddress1?.[0]}</ErrorText>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field data-invalid={Boolean(state.fields?.szAddress2)}>
                    <FieldLabel htmlFor="szAddress2">Desa</FieldLabel>
                    <Select
                      name="szAddress2"
                      value={values.szAddress2}
                      onValueChange={(value) =>
                        setValue("szAddress2", value ?? "")
                      }
                    >
                      <SelectTrigger
                        id="szAddress2"
                        className="w-full"
                        aria-invalid={Boolean(state.fields?.szAddress2)}
                      >
                        <SelectValue placeholder="Pilih desa" />
                      </SelectTrigger>
                      <SelectContent>
                        {DESA.map((value) => (
                          <SelectItem key={value} value={value}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <ErrorText>{state.fields?.szAddress2?.[0]}</ErrorText>
                  </Field>
                  <Field data-invalid={Boolean(state.fields?.szAddress3)}>
                    <FieldLabel htmlFor="szAddress3">Dusun</FieldLabel>
                    <Select
                      name="szAddress3"
                      value={values.szAddress3}
                      onValueChange={(value) =>
                        setValue("szAddress3", value ?? "")
                      }
                    >
                      <SelectTrigger
                        id="szAddress3"
                        className="w-full"
                        aria-invalid={Boolean(state.fields?.szAddress3)}
                      >
                        <SelectValue placeholder="Pilih dusun" />
                      </SelectTrigger>
                      <SelectContent>
                        {DUSUN.map((value) => (
                          <SelectItem key={value} value={value}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <ErrorText>{state.fields?.szAddress3?.[0]}</ErrorText>
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field data-invalid={Boolean(state.fields?.szPassword)}>
                    <FieldLabel htmlFor="szPassword">Password</FieldLabel>
                    <div className="relative">
                      <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="szPassword"
                        name="szPassword"
                        type="password"
                        autoComplete="new-password"
                        className="pl-10"
                        value={values.szPassword}
                        onChange={(event) =>
                          setValue("szPassword", event.target.value)
                        }
                        aria-invalid={Boolean(state.fields?.szPassword)}
                      />
                    </div>
                    <ErrorText>{state.fields?.szPassword?.[0]}</ErrorText>
                  </Field>
                  <Field
                    data-invalid={Boolean(
                      state.fields?.szPassword_confirmation,
                    )}
                  >
                    <FieldLabel htmlFor="szPassword_confirmation">
                      Konfirmasi Password
                    </FieldLabel>
                    <Input
                      id="szPassword_confirmation"
                      name="szPassword_confirmation"
                      type="password"
                      autoComplete="new-password"
                      value={values.szPassword_confirmation}
                      onChange={(event) =>
                        setValue("szPassword_confirmation", event.target.value)
                      }
                      aria-invalid={Boolean(
                        state.fields?.szPassword_confirmation,
                      )}
                    />
                    <ErrorText>
                      {state.fields?.szPassword_confirmation?.[0]}
                    </ErrorText>
                  </Field>
                </div>
              </FieldGroup>
              {state.message && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {state.message}
                </p>
              )}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Link
                  href="/login"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium hover:bg-muted"
                >
                  Kembali ke login
                </Link>
                <Button type="submit" size="lg" disabled={pending}>
                  {pending ? "Membuat akun…" : "Buat akun"}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
