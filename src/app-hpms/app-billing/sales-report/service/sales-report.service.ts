import { Injectable } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { MedicalBilling } from 'app-hpms/app-billing/view-medical-bills/model/medical-billing';
import { MedicalBillService } from 'app-hpms/app-billing/view-medical-bills/services/medical-bill.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { Observable } from 'rxjs';

@Injectable()
export class SalesReportService {
  constructor(private medicalBillService: MedicalBillService, private fieldHelperService: FieldHelperService) {}
  getSalesItemsByDate(date: string): Observable<MedicalBilling[]> {
    const formattedDate = this.fieldHelperService.formatDateValue(date);
    return this.medicalBillService.loadMedicalBills(QueryFilterAttribute.createdDate, formattedDate);
  }

  getExcelConfig(columns: GridColumns[], data: any[], title = ''): ExcelConfig {
    const excelConfig: ExcelConfig = <ExcelConfig>{};
    const displayHeaders = columns.map(a => a.displayName);
    const headerKeys = columns.map(a => a.name);
    const excelRows = [];
    data.forEach(item => {
      const excelData = [];
      headerKeys.forEach(hdr => {
        excelData.push(item[hdr]);
      });
      excelRows.push(excelData);
    });
    excelConfig.header = displayHeaders;
    excelConfig.data = excelRows;
    excelConfig.title = [title || 'Sales Report'];
    excelConfig.fileNameWithoutExtension = 'Sales Details';
    excelConfig.sheetName = 'Sheet Sales';
    return excelConfig;
  }
  getReportGridSettings(): Observable<any> {
    return this.medicalBillService.getGridSettings();
  }
}
