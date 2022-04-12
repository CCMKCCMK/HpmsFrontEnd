import { Component, OnInit } from '@angular/core';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientIntrimBillReport } from '../model/patient-intrim-bill-report.mpdel';
import { PatientIntrimBillService } from '../services/patient-intrim-bill.service';

@Component({
  selector: 'hpms-patient-bill-report',
  templateUrl: './patient-bill-report.component.html',
  styleUrls: ['./patient-bill-report.component.scss'],
  providers: [PatientIntrimBillService]
})
export class PatientBillReportComponent extends BaseFields implements OnInit {
  selectedAppointmentDate: string = '';
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  patientIntrimBillReport: PatientIntrimBillReport[] = [];
  constructor(private fieldHelperService: FieldHelperService, private patientIntrimBillService: PatientIntrimBillService) {
    super();
  }

  ngOnInit(): void {
    this.defineGridConfig();
  }
  appointmentDateChange($event) {
    this.selectedAppointmentDate = $event;
  }
  searchItems() {
    this.selectedAppointmentDate = this.fieldHelperService.formatDateValue(new Date(this.selectedAppointmentDate));
    this.loadReport();
  }
  loadReport() {
    this.patientIntrimBillService
      .getIntrimBillReport(this.selectedAppointmentDate)
      .subscribe(data => (this.patientIntrimBillReport = data));
  }
  get hasGridData(): boolean {
    return this.patientIntrimBillReport?.length > 0;
  }
  get grandTotal(): number {
    let total = 0.0;
    if (this.patientIntrimBillReport?.length > 0) {
      this.patientIntrimBillReport.forEach(element => {
        total += element?.amount || 0.0;
      });
      return total;
    }
  }

  private defineGridConfig() {
    this.patientIntrimBillService.getReportGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
