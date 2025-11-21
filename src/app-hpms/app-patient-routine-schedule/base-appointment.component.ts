import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { Appointment } from './model/appointment';
import { AppointmentService } from './service/appointment.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
export abstract class BaseAppointmentComponent {
  private _displayNewAppointment: boolean = false;

  private _gridData: Appointment[] = [];
  filteredGridData: Appointment[] = []; // Data to display in the grid

  data: Appointment;
  selectedDate: string | null = null;
  constructor(
    protected appointmentService: AppointmentService,
    protected confirmDialogService: ConfirmDialogService,
    protected dateFieldHelperService: DateFieldHelperService
  ) {}

  newAppointmentClick() {
    this.displayNewAppointment = false;
    setTimeout(() => {
      this.displayNewAppointment = true;
    }, 500);
  }
  onModalClose() {
    this.displayNewAppointment = false;
  }

  onReschedule(appointment: Appointment) {
    this.appointmentData = appointment;
    this.displayNewAppointment = false;
    setTimeout(() => {
      this.displayNewAppointment = true;
    }, 500);
  }
  onDelete(appointment: Appointment) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.appointmentService.delete(appointment?.id))
      )
      .subscribe(() => this.loadAppointments());
  }
  loadAppointments() {
    this.gridData = [];
    this.appointmentService.all(this.selectedDate).subscribe((data: Appointment[]) => {
      this.gridData = data;
      this.filteredGridData = [...this.gridData];
    });
  }
  onDateChange(date: string) {
    this.selectedDate = date;
    this.loadAppointments();
  }

  get appointmentData(): Appointment {
    return this.data;
  }
  set appointmentData(value: Appointment) {
    this.data = value;
  }
  get isEmpty(): boolean {
    return this.gridData?.length === 0;
  }

  get displayNewAppointment(): boolean {
    return this._displayNewAppointment;
  }
  set displayNewAppointment(value: boolean) {
    this._displayNewAppointment = value;
  }
  get gridData(): Appointment[] {
    return this._gridData;
  }
  set gridData(value: Appointment[]) {
    this._gridData = value;
  }
}
