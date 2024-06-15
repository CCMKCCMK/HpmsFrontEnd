import { Component, OnInit } from '@angular/core';
import { TaxMaster } from './model/tax-master.model';
import { TaxMasterService } from './service/tax-master.service';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { filter, concatMap, map } from 'rxjs/operators';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Component({
  selector: 'hpms-tax-master',
  templateUrl: './tax-master.component.html',
  styleUrls: ['./tax-master.component.scss'],
  providers: [TaxMasterService]
})
export class TaxMasterComponent implements OnInit {
  allTaxMasterDetails: TaxMaster[] = [];
  editTaxMaster: TaxMaster = {} as TaxMaster;
  taxMasterColumnDefinition: GridColumns[] = [];
  name: string;
  actionType = '';
  openEditTax: boolean = false;
  constructor(private taxMasterService: TaxMasterService, private confirmDialogService: ConfirmDialogService) {}
  onGridTaxMasterRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editTaxMaster = selectedRow.data as TaxMaster;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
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
    this.defineGridConfig();
    this.loadDefaults();
  }
  loadDefaults() {
    this.allTaxMasterDetails = [];
    this.loadAllTaxMaster().subscribe();
  }
  openTaxMasterDialog(isNew): void {
    this.openEditTax = false;
    if (isNew) {
      this.editTaxMaster = {} as TaxMaster;
    }
    this.openModal();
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
    this.openEditTax = false;
    if ($event) {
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
  private openModal() {
    setTimeout(() => {
      this.openEditTax = true;
    }, 300);
  }
}
