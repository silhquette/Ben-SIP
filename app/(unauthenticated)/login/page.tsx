"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  IdCard,
  ShieldCheck,
} from "lucide-react";

import { checkNikAction, loginAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { HospitalLogo, RegencyLogo } from "@/components/global/logo";

/** Kotak pesan error, dipakai untuk error umum maupun error per field. */
function FieldError({ children }: { children?: string }) {
  if (!children) return null;

  return (
    <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">
      {children}
    </p>
  );
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [identity, setIdentity] = useState("");
  const [isKnownNik, setIsKnownNik] = useState(false);
  const [checkState, checkAction, checking] = useActionState(checkNikAction, {});
  const [loginState, loginFormAction, loggingIn] = useActionState(loginAction, {});

  useEffect(() => {
    if (checkState.message === "REGISTER_REQUIRED") {
      setIsKnownNik(true);
    }
  }, [checkState.message]);

  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden min-h-130 items-center justify-center overflow-hidden bg-slate-100 p-8 lg:flex">
        <Image
          src="/Login-Banner.webp"
          alt="Ilustrasi layanan kesehatan Ben-SIP"
          width={800}
          height={600}
          priority
          sizes="(max-width: 1024px) 0vw, 50vw"
          className="h-auto w-3/4 max-h-full max-w-full object-contain"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 text-white xl:p-14">
          <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-sky-100 uppercase">
            Benjeng Sehat
          </p>
          <h2 className="max-w-xl text-3xl font-bold leading-tight xl:text-4xl">
            Pantau kesehatan dengan lebih terarah setiap hari.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 xl:text-base">
            Akses pencatatan mandiri dan edukasi kesehatan untuk membantu
            mengelola diabetes melitus serta hipertensi.
          </p>
        </div>
      </div>

      <section className="flex items-center justify-center bg-background px-5 py-10 sm:px-8 lg:px-12 xl:px-20">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center lg:justify-start gap-4 lg:hidden">
            <div className="flex">
              <RegencyLogo className="size-24!" />
              <HospitalLogo className="size-24!" />
            </div>
            <div className="hidden lg:block">
              <p className="font-bold text-foreground">Ben-SIP</p>
              <p className="text-sm text-muted-foreground">
                Benjeng Sehat, Informatif, Produktif
              </p>
            </div>
          </div>

          <Card className="border-0 bg-transparent shadow-none ring-0 overflow-visible">
            <CardHeader className="gap-4 px-0">
              <div className="hidden lg:block">
                <div className="flex">
                  <RegencyLogo className="size-24!" />
                  <HospitalLogo className="size-24!" />
                </div>
              </div>
              <div>
                <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Selamat datang kembali
                </CardTitle>
                <CardDescription className="mt-2 max-w-sm text-sm leading-relaxed">
                  Masuk untuk melanjutkan pemantauan kesehatan Anda di Ben-SIP.
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="px-0">
              {!isKnownNik ? (
              <form
                action={checkAction}
                onChange={(event) => {
                  const form = event.currentTarget;
                  setIdentity(new FormData(form).get("szNIK")?.toString() ?? "");
                }}
                className="flex flex-col gap-6"
              >
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="szNIK">NIK</FieldLabel>
                    <div className="relative">
                      <IdCard
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                      />
                      <Input
                        id="szNIK"
                        name="szNIK"
                        type="text"
                        inputMode="numeric"
                        autoComplete="username"
                        maxLength={16}
                        pattern="[0-9]{16}"
                        placeholder="Masukkan NIK"
                        className="h-11 pl-10"
                        aria-invalid={Boolean(checkState.fields?.szNIK)}
                      />
                    </div>
                    <FieldError>{checkState.fields?.szNIK?.[0]}</FieldError>
                  </Field>
                </FieldGroup>

                {checkState.message && checkState.message !== "REGISTER_REQUIRED" && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                  >
                    {checkState.message}
                  </p>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={checking}>
                  {checking ? "Memeriksa…" : "Lanjutkan"}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </form>
              ) : (
              <form action={loginFormAction} className="flex flex-col gap-6">
                <input type="hidden" name="szIdentity" value={identity} />
                <input type="hidden" name="szIdentityType" value="NIK" />
                <Field>
                  <div className="flex items-center justify-between gap-3">
                    <FieldLabel htmlFor="szPassword">Kata sandi</FieldLabel>
                  </div>
                  <div className="relative">
                    <LockKeyhole aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
                    <Input id="szPassword" name="szPassword" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Masukkan kata sandi" className="h-11 px-10" />
                    <button type="button" aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} onClick={() => setShowPassword((visible) => !visible)} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground">
                      {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                    </button>
                  </div>
                  <FieldDescription>Masukkan kata sandi untuk NIK {identity}.</FieldDescription>
                </Field>
                {loginState.message && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{loginState.message}</p>}

                <div className="flex flex-col gap-2">
                  <Button variant={'default'} type="submit" size="lg" className="w-full" disabled={loggingIn}>{loggingIn ? "Memeriksa…" : "Masuk ke Ben-SIP"}</Button>
                  <Button variant={'outline'} type="button" size="lg" className="w-full" disabled={loggingIn}>Ubah NIK</Button>
                </div>
              </form>
              )}

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-sky-900">
                <ShieldCheck aria-hidden="true" className="mt-0.5 shrink-0 text-sky-700" />
                <p className="leading-relaxed">
                  Data kesehatan Anda bersifat pribadi. Jangan bagikan akun dan
                  kata sandi kepada orang lain.
                </p>
              </div>

              <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
                UPT Puskesmas Benjeng, Kabupaten Gresik
                <br />
                Sistem Pemantauan Mandiri Diabetes Melitus &amp; Hipertensi
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
