export type ParentalHypertension = 0 | 1 | 2;

export type FraminghamHypertensionInput = {
  age: number | null;
  sex: string | null | undefined;
  systolic: number | null;
  diastolic: number | null;
  bmi: number | null;
  smoker: boolean | null;
  parentalHypertension: ParentalHypertension | null;
};

export type FraminghamHypertensionRisk = {
  oneYear: number;
  twoYear: number;
  fourYear: number;
};

const SCALE = 0.87692;
const INTERCEPT = 22.94954;

/**
 * Calculates the Framingham near-term hypertension incidence risk.
 *
 * The original model applies to non-hypertensive adults aged 20–69 without
 * diabetes at baseline. Results are returned as percentages for 1, 2, and 4
 * years, matching the official Framingham calculator.
 */
export function calculateFraminghamHypertensionRisk({
  age,
  sex,
  systolic,
  diastolic,
  bmi,
  smoker,
  parentalHypertension,
}: FraminghamHypertensionInput): FraminghamHypertensionRisk | null {
  if (
    age === null ||
    age < 20 ||
    age > 69 ||
    systolic === null ||
    diastolic === null ||
    bmi === null ||
    smoker === null ||
    parentalHypertension === null
  ) {
    return null;
  }

  const normalizedSex = sex?.toLowerCase();
  if (!normalizedSex) return null;

  const female = normalizedSex === "perempuan" || normalizedSex === "female" || normalizedSex === "f";
  const male = normalizedSex === "laki-laki" || normalizedSex === "laki laki" || normalizedSex === "male" || normalizedSex === "m";
  if (!female && !male) return null;
  const linearPredictor =
    age * -0.15641 +
    (female ? 1 : 0) * -0.20293 +
    systolic * -0.05933 +
    diastolic * -0.12847 +
    (smoker ? 1 : 0) * -0.19073 +
    parentalHypertension * -0.16612 +
    bmi * -0.03388 +
    age * diastolic * 0.00162;

  const riskForYears = (years: number) =>
    (1 -
      Math.exp(
        -Math.exp((Math.log(years) - (INTERCEPT + linearPredictor)) / SCALE),
      )) *
    100;

  return {
    oneYear: riskForYears(1),
    twoYear: riskForYears(2),
    fourYear: riskForYears(4),
  };
}
