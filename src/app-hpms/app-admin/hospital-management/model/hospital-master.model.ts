export interface HospitalMaster {
  hospitalId: number;
  hospitalName: string;
  managedBy: string;
  isoCertified: boolean | null;
  logoPath: string;
  hospitalAddress: string;
  stateId: number | null;
  cityId: number | null;
  contact: string;
  emailId: string;
  fax: string;
  quote1: string;
  quote2: string;
  createDate: string;
  createdBy: number | null;
  isActive: boolean | null;
  imageData: string;
  certification: string;
  imageUrl: string;
  gst?: string;
}
