import { Component, Input, OnInit } from '@angular/core';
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
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PrescriptionPrintHelperService } from './services/prescription-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HelperService } from '@shared/services/helper.service';
import { PermissionService } from 'app-hpms/services/permission.service';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { MedicalBilling } from 'app-hpms/app-billing/view-medical-bills/model/medical-billing';
import { MedicalBillService } from 'app-hpms/app-billing/view-medical-bills/services/medical-bill.service';
import { PatientAppointmentDetailService } from 'app-hpms/app-in-patient-management/patient-management/patient-appointment-detail.service';
import { Router } from '@angular/router';
import { DrugFrequency } from 'app-hpms/app-billing/model/drug-frequency.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-view-prescriptions',
  templateUrl: './view-prescriptions.component.html',
  styleUrls: ['./view-prescriptions.component.scss'],
  providers: [PrescriptionService, MedicalBillService, PrescriptionPrintHelperService]
})
export class ViewPrescriptionsComponent extends BaseFields implements OnInit {
  @Input() fromBooking: boolean = false;
  @Input() patientName: string;
  @Input() doctorName: string;
  @Input() set patientId(value: number) {
    if (value) {
      this._patientId = value;
      this.queryFilterAttribute = QueryFilterAttribute.patientid;
      this.filterValue = value.toString();
      this.loadDefaults();
    }
  }
  allPrescriptionDetails: DoctorsPrescription[] = [];
  editPrescription: DoctorsPrescription = <DoctorsPrescription>{};
  contextMenuItems = [];
  drug: Drugs = <Drugs>{};
  frequency: DrugFrequency = <DrugFrequency>{};
  medicalBillData: MedicalBilling = <MedicalBilling>{};
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  private _showMedicalBill = false;
  private _showPrescriptionModal = false;
  private _modalId = '';
  private _patientId: number;

  constructor(
    private prescriptionService: PrescriptionService,
    private confirmDialogService: ConfirmDialogService,
    private prescriptionPrintHelperService: PrescriptionPrintHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private medicalBillService: MedicalBillService,
    private helperService: HelperService,
    private permisssionService: PermissionService,
    private router: Router,
    private patientAppointmentDetailService: PatientAppointmentDetailService
  ) {
    super();
  }

  ngOnInit() {
    if (this.fromBooking) {
      return;
    }
    this.loadDefaults();
  }
  searchClick($event: { id: QueryFilterAttribute; value: any }) {
    this.queryFilterAttribute = $event.id;
    this.filterValue = $event.value;
    this.loadPrescription();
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
          this.loadPrescription();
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
  loadPrescription() {
    this.allPrescriptionDetails = [];
    this.prescriptionService.loadAllPrescriptions(this.queryFilterAttribute, this.filterValue).subscribe(req => {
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
      .subscribe(() => (this._showPrescriptionModal = this.fromBooking));
  }
  openNewDrugFrequency() {
    this._modalId = '';
    this.openModal('frequencyModal');
  }

  get showMedicalBill() {
    return this._showMedicalBill;
  }
  get showPrescriptionModal() {
    return this._showPrescriptionModal;
  }
  get modalId() {
    return this._modalId;
  }
  get patientId(): number {
    return this._patientId;
  }
  onModalClose($event) {
    this._modalId = '';
    this._showMedicalBill = false;
    this._showPrescriptionModal = false;
    if ($event?.id === 'prescriptionModal') {
      this.loadPrescription();
    }
  }
  get prescriptionData() {
    return this.editPrescription;
  }
  private loadPrescriptionDetailById() {
    return this.prescriptionService.loadPrescriptionDetailsById(this.editPrescription?.prescId);
  }
  private loadDefaults() {
    if (this.fromBooking) {
      this.queryFilterAttribute = QueryFilterAttribute.patientid;
      this.filterValue = this.patientId;
    }
    const hist = !this.helperService?.appGeneralSettings?.hasPharmacy || this.permisssionService.isPatient;
    this.contextMenuItems = hist ? this.hpmsContextMenuService.PatientHistory.splice(0, 1) : this.hpmsContextMenuService.PatientHistory;
    this.searchList = PrescriptionSearch;
    this.defineGridConfig();
    this.loadPrescription();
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
    this.patientAppointmentDetailService.doctorsPrescription = this.editPrescription;
    if (!this.fromBooking) {
      this.helperService.redirectToRouteWithParam([
        GlobalConstant.hpmsLayout + '/patientHome/prescription',
        this.editPrescription?.bookingid || 0
      ]);
    }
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
