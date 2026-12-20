export type HeaderProfile = {
  szName: string;
  szPhone: string | null;
  patientProfile: {
    iAge: number;
    szSex: string;
    szJob: string;
    szAddress1: string;
    szAddress2: string;
    szAddress3: string;
  } | null;
};
