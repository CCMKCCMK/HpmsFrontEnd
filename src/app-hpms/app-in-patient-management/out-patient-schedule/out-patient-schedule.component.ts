import { Component, Input, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { OutPatientSchedule } from './model/out-patient-schedule.model';
import { OutPatientScheduleService } from './services/out-patient-schedule.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';

@Component({
  selector: 'hpms-out-patient-schedule',
  templateUrl: './out-patient-schedule.component.html',
  styleUrls: ['./out-patient-schedule.component.scss'],
  providers: [OutPatientScheduleService]
})
export class OutPatientScheduleComponent extends BaseFields implements OnInit {
  @Input() bookingId: number;
  @Input() set patientId(id: number) {
    this._patientId = id;
  }
  @Input() set isDischarged(discharged: boolean) {
    this._discharged = discharged;
  }
  allGridData: OutPatientSchedule[] = [];
  editData: OutPatientSchedule = <OutPatientSchedule>{};
  private _patientId: number;
  private _discharged: boolean;
  displayModal = false;
  constructor(private outPatientScheduleService: OutPatientScheduleService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as OutPatientSchedule;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.outPatientScheduleService.delete(this.editData?.opsid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.outPatientScheduleService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.outPatientScheduleService.getAll(this.patientId, this.bookingId).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <OutPatientSchedule>{};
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
