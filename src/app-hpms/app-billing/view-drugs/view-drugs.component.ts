import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Drugs } from './drugs/model/drugs';
import { DrugsConstants } from './constants/drugs-constants';
import { DrugsService } from './services/drugs.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, filter } from 'rxjs/operators';
import { SearchListDrugs } from 'app-hpms/constants/query-filter.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-view-drugs',
  templateUrl: './view-drugs.component.html',
  styleUrls: ['./view-drugs.component.scss']
})
export class ViewDrugsComponent extends BaseFields implements OnInit {
  @Input() allowEdit: boolean = true;
  allDrugDetails: Drugs[] = [];
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  editDrug: Drugs;
  private _displayModal = false;
  constructor(private drugsService: DrugsService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editDrug = selectedRow.data as Drugs;
    if (selectedRow.action === DrugsConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(DrugsConstants.message.confirmation.deleteDrugHeader, DrugsConstants.message.confirmation.deleteDrugMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.drugsService.deleteDrug(this.editDrug.drugId))
        )
        .subscribe(() => this.loadDrugs());
      return;
    }
    this.openDialog(false);
  }
  get displayModal() {
    return this._displayModal;
  }
  loadDrugs() {
    this.allDrugDetails = [];
    this.drugsService.loadDrugs(this.queryFilter, this.filterValue).subscribe(req => {
      this.allDrugDetails = req;
    });
  }
  openDialog(isNew) {
    this._displayModal = false;
    if (isNew) {
      this.editDrug = <Drugs>{ drugId: 0 };
    }
    setTimeout(() => {
      this._displayModal = true;
    }, 300);
  }
  searchItems($event) {
    this.queryFilter = $event?.id as QueryFilterAttribute;
    this.filterValue = $event?.value;
    this.loadDrugs();
  }
  get drugsDataSource() {
    return this.editDrug;
  }
  onModalClose() {
    this._displayModal = false;
    this.loadDrugs();
  }
  private defineGridConfig() {
    this.drugsService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewDrugs.columnConfig;
      }
    });
  }
  private loadDefaults() {
    this.searchList = SearchListDrugs;
    this.filterValue = '';
    this.defineGridConfig();
    this.loadDrugs();
  }
}
