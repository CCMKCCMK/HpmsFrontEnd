import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { MedicineMasterService } from './services/medicine-master.service';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter, tap } from 'rxjs/operators';
import { MedicineMaster } from './model/medicine-master.model';
import { MedicineMasterConstant } from './constants/medicine-master.constant';
import { PrescriptionTemplateSearch as NameSearch } from 'app-hpms/constants/query-filter.constant';
@Component({
  selector: 'hpms-medicine-list',
  templateUrl: './medicine-list.component.html',
  styleUrls: ['./medicine-list.component.scss'],
  providers: [MedicineMasterService]
})
export class MedicineListComponent extends BaseFields implements OnInit {
  allGridData: MedicineMaster[] = [];
  editData: MedicineMaster = <MedicineMaster>{};
  displayModal = false;
  constructor(private medicineMasterService: MedicineMasterService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.searchList = NameSearch;
    this.defineGridConfig();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as MedicineMaster;
    if (selectedRow.action === MedicineMasterConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(MedicineMasterConstant.message.confirmation.deleteHeader, MedicineMasterConstant.message.confirmation.message)
        .pipe(
          filter(value => value),
          concatMap(() => this.medicineMasterService.delete(this.editData.mid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  searchClick($event) {
    this.filterValue = $event?.value;
    this.loadGrid();
  }
  private defineGridConfig() {
    this.medicineMasterService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <MedicineMaster>{};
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
  private loadGrid() {
    this.medicineMasterService.getAll(this.filterValue).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
