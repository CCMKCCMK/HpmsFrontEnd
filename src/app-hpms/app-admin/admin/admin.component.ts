import { Component, OnInit } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { AdminConstants } from './constants/admin.constants';
import { concatMap, filter, map } from 'rxjs/operators';
import { TaxMasterService } from './tax-master/service/tax-master.service';
import { TaxMaster } from './tax-master/model/tax-master.model';
import { FieldHelperService } from '@shared/services/field-helper.service';

@Component({
  selector: 'hpms-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
  providers: [TaxMasterService]
})
export class AdminComponent implements OnInit {
  name: string;
  actionType = '';
  roleColumnDefinition: GridColumns[] = [];
  userColumnDefinition: GridColumns[] = [];
  allTaxMasterDetails: TaxMaster[] = [];
  editTaxMaster: TaxMaster = {} as TaxMaster;
  taxMasterColumnDefinition: GridColumns[] = [];
  filterValue: any;
  adminOperation = '';
  modalId = '';
  constructor(
    private taxMasterService: TaxMasterService,
    private fieldHelperService: FieldHelperService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  onGridTaxMasterRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.adminOperation = AdminConstants.module.taxMaster;
    this.actionType = selectedRow.action;
    this.editTaxMaster = selectedRow.data as TaxMaster;
    if (selectedRow.action === AdminConstants.action.delete) {
      this.confirmDialogService
        .confirmDialogUniversel(
          { key: 'admin.admin.taxMaster.message.confirmation.taxDetailsDeleteHeader' },
          { key: 'admin.admin.taxMaster.message.confirmation.taxDetailsMessage' }
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.taxMasterService.delete(this.editTaxMaster.taxId)),
          concatMap(() => this.loadAllTaxMaster())
        )
        .subscribe();
      return;
    }
    this.openTaxMasterDialog(false);
  }

  ngOnInit() {
    this.filterValue = this.fieldHelperService.formatDateValue(new Date());
    this.defineGridConfig();
    this.loadDefaults();
  }
  loadDefaults() {
    this.allTaxMasterDetails = [];
    this.loadAllTaxMaster().subscribe();
  }
  openTaxMasterDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editTaxMaster = {} as TaxMaster;
    }
    this.openModal('taxMaster');
  }
  get taxMasterData() {
    return this.editTaxMaster;
  }
  private defineGridConfig() {
    this.taxMasterService.getGridSettings().subscribe(columnConfigs => {
      this.taxMasterColumnDefinition = columnConfigs;
    });
  }
  onTaxMasterModalClose($event) {
    if ($event) {
      this.modalId = '';
      this.loadAllTaxMaster().subscribe();
    }
  }
  private loadAllTaxMaster() {
    return this.taxMasterService.getAll().pipe(
      map(res => {
        this.allTaxMasterDetails = res;
      })
    );
  }
  private openModal(elementId) {
    setTimeout(() => {
      this.modalId = elementId;
    }, 300);
  }
}
