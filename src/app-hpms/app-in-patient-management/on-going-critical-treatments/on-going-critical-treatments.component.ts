import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { OnGoingCriticalTreatments } from '../model/on-going-critical-treatments.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { OnGoingCriticalTreatmentsService } from '../Services/on-going-critical-treatments.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-on-going-critical-treatments',
  templateUrl: './on-going-critical-treatments.component.html',
  styleUrls: ['./on-going-critical-treatments.component.scss']
})
export class OnGoingCriticalTreatmentsComponent extends BaseFields implements OnInit {
  allGridData: OnGoingCriticalTreatments[] = [];
  editData: OnGoingCriticalTreatments = <OnGoingCriticalTreatments>{};
  displayModal = false;
  constructor(
    private onGoingCriticalTreatmentsService: OnGoingCriticalTreatmentsService,
    private confirmDialogService: ConfirmDialogService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    super();
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.critialIllness);
  }

  ngOnInit(): void {
    this.defineGridConfig();
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as OnGoingCriticalTreatments;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.onGoingCriticalTreatmentsService.delete(this.editData.id))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.onGoingCriticalTreatmentsService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.allGridData = [];
    this.onGoingCriticalTreatmentsService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    if (isNew) {
      this.editData = <OnGoingCriticalTreatments>{};
    }
    this.displayModal = false;
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
}
