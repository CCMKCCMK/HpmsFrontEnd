import { Component, OnInit } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { forkJoin } from 'rxjs';
import { AdminConstants } from './constants/admin.constants';
import { AdminDashboardService } from '../services/admin-dashboard.service';
import { concatMap, filter, map } from 'rxjs/operators';
import { DoctorRegistration } from './user-registration/DoctorRegistration';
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
  allRegistration: DoctorRegistration[] = [];
  editRegistration: DoctorRegistration = {} as DoctorRegistration;
  userColumnDefinition: GridColumns[] = [];
  allTaxMasterDetails: TaxMaster[] = [];
  editTaxMaster: TaxMaster = {} as TaxMaster;
  taxMasterColumnDefinition: GridColumns[] = [];
  filterValue: any;
  adminOperation = '';
  modalId = '';
  constructor(
    private adminDashboardService: AdminDashboardService,
    private taxMasterService: TaxMasterService,
    private fieldHelperService: FieldHelperService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  onGridUserRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.adminOperation = AdminConstants.module.user;
    this.actionType = selectedRow.action;
    this.editRegistration = selectedRow.data as DoctorRegistration;
    if (selectedRow.action === AdminConstants.action.delete) {
      this.confirmDialogService
        .confirmDialogUniversel(
          { key: 'admin.admin.message.confirmation.userDeleteHeader' },
          { key: 'admin.admin.message.confirmation.userMessage' }
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.adminDashboardService.deleteUser(this.editRegistration.loginAddress)),
          concatMap(() => this.loadAllUsers())
        )
        .subscribe();
      return;
    }
    this.editRegistration.isEdit = true;
    this.openUserDialog(false);
  }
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
    this.allRegistration = [];
    this.allTaxMasterDetails = [];
    forkJoin([this.loadAllUsers(), this.loadAllTaxMaster()]).subscribe();
  }
  openTaxMasterDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editTaxMaster = {} as TaxMaster;
    }
    this.openModal('taxMaster');
  }
  openUserDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editRegistration = {} as DoctorRegistration;
    }
    this.openModal('userRegistration');
  }
  get userData() {
    return this.editRegistration;
  }
  get taxMasterData() {
    return this.editTaxMaster;
  }
  private defineGridConfig() {
    forkJoin([this.taxMasterService.getGridSettings(), this.adminDashboardService.getGridSettings()]).subscribe(columnConfigs => {
      this.taxMasterColumnDefinition = columnConfigs[0];
      const config = columnConfigs[1] as any;
      if (config && config.length > 0) {
        this.roleColumnDefinition = config[0].viewRole.columnConfig;
        this.userColumnDefinition = config[0].viewUsers.columnConfig;
      }
    });
  }
  onUserRegModalClose($event) {
    if ($event) {
      this.modalId = '';
      this.loadAllUsers().subscribe();
    }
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
  private loadAllUsers() {
    return this.adminDashboardService.getUsers().pipe(
      map(res => {
        this.allRegistration = res;
      })
    );
  }
  private openModal(elementId) {
    setTimeout(() => {
      this.modalId = elementId;
    }, 300);
  }
}
