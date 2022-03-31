import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { InPatientLaboratoryMap } from 'app-hpms/app-in-patient-management/model/in-patient-laboratory-map.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { InPatientLaboratoryMapService } from '../services/in-patient-laboratory-map.service';
@Component({
  selector: 'hpms-edit-in-patient-laboratory-map',
  templateUrl: './edit-in-patient-laboratory-map.component.html',
  styleUrls: ['./edit-in-patient-laboratory-map.component.scss'],
  providers: [InPatientLaboratoryMapService]
})
export class EditInPatientLaboratoryMapComponent implements OnInit {
  @Input() patientId: number;
  data: InPatientLaboratoryMap = <InPatientLaboratoryMap>{};
  selectedDoctorValue: string;
  selectedReportDate: any;
  formGroup: FormGroup;
  htmlString: string;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();

  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private inPatientLaboratoryMapService: InPatientLaboratoryMapService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.manageInPatient);
  }
  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedReportDate = this.data.reportdate ? new Date(this.data.reportdate) : undefined;
    this.formGroup.controls['patientid'].setValue(this?.patientId);
    this.formGroup.controls['testname'].setValue(this.data?.testname);
    this.htmlString = this.data?.findings;
    this.formGroup.controls['findings'].setValue(this.data?.findings);
    this.formGroup.controls['reportdate'].setValue(this.data?.reportdate);
    this.formGroup.controls['isavailable'].setValue(this.data?.isavailable);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientLabMapForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  reportDateOnChange($event) {
    this.selectedReportDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['reportdate'].setValue($event);
    }
  }

  onHtmlOutput($event) {
    if ($event) {
      this.formGroup.controls['findings'].setValue($event);
    }
  }
  onSubmit(data: InPatientLaboratoryMap) {
    data.iprid = this.data?.iprid || 0;
    data.patientid = this.patientId;
    if (!this.formGroup.valid) {
      return;
    }
    this.inPatientLaboratoryMapService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.iprid > 0) {
      this.editDataForm();
    }
  }
}
