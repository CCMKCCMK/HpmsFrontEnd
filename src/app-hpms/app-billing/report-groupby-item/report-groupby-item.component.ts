import { Component, Input } from '@angular/core';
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
    return this.totalStock || 0;
  }
  fetchChildren(parent) {
    this.groupChildren = [];
    this.groupChildren = this._gridData?.filter(x => x?.drugName === parent?.drugName);
  }

  filterGroupMedicine($event) {
    let searchKey = $event?.target?.value?.trim()?.toLowerCase();
    if (!searchKey) {
      this.groupByResult = this.tempGroupByResult;
      this.updateTotalStock();
      return;
    }
    const filteredData = this.tempGroupByResult.filter(
      x =>
        x['drugName']?.toString().toLowerCase().indexOf(searchKey) > -1 ||
        x['availableOrder']?.toString().toLowerCase().indexOf(searchKey) > -1
    );
    if (filteredData?.length > 0) {
      this.groupByResult = filteredData;
      this.updateTotalStock();
    } else {
      this.groupByResult = [];
      this.totalStock = 0;
    }
  }
  private updateTotalStock() {
    this.totalStock = 0;
    this.groupByResult?.forEach(item => {
      const rackDetails = this._gridData?.find(x => x?.drugName === item?.drugName);
      if (rackDetails) {
        this.totalStock += rackDetails?.availableOrder;
      }
    });
  }
}
