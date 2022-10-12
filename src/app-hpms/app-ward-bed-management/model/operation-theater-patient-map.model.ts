export interface OperationTheaterPatientMap {
  optmapid: number;
  optid: number | null;
  theaterName?: string;
  patientid: number | null;
  patientName?: string;
  bookingid: number | null;
  surgerytime: string | null;
  surgeryEndtime: string | null;
  surgeryFinished: boolean | null;
  shiftedToWard: boolean | null;
  surgeryProcedure: string;
  chargePerHour?: number;
  totalCharge?: number;
  hoursExecuted?: number;
}
