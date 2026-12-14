export type ControlSchedule = {
  id: number;
  date: string;
  time: string;
  place: string;
  note: string;
  done: boolean;
};

export const CONTROL_STORAGE_KEY = "benSip_controls_v2";
