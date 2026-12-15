/**
 * Central list of localStorage keys.
 * Do not rename these strings unless the stored data is allowed to be discarded.
 * The _v3 suffix marks the current data shape.
 */
export const KEYS = {
  medicines: "benSip_meds_v3",
  medicineLogs: "benSip_medLogs_v3",
  controls: "benSip_controls_v3",
  screening: "benSip_screening_v3",
  angkaku: "benSip_angkaku_v3",
} as const;