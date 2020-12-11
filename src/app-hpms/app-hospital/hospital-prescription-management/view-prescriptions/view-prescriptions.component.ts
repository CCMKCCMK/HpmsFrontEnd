import { Component, OnInit, OnDestroy } from '@angular/core';
import { DoctorsPrescription } from './prescription/model/doctor-prescription';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DatePipe } from '@angular/common';
import { PrescriptionService } from './services/prescription.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PrescriptionConstants } from './constants/prescription-constants';
import { first, filter, map, delay, tap, concatMap } from 'rxjs/operators';
import { PrescriptionSearch } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { forkJoin } from 'rxjs';
import { Extension } from '@shared/extensions/extension';
import { DrugFrequency } from 'app-hpms/app-admin/prescription-management/model/drug-frequency.model';
import { PdfHelperService } from 'app-hpms/app-hospital/htmlt-pdf/pdf-helper.service';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { MedicalBilling } from 'app-hpms/app-hospital/view-medical-bills/model/medical-billing';
import { MedicalBillService } from 'app-hpms/app-hospital/view-medical-bills/services/medical-bill.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-view-prescriptions',
  templateUrl: './view-prescriptions.component.html',
  styleUrls: ['./view-prescriptions.component.scss'],
  providers: [DatePipe, PrescriptionService, MedicalBillService]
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
    private datePipe: DatePipe,
    private confirmDialogService: ConfirmDialogService,
    private pdfHelperService: PdfHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private medicalBillService: MedicalBillService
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
    this.editPrescription.isEdit = true;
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
      this.pdfHelperService.openPrescription(this.editPrescription.prescId).subscribe();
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
  openNewDrugDialog() {
    this._modalId = '';
    this.openModal('drugModel');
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
  private loadDefaults() {
    this.contextMenuItems = this.hpmsContextMenuService.PatientHistory;
    this.searchList = PrescriptionSearch;
    this.defineGridConfig();
    this.setCurrentDateFilter();
    this.loadPrescription(QueryFilterAttribute.createdDate);
  }
  onModalClose($event) {
    this._modalId = '';
    this._showMedicalBill = false;
    if ($event?.modalId === 'prescriptionModal') {
      this.setCurrentDateFilter();
      this.loadPrescription(QueryFilterAttribute.createdDate);
    }
  }
  setCurrentDateFilter() {
    this.filterValue = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
  }
  get prescriptionData() {
    return this.editPrescription;
  }
  private defineGridConfig() {
    this.prescriptionService.getGridSettings().subscribe(columnDefinition => {
      this.columnDefinition = columnDefinition;
    });
  }
  private loadDrugs() {
    return this.prescriptionService.loadAllDrugs();
  }
  private loadDrugFrequency() {
    return this.prescriptionService.getAllDrugFrequency();
  }
  private openNewPrescription(response: any[]) {
    this.editPrescription.allDrugs = response[0];
    this.editPrescription.allFrequency = response[1];
    setTimeout(() => {
      this.openModal('btnManulModalToggle');
    }, 200);
  }

  private openMedicalBill() {
    let drugs = [];
    this.loadDrugs()
      .pipe(
        filter(response => response),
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
        this.openModal('btnMBillModalToggle');
      });
  }
  private openModal(modalId: string) {
    setTimeout(() => {
      this._modalId = modalId;
    }, 300);
  }
}
