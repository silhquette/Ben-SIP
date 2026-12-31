import HomePage from "./_partials/home-page";
import { requireCompletedScreening } from "@/lib/auth/patient-screening";
import { authedFetch } from "@/lib/data/auth";
import { getProfile } from "@/lib/repository/profile";
import { getMyScreenings } from "@/lib/repository/screening";
import { PERMISSIONS } from "@/lib/constants";
import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import {
  SCREENING_TYPES,
  type ScreeningRecord,
} from "@/lib/data/screening-types";
import {
  getLatestScreening,
  isAngkakuScreening,
  isSimpleScreening,
} from "@/lib/domain/screening";
import { calculateFindrisc } from "@/lib/domain/risk-findrisc";
import { calculateFraminghamHypertensionRisk } from "@/lib/domain/risk-framingham-hypertension";
import type { PatientProfile } from "@/lib/data/profile-types";
import { getNumberValue } from "@/lib/utils";

export default async function Page() {
  await requireCompletedScreening();

  const [profile, screenings] = await Promise.all([
    getProfile(),
    getMyScreenings(),
  ]);
  const canViewControl = profile.permissions.includes(PERMISSIONS.PATIENT_CONTROL_ACCESS);
  const canViewMedicine = profile.permissions.includes(PERMISSIONS.PATIENT_MEDICINE_ACCESS);

  const controls = canViewControl
    ? await authedFetch<PatientControl[]>("/api/v1/patient-control")
    : [];

  return (
    <HomePage
      controls={controls}
      userName={profile.szName}
      riskSummary={buildRiskSummary(screenings, profile.patientProfile)}
      canViewControl={canViewControl}
      canViewMedicine={canViewMedicine}
    />
  );
}

/**
 * Builds the short risk sentence shown on the home banner.
 *
 * Uses the same calculation as the lifestyle page risk card so both pages agree.
 */
function buildRiskSummary(
  screenings: ScreeningRecord[],
  profile: PatientProfile | null,
): string {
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
  const smoker = simpleAnswer?.q_05
    ? simpleAnswer.q_05 === "Ya"
    : null;
  const parentalHypertension = simpleAnswer?.q_04
    ? simpleAnswer.q_04 === "Kedua orang tua"
      ? 2
      : simpleAnswer.q_04 === "Satu orang tua" || simpleAnswer.q_04 === "Ya"
        ? 1
        : 0
    : null;
  const hypertensionRisk = calculateFraminghamHypertensionRisk({
    age: getNumberValue(profile?.iAge),
    sex: profile?.szSex,
    systolic: sys,
    diastolic: dia,
    bmi: getNumberValue(angkakuAnswer?.decImt),
    smoker,
    parentalHypertension,
  });
  const hasBaselineHypertension =
    simpleAnswer?.q_03 === "Ya" ||
    (sys !== null && sys > 140) ||
    (dia !== null && dia > 90);
  const applicableHypertensionRisk = hasBaselineHypertension ? null : hypertensionRisk;

  const parts: string[] = [];
  if (dmRisk.score !== null) {
    parts.push(`Risiko diabetes ${dmRisk.label.replace(/^Risiko /, "").toLowerCase()}`);
  }
  if (applicableHypertensionRisk) {
    parts.push(`hipertensi ${formatPercent(applicableHypertensionRisk.fourYear)}`);
  }

  return parts.length > 0
    ? parts.join(" dan ")
    : "Lengkapi data screening untuk melihat status risiko Anda.";
}

/** Rounds to one decimal and drops a trailing ".0", e.g. 1 → "1%", 1.25 → "1.3%". */
function formatPercent(value: number): string {
  return `${Math.round(value * 10) / 10}%`;
}
