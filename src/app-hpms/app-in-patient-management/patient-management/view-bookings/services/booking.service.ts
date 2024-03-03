import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { BookingConstants } from '../constants/booking.constants';
import { Observable } from 'rxjs';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { DrugFrequencyService } from 'app-hpms/app-admin/prescription-management/services/drug-frequency.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientBookingFilter } from '../online-booking/models/patient-booking-filter.model';
import { BookingStatus } from '@shared/constants/booking-status.enum';
import { CompareBy } from '@shared/constants/compare-by.enum';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { DrugsService } from 'app-hpms/app-billing/view-drugs/services/drugs.service';
import { MedicalTestService } from 'app-hpms/app-billing/view-medical-tests/services/medical-test.service';
@Injectable()
export class BookingService {
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private adminDashboardService: AdminDashboardService,
    private drugsService: DrugsService,
    private drugFrequencyService: DrugFrequencyService,
    private medicalTestService: MedicalTestService,
    private fieldHelperService: FieldHelperService
  ) {}
  loadPatientList(queryFilter?: QueryFilterAttribute, value?: string, isInpatient?: boolean): Observable<PatientBooking[]> {
    const filterByDoctor = this.helperService.loggedInAsDoctor;
    let url = ApiUrl.PatientManagement.Booking.getAll;
    const patientBookingFilter: PatientBookingFilter = {
      filterByDoctor: filterByDoctor,
      isInpatient: isInpatient,
      queryFilterAttribute: queryFilter,
      value: value
    };
    return this.baseService.post(url, patientBookingFilter).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, BookingConstants.message.error.loadPatientBookingError);
      })
    );
  }
  savePatient(patientBooking: PatientBooking) {
    patientBooking.appointmentdate = this.fieldHelperService.formatDateValue(patientBooking.appointmentdate);
    return this.baseService.post(ApiUrl.PatientManagement.Booking.save, patientBooking).pipe(
      tap(() => {
        this.snackBarService.successNotification('Patient Booking', BookingConstants.message.success.patientBookingMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, BookingConstants.message.error.savePatientBookingError);
      })
    );
  }
  getPatinetToken(appointmentDate: any): Observable<number> {
    const postData = { appointmentDate: appointmentDate };
    return this.baseService.post(ApiUrl.PatientManagement.Booking.getPatientToken, postData);
  }
  getBooking(bookingId): Observable<PatientBooking> {
    const url = ApiUrl.PatientManagement.Booking.get.replace('{id}', bookingId);
    return this.baseService.get<PatientBooking>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, BookingConstants.message.error.loadPatientBookingError);
      })
    );
  }
  updateBooking(bookingId, status: string, patientName: string) {
    let url = ApiUrl.PatientManagement.Booking.updateBookingStatus.replace('{bookingId}', bookingId) + status;
    url = url + '&patientName=' + patientName;
    return this.baseService.post(url, {}).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Booking', BookingConstants.message.success.patientBookingStatusMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, BookingConstants.message.error.savePatientBookingError);
      })
    );
  }
  deleteBooking(bookingId) {
    const url = ApiUrl.PatientManagement.Booking.delete.replace('{id}', bookingId);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Booking', BookingConstants.message.success.deletePatientBookingMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, BookingConstants.message.error.deletePatientBookingError);
      })
    );
  }
  isPatientAlreadyDischarged(patientBooking: PatientBooking): boolean {
    if ((patientBooking && patientBooking.bookingstatus === BookingStatus.Discharged) || patientBooking?.dischargedate != null) {
      this.snackBarService.infoNotification(
        'Booking Non Editable',
        `Unable to edit patient booking. Patient "${patientBooking.patientName}" already discharged on ${patientBooking.dischargedate}.`
      );
      return true;
    }
    return false;
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewBookings.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getAllDiagnostics() {
    return this.adminDashboardService.getDiseases();
  }
  getBookingStatus(isInpatient: boolean) {
    return this.helperService.getBookingStatus(isInpatient);
  }
  getAllDrugs(): Observable<any[]> {
    return this.drugsService.loadMedicinesFromMaster();
  }
  getAllDrugFrequencies(): Observable<any[]> {
    return this.drugFrequencyService.getAll();
  }
  loadAllMedicalTestDdl(): Observable<any[]> {
    return this.medicalTestService.loadAllMedicalTestDdl();
  }
  getIpBookingStatus(bookingStatus: string, admissionDate: any, dischargeDate: any) {
    if (bookingStatus !== BookingStatus.Discharged || !admissionDate || !dischargeDate) {
      return bookingStatus;
    }
    const isValidDischargeDate = this.fieldHelperService.compareDate(admissionDate, dischargeDate, CompareBy.GreaterThan);
    if (!isValidDischargeDate) {
      return bookingStatus;
    }
    return BookingStatus.Discharged;
  }
  validateDischargeDate(bookingStatus: string, admissionDate: any, dischargeDate: any) {
    if (bookingStatus !== BookingStatus.Discharged) {
      return false;
    }
    if (!admissionDate || !dischargeDate) {
      return false;
    }
    if (bookingStatus === BookingStatus.Discharged && !dischargeDate) {
      this.snackBarService.simpleAlert('Please enter discharge date', 'In Patient');
      return false;
    }
    const isValidDischargeDate = this.fieldHelperService.compareDate(admissionDate, dischargeDate, CompareBy.GreaterThan);
    if (!isValidDischargeDate) {
      this.snackBarService.simpleAlert('Discharge Date must be greater than admission date', 'In Patient');
    }
    return isValidDischargeDate;
  }
  validBookingStatus(bookingStatus) {
    if (!bookingStatus || bookingStatus === BookingStatus.Select) {
      this.snackBarService.simpleAlert('Please select valid booking status', 'Booking');
      return false;
    }
    return true;
  }
}
