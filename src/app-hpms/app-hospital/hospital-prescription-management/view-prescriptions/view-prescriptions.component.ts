import { Component, OnInit } from '@angular/core';
import { DoctorsPrescription } from './prescription/model/doctor-prescription';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { PrescriptionService } from './services/prescription.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PrescriptionConstants } from './constants/prescription-constants';
import { filter, map, delay, tap, concatMap } from 'rxjs/operators';
import { PrescriptionSearch } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { forkJoin } from 'rxjs';
import { Extension } from '@shared/extensions/extension';
import { DrugFrequency } from 'app-hpms/app-admin/prescription-management/model/drug-frequency.model';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { MedicalBilling } from 'app-hpms/app-hospital/view-medical-bills/model/medical-billing';
import { MedicalBillService } from 'app-hpms/app-hospital/view-medical-bills/services/medical-bill.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { PrescriptionPrintHelperService } from './services/prescription-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HelperService } from '@shared/services/helper.service';
import { PermissionService } from 'app-hpms/services/permission.service';

@Component({
  selector: 'hpms-view-prescriptions',
  templateUrl: './view-prescriptions.component.html',
  styleUrls: ['./view-prescriptions.component.scss'],
  providers: [PrescriptionService, MedicalBillService, PrescriptionPrintHelperService]
})
export class ViewPrescriptionsComponent extends BaseFields implements OnInit {
  allPrescriptionDetails: DoctorsPrescription[] = [];
  editPrescription: DoctorsPrescription = <DoctorsPrescription>{};
  contextMenuItems = [];
  drug: Drugs = <Drugs>{};
  frequency: DrugFrequency = <DrugFrequency>{};
  medicalBillData: MedicalBilling = <MedicalBilling>{};
  private _showMedicalBill = false;
  private _modalId = '';
  constructor(
    private prescriptionService: PrescriptionService,
    private fieldHelperService: FieldHelperService,
    private confirmDialogService: ConfirmDialogService,
    private prescriptionPrintHelperService: PrescriptionPrintHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private medicalBillService: MedicalBillService,
    private helperService: HelperService,
    private permisssionService: PermissionService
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
    this.editPrescription = selectedRow.data as DoctorsPrescription;
    if (selectedRow.action === PrescriptionConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(PrescriptionConstants.message.confirmation.deleteHeader, PrescriptionConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.prescriptionService.delete(this.editPrescription.prescId))
        )
        .subscribe(() => {
          this.setCurrentDateFilter();
          this.loadPrescription(QueryFilterAttribute.createdDate);
        });
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.ViewPatientPrescription) {
      this.openPrintDialog();
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.CreatePatientMedicalBilling) {
      this.openMedicalBill();
      return;
    }
    this.openDialog(false);
  }
  openPrintDialog() {
    if (this.editPrescription.prescId && this.editPrescription.prescId > 0) {
      this.loadPrescriptionDetailById().subscribe(details => {
        this.editPrescription.doctorsPrescriptionDetails = details;
        this.prescriptionPrintHelperService.print(this.editPrescription, PrintAction.open);
      });

      return;
    }
  }
  loadPrescription(queryFilterAttribute: QueryFilterAttribute) {
    this.allPrescriptionDetails = [];
    this.prescriptionService.loadAllPrescriptionsById(queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allPrescriptionDetails = req;
    });
  }
  openDialog(isNew): void {
    if (isNew) {
      this.editPrescription = <DoctorsPrescription>{};
    }
    forkJoin([this.loadDrugs(), this.loadDrugFrequency()])
      .pipe(
        filter(response => response && Extension.isValidObject(response[0]) && Extension.isValidObject(response[1])),
        map(response => {
          this.openNewPrescription(response);
        })
      )
      .subscribe();
  }
  openNewDrugFrequency() {
    this._modalId = '';
    this.openModal('frequencyModal');
  }
  get showMedicalBill() {
    return this._showMedicalBill;
  }
  get modalId() {
    return this._modalId;
  }
  onModalClose($event) {
    this._modalId = '';
    this._showMedicalBill = false;
    if ($event?.id === 'prescriptionModal') {
      this.setCurrentDateFilter();
      this.loadPrescription(QueryFilterAttribute.createdDate);
    }
  }
  setCurrentDateFilter() {
    this.filterValue = this.fieldHelperService.formatDateValue(new Date());
  }
  get prescriptionData() {
    return this.editPrescription;
  }
  private loadPrescriptionDetailById() {
    return this.prescriptionService.loadPrescriptionDetailsById(this.editPrescription?.prescId);
  }
  private loadDefaults() {
    this.contextMenuItems =
      !this.helperService?.appGeneralSettings?.hasPharmacy || this.permisssionService.isPatient
        ? this.hpmsContextMenuService.PatientHistory.splice(0, 1)
        : this.hpmsContextMenuService.PatientHistory;
    this.searchList = PrescriptionSearch;
    this.defineGridConfig();
    this.setCurrentDateFilter();
    this.loadPrescription(QueryFilterAttribute.createdDate);
  }
  private defineGridConfig() {
    this.prescriptionService.getGridSettings().subscribe(columnDefinition => {
      this.columnDefinition = columnDefinition;
    });
  }
  private loadDrugs() {
    return this.prescriptionService.loadMedicines();
  }
  private loadDrugFrequency() {
    return this.prescriptionService.getAllDrugFrequency();
  }
  private openNewPrescription(response: any[]) {
    this.editPrescription.allDrugs = response[0];
    this.editPrescription.allFrequency = response[1];
    this.openModal('prescriptionModal');
  }

  private openMedicalBill() {
    let drugs = [];
    this.loadDrugs()
      .pipe(
        filter(response => response && response.length > 0),
        tap(response => {
          drugs = response;
          this._showMedicalBill = true;
        }),
        concatMap(() => this.medicalBillService.loadMedicalBillByPrescription(this.editPrescription.prescId)),
        delay(300)
      )
      .subscribe(response => {
        this.medicalBillData = response;
        this.medicalBillData.allDrugs = drugs;
        this.openModal('mbillModel');
      });
  }
  private openModal(modalId: string) {
    setTimeout(() => {
      this._modalId = modalId;
    }, 800);
  }
}
