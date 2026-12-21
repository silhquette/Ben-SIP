"use client";

import { useActionState, useState } from "react";
import { Save, UserRound } from "lucide-react";
import { updateProfileAction, type ProfileActionState } from "@/app/actions/profile";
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
import { Separator } from "@/components/ui/separator";

export type Patient = {
  szName: string;
  iAge: string;
  szSex: string;
  szJob: string;
  szAddress1: string;
  szAddress2: string;
  szAddress3: string;
  phone?: string;
  updatedAt?: string;
};

const EMPTY_PATIENT: Patient = {
  szName: "",
  iAge: "",
  szSex: "",
  szJob: "",
  szAddress1: "",
  szAddress2: "",
  szAddress3: "",
};

const DESA = [
  "Balongmojo",
  "Balongtunjung",
  "Bengkelolor",
  "Bulangkulon",
  "Bulurejo",
  "Deliksumber",
  "Dermo",
  "Gluranploso",
  "Kedungsekar",
  "Kedungrukem",
  "Klampok",
  "Lundo",
  "Munggugianti",
  "Sedapurklagen",
  "Sirnoboyo",
];

const DUSUN = [
  "Balong",
  "Balong Kepuh",
  "Balong Tunjung",
  "Balong wangon",
  "Balongmojo Kidul",
  "Balongmojo Kulon",
  "Balongmojo Krajan",
  "Balongmojo Sawahan",
  "Batokan",
  "Benjeng",
  "Bengkelo Kidul",
  "Bengkelo Lor",
  "Boro",
  "BPH Blok K",
  "Bulakploso",
  "Bulangkulon",
  "Bulurejo",
  "Deliksumber",
  "Dermo",
  "Gempal",
  "Gempol",
  "Gluran",
  "Jemek",
  "Jeruk 1",
  "Jeruk 2",
  "Kacangan",
  "Kalipang",
  "Karangasem",
  "Karangploso",
  "Kedungkakap",
  "Kedungploso",
  "Kedungsambi",
  "Kedungsekar",
  "Kedungsekar Lor",
  "Klampok",
  "Krajan",
  "Lepit",
  "Lidah Buaya (Bulang)",
  "Lumpang",
  "Lundo",
  "Mawar (Delik Kulon)",
  "Melati (Delik Wetan)",
  "Melati BPH Blok L",
  "Mergayu",
  "Ngablak",
  "Ngegot",
  "Ngepung",
  "Nyayat",
  "Paras",
  "Patuk",
  "Ploso",
  "Prambon",
  "Rayung",
  "Sedapurklagen",
  "Sensifera (Sumber)",
  "Setran",
  "Sirnoboyo",
  "Sumberrejo",
  "Telbek",
  "Wonokerto",
];

type ProfileFormProps = {
  initial: Patient | null;
};

export default function ProfileForm({
  initial,
}: ProfileFormProps) {
  const [patient, setPatient] = useState<Patient>(initial ?? EMPTY_PATIENT);
  const [state, formAction, pending] = useActionState<ProfileActionState, FormData>(
    updateProfileAction,
    {},
  );

  const change = (key: keyof Patient, value: string) =>
    setPatient((current) => ({ ...current, [key]: value }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
          <span className="rounded-md bg-sky-600 p-1.5 text-primary-foreground">
            <UserRound aria-hidden="true" className="size-5" />
          </span>
          <span>Identitas Pasien</span>
        </CardTitle>
        <CardDescription className="text-base leading-relaxed">
          Nomor HP terverifikasi: {patient.phone || "Belum tersedia"}. Lengkapi data diri Anda untuk
          kebutuhan pemantauan kesehatan.
        </CardDescription>
      </CardHeader>

      <Separator />

      <form
        action={formAction}
      >
        <CardContent className="pb-5">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="szName">Nama Lengkap</FieldLabel>
              <Input
                id="szName"
                name="szName"
                value={patient.szName}
                onChange={(event) => change("szName", event.target.value)}
                required
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="iAge">Usia (Tahun)</FieldLabel>
                <Input
                  id="iAge"
                  name="iAge"
                  type="number"
                  min="1"
                  value={patient.iAge}
                  onChange={(event) => change("iAge", event.target.value)}
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="szSex">Jenis Kelamin</FieldLabel>
                <Select
                  value={patient.szSex}
                  onValueChange={(value) => change("szSex", value ?? "")}
                  required
                >
                  <input type="hidden" name="szSex" value={patient.szSex} />
                  <SelectTrigger id="szSex" className="w-full">
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Laki-laki">Laki-laki</SelectItem>
                    <SelectItem value="Perempuan">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="szJob">Pekerjaan</FieldLabel>
              <Input
                id="szJob"
                name="szJob"
                value={patient.szJob}
                onChange={(event) => change("szJob", event.target.value)}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="szAddress1">Alamat Jalan / Gang / RT-RW</FieldLabel>
              <Input
                id="szAddress1"
                name="szAddress1"
                value={patient.szAddress1}
                onChange={(event) => change("szAddress1", event.target.value)}
                required
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="szAddress2">Desa</FieldLabel>
                <Select
                  value={patient.szAddress2}
                  onValueChange={(value) => change("szAddress2", value ?? "")}
                  required
                >
                  <input type="hidden" name="szAddress2" value={patient.szAddress2} />
                  <SelectTrigger id="szAddress2" className="w-full">
                    <SelectValue placeholder="Pilih Desa" />
                  </SelectTrigger>
                  <SelectContent>
                    {DESA.map((szAddress2) => (
                      <SelectItem key={szAddress2} value={szAddress2}>
                        {szAddress2}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="szAddress3">Dusun</FieldLabel>
                <Select
                  value={patient.szAddress3}
                  onValueChange={(value) => change("szAddress3", value ?? "")}
                  required
                >
                  <input type="hidden" name="szAddress3" value={patient.szAddress3} />
                  <SelectTrigger id="szAddress3" className="w-full">
                    <SelectValue placeholder="Pilih Dusun" />
                  </SelectTrigger>
                  <SelectContent>
                    {DUSUN.map((szAddress3) => (
                      <SelectItem key={szAddress3} value={szAddress3}>
                        {szAddress3}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-muted-foreground">
            {state.message ?? (patient.updatedAt
              ? `Terakhir diperbarui ${patient.updatedAt}`
              : "Belum pernah diperbarui")}
          </span>
          <Button type="submit" size="lg" disabled={pending}>
            <Save aria-hidden="true" data-icon="inline-start" />
            {pending ? "Menyimpan…" : "Simpan"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
