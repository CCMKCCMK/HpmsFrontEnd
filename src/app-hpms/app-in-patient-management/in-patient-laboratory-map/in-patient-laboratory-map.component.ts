import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, filter } from 'rxjs/operators';
import { InPatientLaboratoryMap } from '../model/in-patient-laboratory-map.model';
import { InPatientLaboratoryMapService } from './services/in-patient-laboratory-map.service';
@Component({
  selector: 'hpms-in-patient-laboratory-map',
  templateUrl: './in-patient-laboratory-map.component.html',
  styleUrls: ['./in-patient-laboratory-map.component.scss'],
  providers: [InPatientLaboratoryMapService]
})
export class InPatientLaboratoryMapComponent extends BaseFields implements OnInit {
  @Input() set patientId(id: number) {
    this._patientId = id;
  }
  allGridData: InPatientLaboratoryMap[] = [];
  editData: InPatientLaboratoryMap = <InPatientLaboratoryMap>{};
  private _patientId: number;
  displayModal = false;
  constructor(private inPatientLaboratoryMapService: InPatientLaboratoryMapService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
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
    this.editData = selectedRow.data as InPatientLaboratoryMap;
    if (selectedRow.action === 'NotificationConfigConstant.action.delete') {
      this.confirmDialogService
        .confirmDialog(
          '  NotificationConfigConstant.message.confirmation.deleteHeader',
          ' NotificationConfigConstant.message.confirmation.message'
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.inPatientLaboratoryMapService.delete(this.editData?.iprid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.inPatientLaboratoryMapService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.inPatientLaboratoryMapService.getAll(this.patientId).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <InPatientLaboratoryMap>{};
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
