import { Component, Input, EventEmitter, Output } from '@angular/core';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { FieldHelperService } from '@shared/services/field-helper.service';

@Component({
  selector: 'hpms-filter-items',
  templateUrl: './filter-items.component.html',
  styleUrls: ['./filter-items.component.scss']
})
export class FilterItemsComponent {
  @Input() filterList: any[] = []; // Example{id:number,text:'data'}
  @Input() filterTitle = 'Filter items';
  @Input() defaultSelectedFilterId: any; //id Field Must
  @Input() alloWTimeStamp: boolean = false;
  @Output() searchClick = new EventEmitter();
  selectedFilterDate: any;
  filterValue: any;
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.none;
  private emitWithEmpty = [QueryFilterAttribute.weekly, QueryFilterAttribute.monthly, QueryFilterAttribute.daily];
  private isDateFilter = false;
  private defaultSearchPlaceHolder: string = 'Start typing 3 letters and search...';
  private dateFilters = [
    QueryFilterAttribute.createdDate,
    QueryFilterAttribute.appointmentDate,
    QueryFilterAttribute.expiryDate,
    QueryFilterAttribute.dischargeDate,
    QueryFilterAttribute.orderDate
  ];

  constructor(private fieldHelperService: FieldHelperService) {}
  selectChange() {
    this.isDateFilter = this.hasDateAttribute();
  }
  searchItemClick() {
    const parsedFilterId = parseInt(this.defaultSelectedFilterId);
    const filterItemData = this.filterList?.find(x => x?.id === parsedFilterId);
    if (this.filterValue && this.filterValue?.length <= 2 && !filterItemData?.skipCharLimit) {
      return;
    }
    if (this.emitWithEmpty.indexOf(parsedFilterId) > -1) {
      this.searchClick.emit({ id: this.queryFilterAttribute, value: this.filterValue });
      // this.resetValues();
      return;
    }
    if (parsedFilterId === -1 || !this.filterValue) {
      return;
    }

    this.queryFilterAttribute = this.defaultSelectedFilterId as QueryFilterAttribute;
    this.searchClick.emit({ id: this.queryFilterAttribute, value: this.filterValue });
    //  this.resetValues();
  }
  get searchPlaceHolder() {
    const parsedFilterId = parseInt(this.defaultSelectedFilterId);
    const filterItemData = this.filterList?.find(x => x?.id === parsedFilterId);
    return filterItemData?.skipCharLimit ? '' : this.defaultSearchPlaceHolder;
  }
  filterDateChange($event) {
    this.selectedFilterDate = $event;
    this.setDateValue();
  }
  get displayDateBox() {
    return this.isDateFilter;
  }
  private hasDateAttribute() {
    const selectedId = parseInt(this.defaultSelectedFilterId, 10);
    const filterData = this.filterList.find(x => x.id === selectedId);
    if (filterData && filterData.id && this.dateFilters.indexOf(selectedId) > -1) {
      return true;
    }
    return false;
  }
  private setDateValue() {
    if (this.selectedFilterDate) {
      this.filterValue = this.fieldHelperService.formatDateValue(this.selectedFilterDate);
    }
  }
  private resetValues() {
    this.filterValue = '';
    if (this.displayDateBox) {
      this.selectedFilterDate = undefined;
    }
    this.defaultSelectedFilterId = '-1';
    this.isDateFilter = false;
  }
}
