export interface DentalPatientTeethExamination {
  id: number;
  patientId: number | null;
  teethNumber: number | null;
  upperLower: string;
  leftRight: string;
}
