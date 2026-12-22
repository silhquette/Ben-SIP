export type PatientProfile = {
  szPatientProfileId?: string;
  iAge: number;
  szSex: string;
  szJob?: string;
  szAddress1?: string;
  szAddress2?: string;
  szAddress3?: string;
  updated_at?: string | null;
};

export type ProfileResponse = {
  szName: string;
  szPhone: string | null;
  patientProfile: PatientProfile | null;
  permissions: string[];
};
