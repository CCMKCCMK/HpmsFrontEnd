import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { PeriodicReport } from 'app-hpms/app-hpms-report-viewer/model/periodic-report.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LaboratoryReportService } from '../../services/laboratory-report.service';

@Component({
  selector: 'hpms-medical-test-report',
  templateUrl: './medical-test-report.component.html',
  styleUrls: ['./medical-test-report.component.scss'],
  providers: [LaboratoryReportService]
})
export class MedicalTestReportComponent extends BaseFields implements OnInit {
  gridData: PeriodicReport[];
  testName: any = '';
  constructor(private laboratoryReportService: LaboratoryReportService, private excelService:ExcelService) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig().subscribe(columns => {
      this.columnDefinition = columns;
    });
  }
  searchClick() {
    this.gridData = [];
    this.loadGrid().subscribe();
  }
  get allowExport(): boolean {
    return this.columnDefinition?.length > 0 && this.gridData?.length > 0;
  }
  exportToExcel() {
    const execlConfig = this.laboratoryReportService.getExcelConfig(this.columnDefinition, this.gridData);
    this.excelService.generateExcel(execlConfig);
  }
  private loadGrid() {
    if (!this.testName) {
      return of([]);
    }
    return this.laboratoryReportService.getReportsByTestName(this.testName).pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.laboratoryReportService.getGridSettings();
  }
}
