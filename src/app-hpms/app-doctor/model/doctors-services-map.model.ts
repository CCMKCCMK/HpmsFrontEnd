export interface DoctorsServicesMap {
  dsrid: number;
  docid: number | null;
  serviceIds: number[];
  srid: number | null;
  fees: number | null;
  doctorName?: string;
  serviceName?: string;
  doctorFee?: number;
  hospitalServiceFee?: number;
}
