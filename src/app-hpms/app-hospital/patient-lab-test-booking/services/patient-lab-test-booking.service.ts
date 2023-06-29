import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientLabTestBooking } from '../model/patient-lab-test-booking.model';
@Injectable()
export class PatientLabTestBookingService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  loadPatientList(queryFilter?: QueryFilterAttribute, value?: string) {
    let url = ApiUrl.Lab.patientLabTestBooking.getAll.replace('{filterBy}', queryFilter.toString());
    url = url + value;
    return this.baseService.get<PatientLabTestBooking[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, 'No records found');
      })
    );
  }
  savePatient(patientLabTestBooking: PatientLabTestBooking) {
    patientLabTestBooking.appointmentdate = this.helperService.parseDate(patientLabTestBooking.appointmentdate);
    return this.baseService.post(ApiUrl.Lab.patientLabTestBooking.save, patientLabTestBooking).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Booking', 'Lab Booking details saved successfully');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'Unable to save lab booking');
      })
    );
  }
  getBooking(bookingId) {
    const url = ApiUrl.Lab.patientLabTestBooking.get.replace('{id}', bookingId);
    return this.baseService.get<PatientLabTestBooking>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, 'Unable to load patient booking details');
      })
    );
  }
  updateBooking(bookingId, status: string, patientName: string) {
    let url = ApiUrl.Lab.patientLabTestBooking.updateBookingStatus.replace('{bookingId}', bookingId) + status;
    url = url + '&patientName=' + patientName;
    return this.baseService.post(url, {}).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Booking', 'Booking status updated successfully');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'Error in updating booking status');
      })
    );
  }
  deleteBooking(bookingId) {
    const url = ApiUrl.Lab.patientLabTestBooking.delete.replace('{id}', bookingId);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Booking', 'Booking details deleted successfully');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'Error in deleting booking details');
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewPatientLabTestBookings.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getLabBookingStatus() {
    return this.helperService.getLabBookingStatus();
  }
}
