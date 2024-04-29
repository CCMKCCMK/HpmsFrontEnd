import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { HospitalBedService } from '../bed/services/hospital-bed.service';
import { PatientBedMap } from '../model/patient-bed-map.model';
import { PatientBedMapService } from './services/patient-bed-map.service';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';

@Component({
  selector: 'hpms-patient-bed-map',
  templateUrl: './patient-bed-map.component.html',
  styleUrls: ['./patient-bed-map.component.scss'],
  providers: [PatientBedMapService, HospitalBedService]
})
export class PatientBedMapComponent extends BaseFields implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  @Input() loadByPatientId: boolean;
  @Input() selectedAdmissionDate: any;
  @Input() selectedDischargeDate: any;
  @Input() set isDischarged(discharged: boolean) {
    this._discharged = discharged;
  }
  allGridData: PatientBedMap[] = [];
  allHospitalBlocks: PatientBedMap[] = [];
  editItem: PatientBedMap = <PatientBedMap>{};
  displayModal: boolean = false;
  private _discharged: boolean;
  constructor(
    private patientBedMapService: PatientBedMapService,
    private hospitalBedService: HospitalBedService,
    private confirmDialogService: ConfirmDialogService,
    private snackBarService: SnackBarService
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
    this.editItem = selectedRow.data as PatientBedMap;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.patientBedMapService.delete(this.editItem.pbid)),
          concatMap(() => this.hospitalBedService.UpdateBedOccupancy(this.editItem.bedid, false))
        )
        .subscribe(() => this.loadPatientBedMaps());
      return;
    }
    if (this.editItem?.isvaccated) {
      this.snackBarService.infoNotification('', 'Patient already discharged ,unable to edit');
      return;
    }
    this.openDialog(true);
  }
  get isDischarged(): boolean {
    return this._discharged;
  }
  openDialog(isEdit): void {
    if (!isEdit) {
      this.editItem = <PatientBedMap>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadPatientBedMaps();
    }
  }

  private defineGridConfig() {
    this.patientBedMapService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadPatientBedMaps() {
    this.allGridData = [];
    if (this.loadByPatientId) {
      this.patientBedMapService.getAllByPatientId(this.patientId).subscribe(req => {
        this.allGridData = req;
      });
      return;
    }
    this.patientBedMapService
      .getAllByPatientBookingId(this.patientId, this.bookingId, Extension.ToEstDate(this.selectedDischargeDate))
      .subscribe(req => {
        this.allGridData = req;
      });
  }
}
