import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { OperationTheaterPatientMap } from '../model/operation-theater-patient-map.model';
import { PatientOperationTheaterMapService } from './services/patient-operation-theater-map.service';

@Component({
  selector: 'hpms-patient-operation-theater-map',
  templateUrl: './patient-operation-theater-map.component.html',
  styleUrls: ['./patient-operation-theater-map.component.scss'],
  providers: [PatientOperationTheaterMapService]
})
export class PatientOperationTheaterMapComponent extends BaseFields implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  @Input() loadByPatientId: boolean;
  @Input() set isDischarged(discharged: boolean) {
    this._discharged = discharged;
  }
  allGridData: OperationTheaterPatientMap[] = [];
  allHospitalBlocks: OperationTheaterPatientMap[] = [];
  editItem: OperationTheaterPatientMap = <OperationTheaterPatientMap>{};
  displayModal: boolean = false;
  private _discharged: boolean;
  constructor(
    private patientOperationTheaterMapService: PatientOperationTheaterMapService,
    private confirmDialogService: ConfirmDialogService
  ) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadPatientBedMaps();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as OperationTheaterPatientMap;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.patientOperationTheaterMapService.delete(this.editItem.optmapid))
        )
        .subscribe(() => this.loadPatientBedMaps());
      return;
    }
    this.openDialog(true);
  }

  openDialog(isEdit): void {
    if (!isEdit) {
      this.editItem = <OperationTheaterPatientMap>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadPatientBedMaps();
    }
  }

  get isDischarged(): boolean {
    return this._discharged;
  }
  get enableEditButton(): boolean {
    return !this.loadByPatientId || !this._discharged;
  }
  private defineGridConfig() {
    this.patientOperationTheaterMapService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadPatientBedMaps() {
    this.allGridData = [];
    if (this.loadByPatientId) {
      this.patientOperationTheaterMapService.getAllByPatientId(this.patientId).subscribe(req => {
        this.allGridData = req;
      });
      return;
    }
    this.patientOperationTheaterMapService.getAllByPatientBookingId(this.patientId, this.bookingId).subscribe(req => {
      this.allGridData = req;
    });
  }
}
