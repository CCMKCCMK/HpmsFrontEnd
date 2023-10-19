import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { PatientBooking } from 'app-hpms/app-in-patient-management/patient-management/view-bookings/online-booking/models/patient-booking';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { SearchListPatinetReport } from 'app-hpms/constants/query-filter.constant';
import { PatientReportService } from '../../services/patient-report.service';

@Component({
  selector: 'hpms-patient-report-by-filter',
  templateUrl: './patient-report-by-filter.component.html',
  styleUrls: ['./patient-report-by-filter.component.scss'],
  providers: [PatientReportService]
})
export class PatientReportByFilterComponent extends BaseFields implements OnInit {
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  gridData: PatientBooking[] = [];
  constructor(private patientReportService: PatientReportService, private excelService: ExcelService) {
    super();
  }

  ngOnInit(): void {
    this.searchList = SearchListPatinetReport;
    this.loadReportColumnConfig();
  }
  searchItems($event) {
    this.gridData = [];
    this.queryFilter = $event?.id as QueryFilterAttribute;
    this.filterValue = $event?.value;
    this.loadReport().subscribe(response => {
      this.gridData = response;
    });
  }
  get allowExport(): boolean {
    return this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0;
  }
  exportToExcel() {
    const execlConfig = this.patientReportService.getExcelConfig(this.columnDefinition, this.gridData);
    this.excelService.generateExcel(execlConfig);
  }
  private loadReportColumnConfig() {
    this.patientReportService.getPatientReport2GridSettings().subscribe(columns => {
      this.columnDefinition = columns;
    });
  }
  private loadReport() {
    return this.patientReportService.getReportsByFilters(this.queryFilter, this.filterValue);
  }
}
