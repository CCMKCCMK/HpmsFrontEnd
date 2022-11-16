import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute, RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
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
  constructor(
    private fieldHelperService: FieldHelperService,
    private excelService: ExcelService,
    private patientIntrimBillService: PatientIntrimBillService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    super();
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientIntrimReport);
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
    this.patientIntrimBillReport = [];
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

  exportToExcel() {
    if (this.columnDefinition?.length > 0 && this.patientIntrimBillReport?.length > 0) {
      const execlConfig = this.patientIntrimBillService.getExcelConfig(
        this.columnDefinition,
        this.patientIntrimBillReport,
        'Patient Intrim Bill'
      );
      this.excelService.generateExcel(execlConfig);
    }
  }

  private defineGridConfig() {
    this.patientIntrimBillService.getReportGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
