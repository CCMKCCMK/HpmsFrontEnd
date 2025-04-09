import { Component, OnInit, ViewChild } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../services/pharmacy-report.service';
import { HelperService } from '@shared/services/helper.service';
import { ClrStackBlock } from '@clr/angular';
@Component({
  selector: 'hpms-medicine-stock-report',
  templateUrl: './medicine-stock-report.component.html',
  styleUrls: ['./medicine-stock-report.component.scss'],
  providers: [PharmacyReportService]
})
export class MedicineStockReportComponent extends BaseFields implements OnInit {
  gridData: Drugs[];
  tempGroupByResult: any[] = [];
  groupByResult: any[] = [];
  groupChildren: Drugs[] = [];
  totalStock: number = 0.0;
  @ViewChild('lazyBlock') lazyBlock!: ClrStackBlock;
  constructor(
    private pharmacyReportService: PharmacyReportService,
    private excelService: ExcelService,
    private helperService: HelperService,
    private snackBarService: SnackBarService
  ) {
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
  groupByMedicine($event) {
    if ($event?.target?.checked) {
      const groupedData = this.helperService?.groupAndSum(this.gridData, ['drugName'], ['availableOrder']);
      this.tempGroupByResult = groupedData;

      groupedData?.forEach(item => {
        const rackDetails = this.gridData?.find(x => x?.drugName === item?.drugName);
        if (rackDetails && rackDetails?.rackNumber) {
          this.totalStock += item?.availableOrder;
          item.availableOrder = item.availableOrder + ` stocks in Rack Number ( ${rackDetails?.rackNumber} )`;
        }
      });
      this.groupByResult = groupedData.sort(function (a, b) {
        if (a.drugName < b.drugName) {
          return -1;
        }
        if (a.drugName > b.drugName) {
          return 1;
        }
        return 0;
      });
      return;
    }
    this.groupByResult = [];
    this.groupChildren = [];
    this.tempGroupByResult = [];
  }
  get totalStockCount(): number {
    return this.groupByResult?.length > 0 ? this.totalStock : 0;
  }
  get displayGrid(): boolean {
    return this.columnDefinition?.length > 0 && this.gridData?.length > 0 && this.tempGroupByResult?.length == 0;
  }
  fetchChildren(parent) {
    this.groupChildren = [];
    this.groupChildren = this.gridData?.filter(x => x?.drugName === parent?.drugName);
  }

  resetChildren(): void {
    this.lazyBlock.expanded = false;
    this.groupChildren = [];
  }

  filterGroupMedicine($event) {
    let searchKey = $event?.target?.value;
    if (!searchKey) {
      this.groupByResult = this.tempGroupByResult;
      return;
    }
    const filteredData = this.tempGroupByResult.filter(x => x['drugName']?.toString().toLowerCase().indexOf(searchKey) > -1);
    this.groupByResult = filteredData;
  }
  exportToExcel() {
    if (this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0) {
      const execlConfig = this.pharmacyReportService.getExcelConfig(this.columnDefinition, this.gridData);
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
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
