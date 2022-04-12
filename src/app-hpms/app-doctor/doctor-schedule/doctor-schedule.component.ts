import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter } from 'rxjs/operators';
import { DoctorScheduleService } from './services/doctor-schedule.service';
import { DoctorsSchedule } from '../model/doctors-schedule.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Component({
  selector: 'hpms-doctor-schedule',
  templateUrl: './doctor-schedule.component.html',
  styleUrls: ['./doctor-schedule.component.scss'],
  providers: [DoctorScheduleService]
})
export class DoctorScheduleComponent extends BaseFields implements OnInit {
  allGridData: DoctorsSchedule[] = [];
  editData: DoctorsSchedule = <DoctorsSchedule>{};
  displayModal = false;
  constructor(private doctorScheduleService: DoctorScheduleService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as DoctorsSchedule;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.doctorScheduleService.delete(this.editData.id))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.doctorScheduleService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.doctorScheduleService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <DoctorsSchedule>{};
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
