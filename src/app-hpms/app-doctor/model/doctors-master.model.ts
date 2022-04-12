export interface DoctorsMaster {
  docid: number;
  name: string;
  qualification: string;
  specilization: string;
  isactive: boolean | null;
  regno: string;
  fee?: number;
  loginEmailId?: string;
  contact?: string;
}
