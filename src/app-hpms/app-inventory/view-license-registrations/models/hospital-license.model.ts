export interface HospitalLicense {
  hpmlid: number;
  licensename?: string;
  issuingauthority?: string;
  renewaldate?: Date;
  remainderdays?: number;
  isrenewed?: boolean;
  scanimagepath?: string;
  isdeleted?: boolean;
  imageData?: string;
  imageUrl?: string;
}
