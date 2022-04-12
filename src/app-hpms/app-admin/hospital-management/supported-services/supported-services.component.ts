import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { Extension } from '@shared/extensions/extension';
import { concatMap, delay, filter, tap } from 'rxjs/operators';
import { HospitalSupportedService } from './services/hospital-supported-service';
import { SupportedService } from './model/supported-service.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Component({
  selector: 'hpms-supported-services',
  templateUrl: './supported-services.component.html',
  styleUrls: ['./supported-services.component.scss'],
  providers: [HospitalSupportedService]
})
export class SupportedServicesComponent extends BaseFields implements OnInit {
  allGridData: SupportedService[] = [];
  editData: SupportedService = <SupportedService>{};
  displayModal = false;
  constructor(private hospitalSupportedService: HospitalSupportedService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadGrid().subscribe();
  }
  get gridData() {
    return this.allGridData;
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as SupportedService;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.hospitalSupportedService.delete(this.editData.srid)),
          concatMap(() => this.loadGrid())
        )
        .subscribe();
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <SupportedService>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid().subscribe();
    }
  }
  private defineGridConfig() {
    this.hospitalSupportedService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.allGridData = [];
    return this.hospitalSupportedService.getAll().pipe(
      tap(response => {
        setTimeout(() => {
          this.allGridData = Extension.isValidObject(response) ? response : undefined;
        }, 1000);
      })
    );
  }
}
