import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { SearchMedicineByAndVendorRack } from 'app-hpms/constants/query-filter.constant';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../services/pharmacy-report.service';
import { HelperService } from '@shared/services/helper.service';
@Component({
  selector: 'hpms-pharmacy-rack-report',
  templateUrl: './pharmacy-rack-report.component.html',
  styleUrls: ['./pharmacy-rack-report.component.scss'],
  providers: [PharmacyReportService]
})
export class PharmacyRackReportComponent extends BaseFields implements OnInit {
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  gridData: Drugs[];
  tempGroupByResult: any[] = [];
  groupByResult: any[] = [];
  groupChildren: Drugs[] = [];
  totalStock: number = 0.0;
  constructor(
    private pharmacyReportService: PharmacyReportService,
    private excelService: ExcelService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig().subscribe(columns => {
      this.columnDefinition = columns;
    });
    this.searchList = SearchMedicineByAndVendorRack;
  }
  searchItems($event) {
    this.gridData = [];
    this.queryFilter = parseInt($event?.id) as QueryFilterAttribute;
    this.filterValue = $event?.value;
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
  exportToExcel() {
    if (this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0) {
      const execlConfig = this.pharmacyReportService.getExcelConfig(
        this.columnDefinition,
        this.gridData,
        'Drug details by ' + this.excelTitle + ' - ' + this.filterValue
      );
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  private get excelTitle() {
    return this.queryFilter === QueryFilterAttribute.racknumber ? 'rack number' : 'vendor name';
  }
  private loadGrid() {
    if (!this.filterValue) {
      return of([]);
    }
    if (this.queryFilter === QueryFilterAttribute.racknumber) {
      return this.pharmacyReportService.getPharmacyRackReport(this.filterValue).pipe(
        tap(response => {
          this.gridData = response;
        })
      );
    }
    if (this.queryFilter === QueryFilterAttribute.vendorName) {
      return this.pharmacyReportService.getMedicineReportByVendor(this.filterValue).pipe(
        tap(response => {
          this.gridData = response;
        })
      );
    }
    return of([]);
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getPharmacyReportGridSettings('pharmacyRackReport');
  }
}
