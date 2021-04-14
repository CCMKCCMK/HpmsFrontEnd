import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { PatientBooking } from '../online-booking/models/patient-booking';

@Injectable()
export class PatientBookinQueueService {
  private allPatientDetails: PatientBooking[] = [];
  private _refresh = new Subject<boolean>();
  private _refreshBooking$ = this._refresh.asObservable();
  constructor() {}
  refreshBooking$(): Observable<boolean> {
    return this._refreshBooking$;
  }
  updatePatientQueue() {
    this._refresh.next(true);
  }
  stopRefresh() {
    this._refresh.next(false);
  }
  get patientBookingList(): PatientBooking[] {
    return this.allPatientDetails;
  }
  set patientBookingList(value: PatientBooking[]) {
    this.allPatientDetails = value;
  }
}
