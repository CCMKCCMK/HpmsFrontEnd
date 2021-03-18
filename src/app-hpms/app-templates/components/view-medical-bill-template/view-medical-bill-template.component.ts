import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { DrugsService } from 'app-hpms/app-hospital/view-drugs/services/drugs.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { SearchMedicineAndLabTemplate } from 'app-hpms/constants/query-filter.constant';
import { filter, concatMap, tap, delay } from 'rxjs/operators';
import { MedicalBillTemplateConstants } from './constants/medical-bill-template-constants';
import { MedicalBillTemplate } from './medical-bill-template/model/medical-bill-template';
import { MedicalBillTemplateService } from './services/medical-bill-template.service';

@Component({
  selector: 'hpms-view-medical-bill-template',
  templateUrl: './view-medical-bill-template.component.html',
  styleUrls: ['./view-medical-bill-template.component.scss'],
  providers: [MedicalBillTemplateService]
})
export class ViewMedicalBillTemplateComponent extends BaseFields implements OnInit {
  allGridData: MedicalBillTemplate[] = [];
  editItem: MedicalBillTemplate = <MedicalBillTemplate>{};
  drug: Drugs = <Drugs>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.none;
  private _displayId = '';
  private _showDrug = false;
  constructor(
    private medicalBillTemplateService: MedicalBillTemplateService,
    private confirmDialogService: ConfirmDialogService,
    private drugsService: DrugsService,
    private hpmsContextMenuService: HpmsContextMenuService
  ) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig();
    this.loadDefault();
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadMedicalBillTemplate();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as MedicalBillTemplate;
    if (selectedRow.action === MedicalBillTemplateConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          MedicalBillTemplateConstants.message.confirmation.deletHeader,
          MedicalBillTemplateConstants.message.confirmation.deleteMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.medicalBillTemplateService.delete(this.editItem.templateId))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this._displayId = '';
    if (selectedRow.action === ContextMenuConstants.Ids.GenerateMedicalBillTemplate) {
      this.openDialog(false, false);
      return;
    }
    this.openDialog(false, true);
  }
  get showDrug() {
    return this._showDrug;
  }

  loadMedicalBillTemplate() {
    this.allGridData = [];
    this.medicalBillTemplateService.loadMedicalBills(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isNew: boolean, isTemplate): void {
    if (isNew) {
      this.editItem = <MedicalBillTemplate>{};
    }
    this.loadDrugs()
      .pipe(
        filter(response => response && response.length > 0),
        tap(response => {
          this.editItem.allDrugs = response;
          this._displayId = isTemplate ? 'mbillTemplateModel' : 'mbillModel';
        }),
        delay(300)
      )
      .subscribe();
  }
  openNewDrugDialog() {
    this._showDrug = false;
    setTimeout(() => {
      this._showDrug = true;
    }, 300);
  }

  get displayId() {
    return this._displayId;
  }

  onModalClose($event) {
    this._displayId = '';
    this._showDrug = false;
    if ($event?.id === 'mbillTemplateModel') {
      this.loadDefault();
    }
  }

  private loadDefault() {
    this.contextMenuItems = this.hpmsContextMenuService.MedicalBillTemplate;
    this.searchList = SearchMedicineAndLabTemplate;
    this.loadMedicalBillTemplate();
  }
  private loadDrugs() {
    return this.drugsService.loadDrugsDdl();
  }
  private loadColumnConfig() {
    this.medicalBillTemplateService.getGridSettings().subscribe(column => {
      this.columnDefinition = column;
    });
  }
}
