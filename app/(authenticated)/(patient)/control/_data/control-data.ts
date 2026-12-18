"use client";

import { KEYS } from "@/lib/storage/keys";
import { useLocalStorage } from "@/lib/storage/use-storage";

export const CONTROL_DEFAULT_TIME = "08:00";
export const CONTROL_DEFAULT_PLACE = "UPT PKM Benjeng - Poli PTM / Prolanis";

export type ControlSchedule = {
  iId: number;
  dtmDate: string;
  szTime: string;
  szPlace: string;
  szNote: string;
  done: boolean;
};

const EMPTY_CONTROLS: ControlSchedule[] = [];

export function useControls() {
  return useLocalStorage<ControlSchedule[]>(KEYS.controls, EMPTY_CONTROLS);
}

export interface PatientControl {
  szControlId: string;
  dtmControl: string;
  dtmControlTime: string;
  szLocation: string;
  szDescription: string;
}
