export interface HospitalLicense {
  hpmlid: number;
  licensename?: string;
  issuingauthority?: string;
  renewaldate?: Date;
  remainderdays?: number;
  isrenewed?: boolean;
  scanimagepath?: string;
  isdeleted?: boolean;
  fileData?: any;
  urlData?: string;
  fileName: string;
}
