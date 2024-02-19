import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { InPatientDoctorsMap } from '../model/in-patient-doctors-map.model';
import { InPatientDoctorMapService } from './services/in-patient-doctors-map.service';

@Component({
  selector: 'hpms-in-patient-doctors-map',
  templateUrl: './in-patient-doctors-map.component.html',
  styleUrls: ['./in-patient-doctors-map.component.scss'],
  providers: [InPatientDoctorMapService]
})
export class InPatientDoctorsMapComponent extends BaseFields implements OnInit {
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
  allGridData: InPatientDoctorsMap[] = [];
  editData: InPatientDoctorsMap = <InPatientDoctorsMap>{};
  private _patientId: number;
  private _discharged: boolean;
  displayModal = false;
  constructor(private inPatientDoctorMapService: InPatientDoctorMapService, private confirmDialogService: ConfirmDialogService) {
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
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as InPatientDoctorsMap;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.inPatientDoctorMapService.delete(this.editData.dsrid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  get isDischarged(): boolean {
    return this._discharged;
  }
  private defineGridConfig() {
    this.inPatientDoctorMapService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.inPatientDoctorMapService.getAll(this.patientId).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <InPatientDoctorsMap>{};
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
