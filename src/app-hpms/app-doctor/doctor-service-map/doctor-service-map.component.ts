import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter } from 'rxjs/operators';
import { DoctorServiceMapService } from './services/doctor-service-map.service';
import { DoctorsServicesMap } from '../model/doctors-services-map.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Component({
  selector: 'hpms-doctor-service-map',
  templateUrl: './doctor-service-map.component.html',
  styleUrls: ['./doctor-service-map.component.scss'],
  providers: [DoctorServiceMapService]
})
export class DoctorServiceMapComponent extends BaseFields implements OnInit {
  allGridData: DoctorsServicesMap[] = [];
  editData: DoctorsServicesMap = <DoctorsServicesMap>{};
  displayModal = false;
  constructor(private doctorServiceMapService: DoctorServiceMapService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as DoctorsServicesMap;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.doctorServiceMapService.delete(this.editData.dsrid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.doctorServiceMapService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.doctorServiceMapService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <DoctorsServicesMap>{};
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
