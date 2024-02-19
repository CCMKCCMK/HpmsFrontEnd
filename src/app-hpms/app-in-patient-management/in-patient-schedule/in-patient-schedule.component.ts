import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { InPatientSchedule } from '../model/in-patient-schedule.model';
import { InPatientScheduleService } from './services/in-patient-schedule.service';

@Component({
  selector: 'hpms-in-patient-schedule',
  templateUrl: './in-patient-schedule.component.html',
  styleUrls: ['./in-patient-schedule.component.scss'],
  providers: [InPatientScheduleService]
})
export class InPatientScheduleComponent extends BaseFields implements OnInit {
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
  allGridData: InPatientSchedule[] = [];
  editData: InPatientSchedule = <InPatientSchedule>{};
  private _patientId: number;
  private _discharged: boolean;
  displayModal = false;
  constructor(private inPatientScheduleService: InPatientScheduleService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as InPatientSchedule;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.inPatientScheduleService.delete(this.editData?.ipsid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.inPatientScheduleService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.inPatientScheduleService.getAll(this.patientId).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <InPatientSchedule>{};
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
