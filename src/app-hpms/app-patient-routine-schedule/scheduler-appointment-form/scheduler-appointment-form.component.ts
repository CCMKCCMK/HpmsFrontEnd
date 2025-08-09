import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { Appointment } from '../model/appointment';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { AppointmentType } from '../model/appointment-type';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { HelperService } from '@shared/services/helper.service';
import { RecurrenceType } from '../model/recurrence-type';
import { forkJoin } from 'rxjs';
import { AppointmentService } from '../service/appointment.service';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';

@Component({
  selector: 'hpms-scheduler-appointment-form',
  templateUrl: './scheduler-appointment-form.component.html',
  styleUrls: ['./scheduler-appointment-form.component.scss']
})
export class SchedulerAppointmentFormComponent implements OnInit {
  @Output() closeEdit = new EventEmitter<boolean>();
  @Input() data: Appointment = <Appointment>{};
  formGroup: UntypedFormGroup;
  appointmentDate: string;
  untilDate: string;
  allPatients: PatientDropdown[] = [];
  allDoctors: DoctorsMaster[] = [];
  selectedAppointmentType: AppointmentType;
  selectedDoctorValue: any;
  selectedPatientValue: number;
  selectedAppointmentStatus: any;
  selectedRecurranceType: any;
  isRecurringAppointment: boolean;
  timeSlots: string[] = [];
  selectedtimeSlot: string;
  appointmentStatusList: string[] = [];
  recurrenceTypes: RecurrenceType[] = [
    RecurrenceType.EveryThreeDays,
    RecurrenceType.EveryFiveDays,
    RecurrenceType.Weekly,
    RecurrenceType.Biweekly,
    RecurrenceType.Monthly
  ];
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientRegistrationService: PatientRegistrationService,
    private doctorManagementService: DoctorManagementService,
    private appointmentService: AppointmentService,
    private helperService: HelperService,
    private snackBarService: SnackBarService // <-- Inject SnackBarService
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.init();
  }
  editForm() {
    if (this.data?.id > 0) {
      this.appointmentDate = this.data?.date;
      this.untilDate = this.data?.untilDate;
      this.selectedPatientValue = this.data?.patientId;
      this.selectedAppointmentStatus = this?.data?.appointmentStatus;
      this.selectedDoctorValue = this.data?.doctorId;
      this.formGroup?.controls['id']?.setValue(this.data?.id);
      this.formGroup?.controls['date']?.setValue(this.data?.date);
      this.formGroup?.controls['name']?.setValue(this.data?.name);
      this.formGroup?.controls['appointmentStatus']?.setValue(this.data?.appointmentStatus);
      this.formGroup?.controls['doctorId']?.setValue(this.data?.doctorId);
      this.formGroup?.controls['description']?.setValue(this.data?.description);
    }
  }
  timeSlotClick(timeSlot: string) {
    this.selectedtimeSlot = timeSlot;
  }
  recurrenceTypeClick(recurrenceType: RecurrenceType) {
    this.selectedRecurranceType = recurrenceType;
  }
  isActiveAppointmentType(appointmentType: string): boolean {
    return this.selectedAppointmentType === appointmentType;
  }

  isActiveTimeSlot(timeSlot: string): boolean {
    return this.selectedtimeSlot === timeSlot;
  }
  isActiveRecurrenceType(timeSlot: string): boolean {
    return this.selectedRecurranceType === timeSlot;
  }
  OnSelectedPatientChange($event: PatientDropdown) {
    this.selectedPatientValue = $event?.value;
  }
  onSelectedDoctorChange() {
    const doctor = this.allDoctors?.find(x => x.name === this.selectedDoctorValue);
    if (doctor) {
      this.formGroup?.controls['doctorId'].setValue(doctor.docid);
    }
  }
  onSelectedAppointmentStatusChange() {
    this.formGroup?.controls['appointmentStatus'].setValue(this.selectedAppointmentStatus);
  }
  recurringAppointmentChange($event) {
    this.isRecurringAppointment = $event?.target?.checked;
  }
  // ...existing code...

  onSubmit(data: Appointment) {
    if (!this.validateRequiredFields()) {
      return;
    }
    if (!this.validateRecurringAppointment()) {
      return;
    }
    this.prepareAppointmentData(data);
    if (this.formGroup.valid) {
      this.appointmentService.save(data).subscribe({
        next: () => this.closeEdit.emit(true),
        error: () => this.closeEdit.emit(false)
      });
    }
  }

  private validateRequiredFields(): boolean {
    const appointmentDate = this.formGroup?.controls['date'].value;
    const doctorId = Number(this.formGroup?.controls['doctorId'].value);

    if (!appointmentDate) {
      this.formGroup.controls['date'].setErrors({ required: true });
      this.snackBarService.errorNotification('', 'Appointment date is required.');
      return false;
    }
    if (!this.selectedtimeSlot) {
      this.snackBarService.errorNotification('', 'Time slot is required.');
      return false;
    }
    if (!this.selectedPatientValue) {
      this.snackBarService.errorNotification('', 'Patient is required.');
      return false;
    }
    if (!doctorId) {
      this.formGroup.controls['doctorId'].setErrors({ required: true });
      this.snackBarService.errorNotification('', 'Doctor is required.');
      return false;
    }
    return true;
  }

  private validateRecurringAppointment(): boolean {
    if (this.isRecurringAppointment) {
      if (!this.selectedRecurranceType) {
        this.snackBarService.errorNotification('', 'Recurrence type is required for recurring appointments.');
        return false;
      }
      if (!this.untilDate) {
        this.snackBarService.errorNotification('', 'Until date is required for recurring appointments.');
        return false;
      }
    }
    return true;
  }

  private createForm() {
    this.formGroup = this.hpmsFormBuilderService.getAppointmentSchedulerService();
  }

  private prepareAppointmentData(data: Appointment): void {
    data.patientId = Number(this.selectedPatientValue) || 0;
    data.doctorId = Number(this.formGroup.controls['doctorId'].value) || 0;
    data['untilDate'] = this.untilDate;
    data['recurrenceType'] = this.selectedRecurranceType;
    data['time'] = this.selectedtimeSlot;
  }

  // ...existing code...

  get requiredMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  appointmentDateChange($event) {
    this.appointmentDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['date'].setValue($event);
    }
  }
  untilDateChange($event) {
    this.untilDate = $event;
  }
  get hasPatients(): boolean {
    return Array.isArray(this.allPatients) && this.allPatients.length > 0;
  }
  get hasDoctors(): boolean {
    return Array.isArray(this.allDoctors) && this.allDoctors.length > 0;
  }
  private init() {
    this.timeSlots = this.appointmentService?.getTimeSlots();
    this.appointmentStatusList = this.helperService?.getAppointmentBookingStatus();
    forkJoin([this.doctorManagementService?.getAll(), this.patientRegistrationService?.getPatientList()]).subscribe(data => {
      this.allDoctors = Extension.isValidObject(data[0]) ? data[0] : [];
      this.allPatients = Extension.isValidObject(data[1]) ? data[1] : [];
      this.editForm();
    });
  }
}
