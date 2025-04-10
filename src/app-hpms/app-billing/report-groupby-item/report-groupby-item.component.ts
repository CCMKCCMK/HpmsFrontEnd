import { Component, Input, OnInit } from '@angular/core';
import { Drugs } from '../view-drugs/drugs/model/drugs';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-report-groupby-item',
  templateUrl: './report-groupby-item.component.html',
  styleUrls: ['./report-groupby-item.component.scss']
})
export class ReportGroupbyItemComponent {
  @Input() set dataSource(value: Drugs[]) {
    this._gridData = value;
    this.groupByMedicine();
  }
  tempGroupByResult: any[] = [];
  groupByResult: any[] = [];
  groupChildren: Drugs[] = [];
  totalStock: number = 0.0;
  private _gridData: Drugs[] = [];
  constructor(private helperService: HelperService) {}

  private groupByMedicine() {
    const groupedData = this.helperService?.groupAndSum(this._gridData, ['drugName'], ['availableOrder']);
    this.tempGroupByResult = groupedData;

    groupedData?.forEach(item => {
      const rackDetails = this._gridData?.find(x => x?.drugName === item?.drugName);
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
  }
  get totalStockCount(): number {
    return this.groupByResult?.length > 0 ? this.totalStock : 0;
  }
}
