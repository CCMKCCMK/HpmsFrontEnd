import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { InPatientNurseMap } from '../model/in-patient-nurse-map.model';
import { PatientNurseMapService } from './services/patient-nurse-map.service';

@Component({
  selector: 'hpms-patient-nurse-map',
  templateUrl: './patient-nurse-map.component.html',
  styleUrls: ['./patient-nurse-map.component.scss'],
  providers: [PatientNurseMapService]
})
export class PatientNurseMapComponent extends BaseFields implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  @Input() loadByPatientId: boolean;
  @Input() loadAllPatients: boolean;
  @Input() set isDischarged(discharged: boolean) {
    this._discharged = discharged;
  }
  allGridData: InPatientNurseMap[] = [];
  editItem: InPatientNurseMap = <InPatientNurseMap>{};
  displayModal: boolean = false;
  private _discharged: boolean;
  constructor(private patientNurseMapService: PatientNurseMapService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadDefault();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as InPatientNurseMap;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.patientNurseMapService.delete(this.editItem.ipnmapid))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this.openDialog(true);
  }
  openDialog(isEdit: boolean): void {
    if (!isEdit) {
      this.editItem = <InPatientNurseMap>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadDefault();
    }
  }
  get isDischarged(): boolean {
    return this._discharged;
  }

  private defineGridConfig() {
    this.patientNurseMapService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.allGridData = [];
    if (this.loadAllPatients) {
      this.patientNurseMapService.getAll().subscribe(req => {
        this.allGridData = req;
      });
      return;
    }
    if (this.loadByPatientId && this.patientId) {
      this.patientNurseMapService.getAllByPatientId(this.patientId).subscribe(req => {
        this.allGridData = req;
      });
      return;
    }
    if (this.patientId && this.bookingId) {
      this.patientNurseMapService.getAllByPatientBookingId(this.patientId, this.bookingId).subscribe(req => {
        this.allGridData = req;
      });
      return;
    }
  }
}
