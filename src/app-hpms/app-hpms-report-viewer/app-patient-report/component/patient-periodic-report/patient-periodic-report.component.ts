import { Component, OnInit } from '@angular/core';
import { PatientBooking } from 'app-hpms/app-hospital/patient-management/view-bookings/online-booking/models/patient-booking';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PatientReportService } from '../../services/patient-report.service';

@Component({
  selector: 'hpms-patient-periodic-report',
  templateUrl: './patient-periodic-report.component.html',
  styleUrls: ['./patient-periodic-report.component.scss'],
  providers: [PatientReportService]
})
export class PatientPeriodicReportComponent extends BaseFields implements OnInit {
  gridData: PatientBooking[] = [];
  startDate: string;
  endDate: string;
  constructor(private patientReportService: PatientReportService) {
    super();
  }
  ngOnInit(): void {
    this.loadReportColumnConfig();
  }
  searchClick() {
    this.gridData = [];
    this.loadReport().subscribe(response => {
      this.gridData = response;
    });
  }
  private loadReportColumnConfig() {
    this.patientReportService.getPatientReportGridSettings().subscribe(columns => {
      this.columnDefinition = columns;
    });
  }
  private loadReport() {
    return this.patientReportService.getPeriodicReport(this.startDate, this.endDate);
  }
}
