import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Drugs } from './drugs/model/drugs';
import { DrugsConstants } from './constants/drugs-constants';
import { DrugsService } from './services/drugs.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, filter } from 'rxjs/operators';
import { SearchListDrugs } from 'app-hpms/constants/query-filter.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { HelperService } from '@shared/services/helper.service';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';

@Component({
  selector: 'hpms-view-drugs',
  templateUrl: './view-drugs.component.html',
  styleUrls: ['./view-drugs.component.scss']
})
export class ViewDrugsComponent extends BaseFields implements OnInit {
  allDrugDetails: Drugs[] = [];
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  editDrug: Drugs;
  contextMenuItems = [];
  newQuantity = 0;
  private _displayModal = false;
  private _displayDrugsModal = false;
  constructor(
    private drugsService: DrugsService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private helperService: HelperService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {
    super();
  }

  ngOnInit() {
    if (!this.manageStockInStore) {
      this.contextMenuItems = this.hpmsContextMenuService.UpdateMedicineStock;
    }
    this.loadDefaults();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editDrug = selectedRow.data as Drugs;
    if (selectedRow.action === DrugsConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(DrugsConstants.message.confirmation.deleteDrugHeader, DrugsConstants.message.confirmation.deleteDrugMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.drugsService.deleteDrug(this.editDrug.drugId))
        )
        .subscribe(() => this.loadDrugs());
      return;
    }
    if (selectedRow.action === DrugsConstants.action.edit) {
      this.displayDrugsModal = true;
      // this.helperService.redirectToRouteWithParam(['layout/billingHome/editMedicine', this.editDrug?.drugId]);
      return;
    }
    this.openDialog();
  }
  get displayModal() {
    return this._displayModal;
  }
  get modalTitle(): string {
    return 'Edit ' + this.editDrug?.drugName + ' Quantity';
  }
  get manageStockInStore() {
    return this.appCustomSettingsService?.settings?.manageStockInStore;
  }
  newQuantityChange($event) {
    if ($event?.target?.value) {
      this.newQuantity = $event?.target?.value;
    }
  }
  updateMedicineStock() {
    if (this.newQuantity >= 0) {
      this.drugsService.updateMedicineStock(this.editDrug?.drugId, this.newQuantity).subscribe(() => {
        this._displayModal = false;
        this.loadDrugs();
      });
    }
  }
  loadDrugs() {
    this.allDrugDetails = [];
    this.drugsService.loadDrugs(this.queryFilter, this.filterValue).subscribe(req => {
      this.allDrugDetails = req;
    });
  }
  openDialog() {
    this.displayDrugsModal = false;
    this._displayModal = false;
    setTimeout(() => {
      this._displayModal = true;
    }, 300);
  }
  searchItems($event) {
    this.queryFilter = $event?.id as QueryFilterAttribute;
    this.filterValue = $event?.value;
    this.loadDrugs();
  }
  get drugsDataSource() {
    return this.editDrug;
  }
  onModalClose() {
    this._displayModal = false;
    this._displayDrugsModal = false;
    this.loadDrugs();
  }
  closeOnEdit($event) {
    this._displayDrugsModal = !$event;
    this.loadDrugs();
  }
  set displayDrugsModal(value: boolean) {
    this._displayDrugsModal = value;
  }
  get displayDrugsModal(): boolean {
    return this._displayDrugsModal;
  }
  addNewStock() {
    this.editDrug = <Drugs>{ drugId: 0 };
    this.displayDrugsModal = true;
    //this.helperService.redirectToRouteWithParam(['layout/billingHome/editMedicine', 0]);
  }
  private defineGridConfig() {
    this.drugsService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewDrugs.columnConfig;
      }
    });
  }
  private loadDefaults() {
    this.searchList = SearchListDrugs;
    this.filterValue = '';
    this.defineGridConfig();
    this.loadDrugs();
  }
}
