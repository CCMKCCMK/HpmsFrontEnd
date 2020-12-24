import { PrescriptionTemplateService } from './services/prescription-template.service';
import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { DrugFrequency } from 'app-hpms/app-admin/prescription-management/model/drug-frequency.model';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { PrescriptionTemplate } from './prescription-template/model/prescription-template';
import { PrescriptionTemplateConstants } from './constants/prescription-template-constants';
import { forkJoin } from 'rxjs';
import { concatMap, filter, map } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { PrescriptionTemplateSearch } from 'app-hpms/constants/query-filter.constant';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-view-prescription-template',
  templateUrl: './view-prescription-template.component.html',
  styleUrls: ['./view-prescription-template.component.scss'],
  providers: [PrescriptionTemplateService]
})
export class ViewPrescriptionTemplateComponent extends BaseFields implements OnInit {
  allPrescriptionDetails: PrescriptionTemplate[] = [];
  editPrescription: PrescriptionTemplate = <PrescriptionTemplate>{};
  contextMenuItems = [];
  drug: Drugs = <Drugs>{};
  frequency: DrugFrequency = <DrugFrequency>{};
  private _modalId = '';
  constructor(
    private prescriptionTemplateService: PrescriptionTemplateService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService
  ) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
  }
  searchClick($event: { id: QueryFilterAttribute; value: any }) {
    const queryFilterAttribute = $event.id;
    this.filterValue = $event.value;
    this.loadPrescription(queryFilterAttribute);
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editPrescription = selectedRow.data as PrescriptionTemplate;
    if (selectedRow.action === PrescriptionTemplateConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PrescriptionTemplateConstants.message.confirmation.deleteHeader,
          PrescriptionTemplateConstants.message.confirmation.deleteMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.prescriptionTemplateService.delete(this.editPrescription.prescTempId))
        )
        .subscribe(() => {
          this.loadPrescription(QueryFilterAttribute.none);
        });
      return;
    }
    const createNewPrescription = selectedRow.action === ContextMenuConstants.Ids.GeneratePrescriptionFromTemplate;
    this.openDialog(false, createNewPrescription);
  }
  private defineGridConfig() {
    this.prescriptionTemplateService.getGridSettings().subscribe(columnDefinition => {
      this.columnDefinition = columnDefinition;
    });
  }
  loadPrescription(queryFilterAttribute: QueryFilterAttribute) {
    this.allPrescriptionDetails = [];
    this.prescriptionTemplateService.loadAllPrescriptionTemplateById(queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allPrescriptionDetails = req;
    });
  }
  get modalId(): string {
    return this._modalId;
  }
  openDialog(isNew: boolean, createPatientPrescription: boolean): void {
    this._modalId = '';
    if (isNew) {
      this.editPrescription = <PrescriptionTemplate>{};
    }
    forkJoin([this.loadDrugs(), this.loadDrugFrequency()])
      .pipe(
        filter(response => response && Extension.isValidObject(response[0]) && Extension.isValidObject(response[1])),
        map(response => {
          this.openPrescription(response, createPatientPrescription);
        })
      )
      .subscribe();
  }
  openNewDrugDialog() {
    this._modalId = '';
    this.openModel('drugModel');
  }
  openNewDrugFrequency() {
    this._modalId = '';
    this.openModel('frequencyModal');
  }
  private loadDefaults() {
    this.contextMenuItems = this.hpmsContextMenuService.PrescriptionTemplate;
    this.searchList = PrescriptionTemplateSearch;
    this.defineGridConfig();
    this.loadPrescription(QueryFilterAttribute.none);
  }
  onModalClose($event) {
    this._modalId = '';
    if ($event?._modalId === 'prescriptionTemplateModal') {
      this.loadPrescription(QueryFilterAttribute.none);
    }
  }
  get prescriptionData() {
    return this.editPrescription;
  }
  get hasPrescriptionFields() {
    return (
      this.editPrescription?.prescTempId > 0 &&
      this.editPrescription?.allFrequency &&
      this.editPrescription?.allFrequency.length > 0 &&
      this.editPrescription?.allDrugs &&
      this.editPrescription?.allDrugs.length > 0
    );
  }
  private loadDrugs() {
    return this.prescriptionTemplateService.loadAllDrugs();
  }
  private loadDrugFrequency() {
    return this.prescriptionTemplateService.getAllDrugFrequency();
  }
  private openPrescription(response: any[], createNewPrescription) {
    this.editPrescription.allDrugs = response[0];
    this.editPrescription.allFrequency = response[1];
    const buttonId = createNewPrescription ? 'prescriptionModal' : 'prescriptionTemplateModal';
    this.openModel(buttonId);
  }
  private openModel(modalId: string) {
    setTimeout(() => {
      this._modalId = modalId;
    }, 300);
  }
}
