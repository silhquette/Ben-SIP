"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  IdCard,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function Logo() {
  return (
    <Image
      src="/Lambang_Kabupaten_Gresik.webp"
      alt="Lambang Kabupaten Gresik"
      width={128}
      height={128}
      className="size-32 rounded-[14px] bg-(--color-surface-raised) object-contain p-2"
    />
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/screening");
  }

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
          <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-teal-100 uppercase">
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
            <Logo />
            <div className="hidden lg:block">
              <p className="font-bold text-foreground">Ben-SIP PKM Benjeng</p>
              <p className="text-sm text-muted-foreground">
                Benjeng Sehat, Informatif, Produktif
              </p>
            </div>
          </div>

          <Card className="border-0 bg-transparent shadow-none ring-0 overflow-visible">
            <CardHeader className="gap-4 px-0">
              <div className="hidden lg:block">
                <Logo />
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
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <FieldGroup>
                  <Field>
                      <FieldLabel htmlFor="nik">NIK</FieldLabel>
                    <div className="relative">
                        <IdCard
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                      />
                      <Input
                        id="nik"
                        name="nik"
                        type="text"
                        inputMode="numeric"
                        autoComplete="username"
                        maxLength={16}
                        pattern="[0-9]{16}"
                        placeholder="Masukkan NIK"
                        className="h-11 pl-10"
                      />
                    </div>
                  </Field>

                  <Field>
                    <div className="flex items-center justify-between gap-3">
                      <FieldLabel htmlFor="password">Kata sandi</FieldLabel>
                      <a
                        href="#"
                        className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        Lupa kata sandi?
                      </a>
                    </div>
                    <div className="relative">
                      <LockKeyhole
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                      />
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        className="h-11 px-10"
                      />
                      <button
                        type="button"
                        aria-label={
                          showPassword
                            ? "Sembunyikan kata sandi"
                            : "Tampilkan kata sandi"
                        }
                        onClick={() => setShowPassword((visible) => !visible)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                      </button>
                    </div>
                    <FieldDescription>
                      Gunakan NIK dan kata sandi yang sudah terdaftar pada akun Anda.
                    </FieldDescription>
                  </Field>
                </FieldGroup>

                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Checkbox
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked === true)}
                  />
                  Ingat saya di perangkat ini
                </label>

                <Button type="submit" size="lg" className="w-full">
                  Masuk ke Ben-SIP
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </form>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-900">
                <ShieldCheck aria-hidden="true" className="mt-0.5 shrink-0 text-teal-700" />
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
