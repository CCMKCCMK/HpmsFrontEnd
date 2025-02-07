import { Injectable } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import * as moment from 'moment';

@Injectable()
export class DischargeBillValidationService {
  constructor(private snackBarService: SnackBarService, private helperService: HelperService) {}
  validateDischargeDate(dischargeDate: string, appointmentDate: string): boolean {
    const isValidDate = this.isValidDate(dischargeDate, appointmentDate);
    if (!isValidDate) {
      this.snackBarService.errorNotification('', 'Please choose valid discharge date');
    }
    return isValidDate;
  }
  enableEditButton(dischargeDate: string, appointmentDate: string): boolean {
    const isValidDate = this.isValidDate(dischargeDate, appointmentDate);
    return isValidDate;
  }
  redirectToDischargeBill(patientId: number, bookingId: number): void {
    this.helperService.redirectToRouteWithParam(['layout/hpmsPatientBill/patientDischargeBill', patientId, bookingId]);
  }
  private isValidDate(dischargeDate: string, appointmentDate: string): boolean {
    if (!appointmentDate || !dischargeDate) {
      return false;
    }
    const isValidDate = moment(dischargeDate).isAfter(appointmentDate);
    return isValidDate;
  }
}
