import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { InPatientRadiology } from '../model/in-patient-radiology.map';
import { InPatientRadiologyService } from './services/in-patient-radiology.service';
@Component({
  selector: 'hpms-in-patient-radiology',
  templateUrl: './in-patient-radiology.component.html',
  styleUrls: ['./in-patient-radiology.component.scss'],
  providers: [InPatientRadiologyService]
})
export class InPatientRadiologyComponent extends BaseFields implements OnInit {
  @Input() bookingId: number;
  @Input() set patientId(id: number) {
    if (id) {
      this._patientId = id;
      this.ngOnInit();
    }
  }
  @Input() set isDischarged(discharged: boolean) {
    this._discharged = discharged;
  }
  allGridData: InPatientRadiology[] = [];
  editData: InPatientRadiology = <InPatientRadiology>{};
  private _patientId: number;
  private _discharged: boolean;
  displayModal = false;
  constructor(private inPatientRadiologyService: InPatientRadiologyService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    if (!this.patientId) {
      return;
    }
    this.defineGridConfig();
    this.loadGrid();
  }
  get patientId() {
    return this._patientId;
  }
  get isDischarged(): boolean {
    return this._discharged;
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as InPatientRadiology;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.inPatientRadiologyService.delete(this.editData?.iprid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.inPatientRadiologyService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.inPatientRadiologyService.getAll(this.patientId).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <InPatientRadiology>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
}
