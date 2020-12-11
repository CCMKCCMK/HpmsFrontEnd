import { Extension } from '@shared/extensions/extension';
import { Component, OnInit, Input } from '@angular/core';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PdfHelperService } from '../htmlt-pdf/pdf-helper.service';
import { DoctorsPrescription } from '../hospital-prescription-management/view-prescriptions/prescription/model/doctor-prescription';
import { PrescriptionService } from '../hospital-prescription-management/view-prescriptions/services/prescription.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-view-patient-history',
  templateUrl: './view-patient-history.component.html',
  styleUrls: ['./view-patient-history.component.scss'],
  providers: [PrescriptionService]
})
export class ViewPatientHistoryComponent extends BaseFields implements OnInit {
  allPrescriptionDetails: DoctorsPrescription[] = [];
  patientName = '';
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.patientid;
  contextMenuItems = [];
  patientId: number;
  @Input() set dataSource(value: any) {
    this.allPrescriptionDetails = [];
    this.patientId = value;
    this.ngOnInit();
  }
  constructor(
    private prescriptionService: PrescriptionService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private pdfHelperService: PdfHelperService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.PatientHistory;
    this.defineGridConfig();
    if (this.queryFilter && this.patientId) {
      this.prescriptionService.loadAllPrescriptionsById(this.queryFilter, this.patientId).subscribe(response => {
        if (response) {
          this.allPrescriptionDetails = Extension.isValidObject(response) ? response : [];
          if (this.allPrescriptionDetails && this.allPrescriptionDetails.length > 0) {
            this.patientName = this.allPrescriptionDetails[0].patientName;
          }
        }
      });
    }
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
    this.pdfHelperService.openPrescription(prescriptionData.prescId).subscribe();
  }
  private defineGridConfig() {
    this.prescriptionService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
