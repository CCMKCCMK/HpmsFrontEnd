import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ReturnMedicalBillModel } from '../view-medical-bills/model/medical-billing';
import { ReturnBillFilters } from 'app-hpms/constants/query-filter.constant';
import { MedicalBillService } from '../view-medical-bills/services/medical-bill.service';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';

@Component({
  selector: 'hpms-return-medical-bill',
  templateUrl: './return-medical-bill.component.html',
  styleUrls: ['./return-medical-bill.component.scss'],
  providers: [MedicalBillService]
})
export class ReturnMedicalBillComponent extends BaseFields implements OnInit {
  allGridData: ReturnMedicalBillModel[] = [];
  editItem: ReturnMedicalBillModel = <ReturnMedicalBillModel>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  grandTotal: number;
  newQuantity = 0;
  private _showBill = false;

  constructor(private medicalBillService: MedicalBillService, private hpmsContextMenuService: HpmsContextMenuService) {
    super();
  }

  ngOnInit() {
    this.loadFilters();
    this.initilize();
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadMedicalBill();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as ReturnMedicalBillModel;
    this._showBill = true;
  }

  loadMedicalBill() {
    this.allGridData = [];
    this.medicalBillService.loadDetailsForReturns(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
    });
  }
  newQuantityChange($event) {
    if ($event?.target?.value) {
      this.newQuantity = $event?.target?.value;
    }
  }
  returnBill() {
    if (!this.newQuantity || !(this.newQuantity <= this.editItem?.quantity)) {
      return;
    }
    this.medicalBillService
      .updateMedicineStock(this.editItem?.drugId, this.newQuantity, this.editItem?.billDetailId, this.editItem?.batchNo)
      .subscribe(() => {
        this._showBill = false;
        this.loadMedicalBill();
      });
  }
  get showBill(): boolean {
    return this._showBill;
  }
  onModalClose() {
    this._showBill = false;
  }

  get modalTitle(): string {
    return 'Return ' + this.editItem?.itemName;
  }
  private initilize() {
    this.contextMenuItems = this.hpmsContextMenuService.MedicalBillReturn;
    this.defineGridConfig();
  }
  private loadFilters() {
    this.searchList = ReturnBillFilters;
  }
  private defineGridConfig() {
    this.medicalBillService.getBillReturnsGridSettings().subscribe(columns => {
      this.columnDefinition = columns;
    });
  }
}
