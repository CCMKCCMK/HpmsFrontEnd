import { Component, Input, OnInit } from '@angular/core';
import { Extension } from '@shared/extensions/extension';
import { ExcelService } from '@shared/services/excel.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { QueryFilterAttribute, RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PatientIntrimBillReport } from '../model/patient-intrim-bill-report.model';
import { PatientIntrimBillService } from '../services/patient-intrim-bill.service';

@Component({
  selector: 'hpms-patient-bill-report',
  templateUrl: './patient-bill-report.component.html',
  styleUrls: ['./patient-bill-report.component.scss'],
  providers: [PatientIntrimBillService]
})
export class PatientBillReportComponent extends BaseFields implements OnInit {
  fromDate: string = '';
  toDate: string = '';
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  patientIntrimBillReport: PatientIntrimBillReport[] = [];
  allPatients: PatientDropdown[] = [];
  selectedPatientValue: string;
  @Input() showAddBill: boolean = true;
  private _showNewBill = false;
  private _displayIntrimBillItems = false;
  showAiSalesModal = false;

  toggleAiSalesModal() {
    this.showAiSalesModal = !this.showAiSalesModal;
  }
  constructor(
    private dateFieldHelperService: DateFieldHelperService,
    private excelService: ExcelService,
    private patientIntrimBillService: PatientIntrimBillService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private patientRegistrationService: PatientRegistrationService
  ) {
    super();
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientIntrimReport);
  }

  ngOnInit(): void {
    this.patientRegistrationService.getPatientList().subscribe(patientDdl => {
      this.allPatients = Extension.isValidObject(patientDdl) ? patientDdl : undefined;
    });
    this.defineGridConfig();
  }
  billFromDateChange($event) {
    this.resetBillDefault();
    this.fromDate = $event;
  }
  billToDateChange($event) {
    this.resetBillDefault();
    this.toDate = $event;
  }
  searchItems() {
    this.resetBillDefault();
    this.fromDate = this.dateFieldHelperService.formatDateValue(new Date(this.fromDate));
    this.toDate = this.dateFieldHelperService.formatDateValue(new Date(this.toDate));
    this.loadReport();
  }

  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.selectedPatientValue = $event.value;
    }
  }

  onPatientNameChange($event) {
    if ($event?.target?.value) {
      this.selectedPatientValue = $event?.target?.value;
    }
  }
  addNewIntrimBill() {
    this._showNewBill = false;
    setTimeout(() => {
      this._showNewBill = true;
    }, 500);
    this._displayIntrimBillItems = false;
  }
  displayBillDetail() {
    this._displayIntrimBillItems = false;
    setTimeout(() => {
      this._displayIntrimBillItems = true;
    }, 500);
  }
  loadReport() {
    this.patientIntrimBillReport = [];
    this.patientIntrimBillService.getIntrimBillReport(this.fromDate, this.toDate).subscribe(data => (this.patientIntrimBillReport = data));
  }
  get showNewBill(): boolean {
    return this._showNewBill;
  }
  set showNewBill(value: boolean) {
    this._showNewBill = value;
  }
  get selectedPatientId(): number {
    return this.selectedPatientValue ? parseInt(this.selectedPatientValue) : 0;
  }
  get billAppointmentDate() {
    return this.dateFieldHelperService.formatDateValue(new Date());
  }
  get hasGridData(): boolean {
    return this.patientIntrimBillReport?.length > 0;
  }
  get displayIntrimBillItems() {
    return this._displayIntrimBillItems;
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
  onModalClose($event) {
    this.resetBillDefault();
  }
  exportToExcel() {
    if (this.columnDefinition?.length > 0 && this.patientIntrimBillReport?.length > 0) {
      const execlConfig = this.patientIntrimBillService.getExcelConfig(this.columnDefinition, this.patientIntrimBillReport, 'Patient Bill');
      this.excelService.generateExcel(execlConfig);
    }
  }

  private defineGridConfig() {
    this.patientIntrimBillService.getReportGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private resetBillDefault() {
    this.showNewBill = false;
    this._displayIntrimBillItems = false;
  }
}
