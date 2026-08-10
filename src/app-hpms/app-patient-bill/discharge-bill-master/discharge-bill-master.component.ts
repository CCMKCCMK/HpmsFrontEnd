import { Component, OnInit } from '@angular/core';
import { DischargeBillMaster } from './model/discharge-bill-master.model';
import { ActivatedRoute } from '@angular/router';
import { DischargeBillMasterService } from './service/discharge-bill-master.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DischargeBillFilters } from 'app-hpms/constants/query-filter.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';

@Component({
  selector: 'hpms-discharge-bill-master',
  templateUrl: './discharge-bill-master.component.html',
  styleUrls: ['./discharge-bill-master.component.scss'],
  providers: [DischargeBillMasterService]
})
export class DischargeBillMasterComponent extends BaseFields implements OnInit {
  allGridData: DischargeBillMaster[] = [];
  editData: DischargeBillMaster = <DischargeBillMaster>{};
  displayModal = false;
  contextMenuItems: GridContextMenu[] = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.none;
  private _patientId: number;
  private _bookingId: number;
  showAiSalesModal = false;

  toggleAiSalesModal() {
    this.showAiSalesModal = !this.showAiSalesModal;
  }
  constructor(
    private route: ActivatedRoute,
    private dischargeBillMasterService: DischargeBillMasterService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService
  ) {
    super();
  }
  get patientId(): number {
    return this._patientId;
  }
  get bookingId(): number {
    return this._bookingId;
  }
  ngOnInit(): void {
    this._patientId = parseInt(this.route.snapshot.paramMap.get('patientId'));
    this._bookingId = parseInt(this.route.snapshot.paramMap.get('bookingId'));
    this.contextMenuItems = this.hpmsContextMenuService.ItemDetailsContext;
    this.searchList = DischargeBillFilters;
    this.defineGridConfig();
    this.queryFilterAttribute = QueryFilterAttribute.bookingId;
    this.filterValue = this._bookingId;
    this.loadGrid();
  }

  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as DischargeBillMaster;
    if (this.actionType === ContextMenuConstants.Ids.ItemDetails) {
      this.dischargeBillMasterService.redirectToDetail(this.editData?.id, this.patientId, this.bookingId);
      return;
    }
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.dischargeBillMasterService.delete(this.editData.id))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <DischargeBillMaster>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }

  private defineGridConfig() {
    this.dischargeBillMasterService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.dischargeBillMasterService.getAll(this.queryFilterAttribute, this.filterValue).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
