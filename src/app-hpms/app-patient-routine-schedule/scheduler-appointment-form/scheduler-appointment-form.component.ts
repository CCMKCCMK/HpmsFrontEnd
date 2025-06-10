import { Component, EventEmitter, OnInit, Output } from '@angular/core';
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

@Component({
  selector: 'hpms-scheduler-appointment-form',
  templateUrl: './scheduler-appointment-form.component.html',
  styleUrls: ['./scheduler-appointment-form.component.scss']
})
export class SchedulerAppointmentFormComponent implements OnInit {
  formGroup: UntypedFormGroup;
  @Output() closeEdit = new EventEmitter<boolean>();
  data: Appointment = <Appointment>{};
  appointmentDate: string;
  untilDate: string;
  allPatients: PatientDropdown[] = [];
  allDoctors: DoctorsMaster[] = [];
  selectedAppointmentType: AppointmentType;
  selectedDoctorValue: string;
  selectedPatientValue: number;
  selectedAppointmentStatus: any;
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
    private helperService: HelperService
  ) {}

  ngOnInit(): void {
    this.init();
  }

  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getAppointmentSchedulerService();
  }

  editForm() {
    if (this.data?.id > 0) {
      this.appointmentDate = this.data?.date;
      this.untilDate = this.data?.untilDate;
      this.selectedPatientValue = this.data?.patientId;
      this.selectedAppointmentStatus = this?.data?.appointmentStatus;
      this.formGroup.controls['id'].setValue(this.data?.id);
      this.formGroup.controls['date'].setValue(this.data?.date);
      this.formGroup.controls['time'].setValue(this.data?.time);
      this.formGroup.controls['recurrenceType'].setValue(this.data?.recurrenceType);
      this.formGroup.controls['interval'].setValue(this.data?.interval);
      this.formGroup.controls['untilDate'].setValue(this.data?.interval);
      this.formGroup.controls['appointmentStatus'].setValue(this.data?.appointmentStatus);
      this.formGroup.controls['appointmentType'].setValue(this.data?.appointmentType);
      this.formGroup.controls['patientId'].setValue(this.data?.patientId);
      this.formGroup.controls['doctorId'].setValue(this.data?.doctorId);
      this.formGroup.controls['description'].setValue(this.data?.description);
    }
  }
  patientClick() {
    this.selectedAppointmentType = AppointmentType.Patient;
    this.formGroup.controls['appointmentType'].setValue(AppointmentType.Patient);
  }
  doctorClick() {
    this.selectedAppointmentType = AppointmentType.Doctor;
    this.formGroup.controls['appointmentType'].setValue(AppointmentType.Doctor);
  }
  generalClick() {
    this.selectedAppointmentType = AppointmentType.General;
    this.formGroup.controls['appointmentType'].setValue(AppointmentType.General);
  }
  timeSlotClick(timeSlot: string) {
    this.selectedtimeSlot = timeSlot;
    this.formGroup.controls['interval'].setValue(timeSlot);
  }
  recurrenceTypeClick(recurrenceType: RecurrenceType) {
    this.formGroup.controls['recurrenceType'].setValue(recurrenceType);
  }
  isActiveAppointmentType(appointmentType: string): boolean {
    return this.selectedAppointmentType === appointmentType;
  }

  isActiveTimeSlot(timeSlot: string): boolean {
    return this.selectedtimeSlot === timeSlot;
  }
  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.formGroup.controls['patientId'].setValue($event.value);
    }
  }
  onSelectedDoctorChange() {
    const doctor = this.allDoctors?.find(x => x.name === this.selectedDoctorValue);
    if (doctor) {
      this.formGroup.controls['doctorId'].setValue(doctor.docid);
    }
  }
  onSelectedAppointmentStatusChange() {
    this.formGroup.controls['patientId'].setValue(this.selectedAppointmentStatus);
  }
  recurringAppointmentChange($event) {
    this.isRecurringAppointment = $event?.target?.checked;
  }
  onSubmit(data: Appointment) {}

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
    if (this.formGroup?.controls) {
      this.formGroup.controls['untilDate'].setValue($event);
    }
  }
  private init() {
    this.timeSlots = this.appointmentService?.getTimeSlots();
    this.appointmentStatusList = this.helperService?.getAppointmentBookingStatus();
    forkJoin([this.doctorManagementService?.getAll(), this.patientRegistrationService?.getPatientList()]).subscribe(data => {
      this.allDoctors = data[0];
      this.allPatients = data[1];
      this.createForm();
      this.editForm();
    });
  }
}
