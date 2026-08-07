import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { BookingService } from '../services/booking.service';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { AppointmentStatus, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { Extension } from '@shared/extensions/extension';
import { environment } from '@environments/environment';

@Component({
  selector: 'hpms-patient-booking-queue',
  templateUrl: './patient-booking-queue.component.html',
  styleUrls: ['./patient-booking-queue.component.scss']
})
export class PatientBookingQueueComponent extends BaseFields implements OnInit, OnDestroy {
  allPatientDetails: PatientBooking[] = [];
  selectedAppointmentDate: string = '';
  interval: any;
  openModal = true;
  searchTerm: string = '';
  groupByDoctor: boolean = false;

  private destroy$ = new Subject<void>();

  constructor(private bookingService: BookingService, private dateFieldHelperService: DateFieldHelperService) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.interval = setInterval(() => {
      this.loadPatientBooking();
    }, environment.bookingRefreshInterval);
  }

  openCloseModal($openModal: boolean) {
    this.openModal = $openModal;
    if ($openModal) {
      this.ngOnInit();
    }
  }

  toggleGroupByDoctor(value?: boolean): void {
    this.groupByDoctor = value !== undefined ? value : !this.groupByDoctor;
  }

  trackByBookingId(index: number, item: PatientBooking): any {
    return item?.bookingid || item?.patientToken || index;
  }

  trackByDoctorGroup(index: number, group: any): string {
    return group?.doctorName || index.toString();
  }

  get filteredPatients(): PatientBooking[] {
    if (!this.allPatientDetails) return [];
    if (!this.searchTerm || !this.searchTerm.trim()) {
      return this.allPatientDetails;
    }
    const term = this.searchTerm.toLowerCase().trim();
    return this.allPatientDetails.filter(
      p =>
        p.patientName?.toLowerCase().includes(term) ||
        p.doctortoconsult?.toLowerCase().includes(term) ||
        p.consultingroom?.toLowerCase().includes(term) ||
        p.patientToken?.toLowerCase().includes(term) ||
        p.bookingstatus?.toLowerCase().includes(term)
    );
  }

  get doctorGroups(): { doctorName: string; room?: string; patients: PatientBooking[]; totalCount: number; inProgressCount: number }[] {
    const filtered = this.filteredPatients;
    if (!filtered || filtered.length === 0) return [];

    const map = new Map<string, { doctorName: string; room?: string; patients: PatientBooking[]; totalCount: number; inProgressCount: number }>();

    filtered.forEach(item => {
      const docName = item.doctortoconsult || 'Unassigned Doctor';
      if (!map.has(docName)) {
        map.set(docName, {
          doctorName: docName,
          room: item.consultingroom || '',
          patients: [],
          totalCount: 0,
          inProgressCount: 0
        });
      }
      const group = map.get(docName)!;
      group.patients.push(item);
      group.totalCount++;
      if (this.isInProgress(item.bookingstatus)) {
        group.inProgressCount++;
      }
    });

    return Array.from(map.values());
  }

  get totalCount(): number {
    return this.allPatientDetails ? this.allPatientDetails.length : 0;
  }

  get inProgressCount(): number {
    return this.allPatientDetails
      ? this.allPatientDetails.filter(x => x.bookingstatus?.toLowerCase() === AppointmentStatus.Inprogress.toLowerCase()).length
      : 0;
  }

  get confirmedCount(): number {
    return this.allPatientDetails
      ? this.allPatientDetails.filter(x => x.bookingstatus?.toLowerCase() === AppointmentStatus.Confirmed.toLowerCase()).length
      : 0;
  }

  getInitials(name: string): string {
    if (!name) return 'PT';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  isInProgress(status: string): boolean {
    return status?.toLowerCase() === AppointmentStatus.Inprogress.toLowerCase();
  }

  isConfirmed(status: string): boolean {
    return status?.toLowerCase() === AppointmentStatus.Confirmed.toLowerCase();
  }

  private loadDefaults() {
    const defaultValue = this.dateFieldHelperService.formatDateValue(new Date());
    this.selectedAppointmentDate = defaultValue;
    this.loadPatientBooking();
  }

  private loadPatientBooking() {
    this.bookingService
      .loadPatientList(QueryFilterAttribute.appointmentDate, this.selectedAppointmentDate)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: bookingList => {
          const patientBookingList = Extension.isValidObject(bookingList)
            ? bookingList.filter(
                x =>
                  x.bookingstatus?.toLowerCase() === AppointmentStatus.Confirmed.toLowerCase() ||
                  x.bookingstatus?.toLowerCase() === AppointmentStatus.Inprogress.toLowerCase()
              )
            : [];
          this.allPatientDetails = patientBookingList;
        },
        error: () => {
          this.allPatientDetails = [];
        }
      });
  }

  ngOnDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.destroy$.next();
    this.destroy$.complete();
  }
}

