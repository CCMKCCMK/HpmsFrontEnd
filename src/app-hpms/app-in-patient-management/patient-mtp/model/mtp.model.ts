export interface Mtp {
  mtpid: number;
  patientnameandaddress: string;
  nooflivingchild: number | null;
  gestationalge: string;
  nameofscancenter: string;
  medicalpracticenor: number | null;
  medicalPractitionerName: string;
  secondopinionpracticenor: number | null;
  secondMedicalPractitionerName: string;
  reasonformtp: string;
  dateofmtp: string | null;
}
