import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../../services/pharmacy-report.service';

@Component({
  selector: 'hpms-medicine-stock-report',
  templateUrl: './medicine-stock-report.component.html',
  styleUrls: ['./medicine-stock-report.component.scss'],
  providers: [PharmacyReportService]
})
export class MedicineStockReportComponent extends BaseFields implements OnInit {
  gridData: Drugs[];
  constructor(private pharmacyReportService: PharmacyReportService, private excelService:ExcelService) {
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
    return this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0;
  }
  exportToExcel() {
    const execlConfig = this.pharmacyReportService.getExcelConfig(this.columnDefinition, this.gridData);
    this.excelService.generateExcel(execlConfig);
  }
  private loadGrid() {
    if (this.gridData && this.gridData.length > 0) {
      return of(this.gridData);
    }
    return this.pharmacyReportService.getPharmacyStockReport().pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getPharmacyReportGridSettings('pharmacyStockReport');
  }
}
