export interface LabRegistration {
  labId: number;
  labName: string;
  labAddress: string;
  cityId: number | null;
  stateId: number | null;
  phone: string;
  fax: string;
  email: string;
  createdDate: string;
  createdBy: number | null;
  gST?: string;
}
