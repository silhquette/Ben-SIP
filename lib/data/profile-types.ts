export interface PatientDiagnose {
  szDiagnose: string;
}

export interface PatientProfile {
  szPatientProfileId?: string;
  iAge: number;
  szSex: string;
  szJob?: string;
  szAddress1?: string;
  szAddress2?: string;
  szAddress3?: string;
  updated_at?: string | null;
  diagnose?: PatientDiagnose | null;
}

export type ProfileResponse = {
  szName: string;
  szPhone: string | null;
  patientProfile: PatientProfile | null;
  permissions: string[];
};
