import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { UtilityServiceMaster } from 'app-hpms/app-utility-bill-management/model/utility-service-master';
import { UtilityServices } from 'app-hpms/app-utility-bill-management/model/utility-services';
import { UtilityMasterService } from 'app-hpms/app-utility-bill-management/services/utility-master.service';
import { UtilityServicesService } from 'app-hpms/app-utility-bill-management/services/utility-services.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';

@Component({
  selector: 'hpms-utility-services',
  templateUrl: './utility-services.component.html',
  styleUrls: ['./utility-services.component.scss']
})
export class UtilityServicesComponent implements OnInit {
  editData: UtilityServices = <UtilityServices>{};
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  allGridData: UtilityServices[] = [];
  serviceMasterList: UtilityServiceMaster[] = [];
  displayModal = false;
  private tempAllGridData: UtilityServices[] = [];
  constructor(
    private utilityMasterService: UtilityMasterService,
    private utilityServicesService: UtilityServicesService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  ngOnInit(): void {
    this.utilityMasterService.all().subscribe(x => (this.serviceMasterList = x));
    this.loadGrid();
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <UtilityServices>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  deleteServices(item: UtilityServices) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.utilityServicesService.delete(this.editData.id))
      )
      .subscribe(() => this.loadGrid());
  }
  editServices(editData: UtilityServices) {
    this.editData = editData;
    this.openDialog(false);
  }
  searchServices($event) {
    const searchText = $event?.target?.value;
    if (searchText) {
      this.allGridData = this.tempAllGridData?.filter(
        x =>
          x?.name?.toLowerCase()?.indexOf(searchText?.toLowerCase()) > -1 || x?.serviceNumber?.toLowerCase() === searchText?.toLowerCase()
      );
      return;
    }
    this.allGridData = this.tempAllGridData;
  }

  searchServicesByMasterId(id: string) {
    const masterId = parseInt(id);
    if (masterId > 0) {
      this.allGridData = this.tempAllGridData?.filter(x => x?.masterId === masterId);
      return;
    }
    this.allGridData = this.tempAllGridData;
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
  private loadGrid() {
    this.allGridData = [];
    this.utilityServicesService.all().subscribe(response => {
      if (Extension.isValidObject(response)) {
        this.allGridData = response;
        this.tempAllGridData = response;
      }
    });
  }
}
