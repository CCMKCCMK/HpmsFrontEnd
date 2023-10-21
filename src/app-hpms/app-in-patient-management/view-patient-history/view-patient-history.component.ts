import { Extension } from '@shared/extensions/extension';
import { Component, OnInit, Input } from '@angular/core';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { DoctorsPrescription } from '../prescription-management/view-prescriptions/prescription/model/doctor-prescription';
import { PrescriptionService } from '../prescription-management/view-prescriptions/services/prescription.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PrescriptionPrintHelperService } from '../prescription-management/view-prescriptions/services/prescription-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'hpms-view-patient-history',
  templateUrl: './view-patient-history.component.html',
  styleUrls: ['./view-patient-history.component.scss'],
  providers: [PrescriptionService, PrescriptionPrintHelperService]
})
export class ViewPatientHistoryComponent extends BaseFields implements OnInit {
  allPrescriptionDetails: DoctorsPrescription[] = [];
  patientName = '';
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.patientid;
  contextMenuItems = [];
  patientId: number;
  // @Input() set dataSource(value: any) {
  //   this.allPrescriptionDetails = [];
  //   this.patientId = value;
  //   //this.ngOnInit();
  // }
  constructor(
    private prescriptionService: PrescriptionService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private prescriptionPrintHelperService: PrescriptionPrintHelperService,
    private activatedRoute: ActivatedRoute
  ) {
    super();
  }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe(x => {
      debugger;
      this.patientId = x['patientId'];
      if (this.patientId > 0) {
        this.contextMenuItems = this.hpmsContextMenuService.PatientHistory;
        this.defineGridConfig();
        if (this.queryFilter && this.patientId) {
          this.prescriptionService.loadAllPrescriptions(this.queryFilter, this.patientId).subscribe(response => {
            if (response) {
              this.allPrescriptionDetails = Extension.isValidObject(response) ? response : [];
              if (this.allPrescriptionDetails && this.allPrescriptionDetails.length > 0) {
                this.patientName = this.allPrescriptionDetails[0].patientName;
              }
            }
          });
        }
      }
    });
  }
  onGridRowSelect($event) {
    if (!$event.action) {
      return;
    }
    this.actionType = $event.action;
    const prescriptionData = $event.data as DoctorsPrescription;
    this.onPrint(prescriptionData);
  }
  get hasNoData() {
    return !this.allPrescriptionDetails || this.allPrescriptionDetails.length === 0;
  }
  private onPrint(prescriptionData: DoctorsPrescription) {
    this.prescriptionService.loadPrescriptionDetailsById(prescriptionData.prescId).subscribe(details => {
      prescriptionData.doctorsPrescriptionDetails = details;
      this.prescriptionPrintHelperService.print(prescriptionData, PrintAction.open);
    });
  }
  private defineGridConfig() {
    this.prescriptionService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
