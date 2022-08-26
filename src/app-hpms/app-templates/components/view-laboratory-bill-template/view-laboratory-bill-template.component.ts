import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { LabMedicalTests } from 'app-hpms/app-hospital/view-medical-tests/model/lab-medical-tests';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { SearchMedicineAndLabTemplate } from 'app-hpms/constants/query-filter.constant';
import { filter, concatMap, tap, delay } from 'rxjs/operators';
import { MedicalBillTemplateConstants } from '../view-medical-bill-template/constants/medical-bill-template-constants';
import { LaboratoryBillTemplate } from './laboratory-bill-template/model/laboratory-bill-template';
import { LaboratoryTemplateBillsService } from './services/laboratory-template-bills.service';

@Component({
  selector: 'hpms-view-laboratory-bill-template',
  templateUrl: './view-laboratory-bill-template.component.html',
  styleUrls: ['./view-laboratory-bill-template.component.scss'],
  providers: [LaboratoryTemplateBillsService]
})
export class ViewLaboratoryBillTemplateComponent extends BaseFields implements OnInit {
  allGridData: LaboratoryBillTemplate[] = [];
  editItem: LaboratoryBillTemplate = <LaboratoryBillTemplate>{};
  test: LabMedicalTests = <LabMedicalTests>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  grandTotal: number;
  private _displayId = '';
  private _showMedicalTest = false;
  constructor(
    private laboratoryTemplateBillsService: LaboratoryTemplateBillsService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.LaboratoryBillTemplate;
    this.defineGridConfig();
    this.loadDefault();
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadLaboratoryBill();
  }
  get showMedicalTest() {
    return this._showMedicalTest;
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as LaboratoryBillTemplate;
    if (selectedRow.action === MedicalBillTemplateConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          MedicalBillTemplateConstants.message.confirmation.deletHeader,
          MedicalBillTemplateConstants.message.confirmation.deleteMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.laboratoryTemplateBillsService.delete(this.editItem.templateId))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this._displayId = '';
    if (selectedRow.action === ContextMenuConstants.Ids.GenerateLaboratoryBillTemplate) {
      this.openDialog(false, false);
      return;
    }
    this.openDialog(false, true);
  }
  loadLaboratoryBill() {
    this.allGridData = [];
    this.laboratoryTemplateBillsService.loadLaboratoryBills(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isNew: boolean, isTemplate: boolean): void {
    if (isNew) {
      this.editItem = <LaboratoryBillTemplate>{};
    }
    this.loadMedicalTests()
      .pipe(
        filter(response => Extension.isValidObject(response)),
        tap(response => {
          this.editItem.allTests = response;
          this._displayId = isTemplate ? 'billTemplateModel' : 'billModel';
        }),
        delay(300)
      )
      .subscribe();
  }
  OpenNewTest() {
    this._showMedicalTest = true;
  }
  get displayId() {
    return this._displayId;
  }

  get labBillData() {
    return this.editItem;
  }
  onModalClose($event) {
    this._showMedicalTest = false;
    this._displayId = '';
    if ($event?.id === 'billTemplateModel') {
      this.loadDefault();
    }
  }

  private defineGridConfig() {
    this.laboratoryTemplateBillsService.getGridSettings().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.contextMenuItems = this.hpmsContextMenuService.LaboratoryBillTemplate;
    this.searchList = SearchMedicineAndLabTemplate;
    this.loadLaboratoryBill();
  }
  private loadMedicalTests() {
    return this.laboratoryTemplateBillsService.loadAllMedicalTestDdl();
  }
}
