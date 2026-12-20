import {
  SCREENING_TYPES,
  type ScreeningAngkakuRecord,
  type ScreeningRecord,
  type ScreeningSimpleRecord,
} from "@/lib/data/screening-types";

export function getLatestScreening(
  screenings: ScreeningRecord[],
  type: ScreeningRecord["szScreeningType"],
) {
  return screenings
    .filter((screening) => screening.szScreeningType === type)
    .toSorted((a, b) => {
      const aDate = new Date(a.updated_at || a.created_at).getTime();
      const bDate = new Date(b.updated_at || b.created_at).getTime();
      return bDate - aDate;
    })[0];
}

export function isSimpleScreening(
  screening: ScreeningRecord | undefined,
): screening is ScreeningSimpleRecord {
  return screening?.szScreeningType === SCREENING_TYPES.SIMPLE;
}

export function isAngkakuScreening(
  screening: ScreeningRecord | undefined,
): screening is ScreeningAngkakuRecord {
  return screening?.szScreeningType === SCREENING_TYPES.ANGKAKU;
}
