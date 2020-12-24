import { Component, OnInit } from '@angular/core';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { SearchMedicineByAndVendorRack } from 'app-hpms/constants/query-filter.constant';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../../services/pharmacy-report.service';

@Component({
  selector: 'hpms-pharmacy-rack-report',
  templateUrl: './pharmacy-rack-report.component.html',
  styleUrls: ['./pharmacy-rack-report.component.scss'],
  providers: [PharmacyReportService]
})
export class PharmacyRackReportComponent extends BaseFields implements OnInit {
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  gridData: Drugs[];
  constructor(private pharmacyReportService: PharmacyReportService) {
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
