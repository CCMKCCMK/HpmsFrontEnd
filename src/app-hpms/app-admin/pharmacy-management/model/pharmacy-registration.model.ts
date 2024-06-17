export interface PharmacyRegistration {
  pmcyId: number;
  name: string;
  address: string;
  cityId: number | null;
  stateId: number | null;
  phone: string;
  fax: string;
  email: string;
  gst?: string;
}
