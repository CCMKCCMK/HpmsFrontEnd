import { Injectable } from '@angular/core';
import { PatientBooking } from './view-bookings/online-booking/models/patient-booking';
import { DoctorsPrescription } from '../prescription-management/view-prescriptions/prescription/model/doctor-prescription';

@Injectable()
export class PatientAppointmentDetailService {
  private _fromBooking: boolean = false;
  private data: PatientBooking = <PatientBooking>{};
  private _doctorsPrescription: DoctorsPrescription = <DoctorsPrescription>{};
  set patientAppointmentData(value: PatientBooking) {
    this.data = value;
  }
  get patientAppointmentData(): PatientBooking {
    return this.data;
  }
  set doctorsPrescription(value: DoctorsPrescription) {
    this._doctorsPrescription = value;
  }
  get doctorsPrescription(): DoctorsPrescription {
    return this._doctorsPrescription;
  }
  set fromBooking(value: boolean) {
    this._fromBooking = value;
  }
  get fromBooking(): boolean {
    return this._fromBooking;
  }
}
