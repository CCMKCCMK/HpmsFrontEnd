import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { InPatientRadiology } from 'app-hpms/app-in-patient-management/model/in-patient-radiology.map';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { InPatientRadiologyService } from '../services/in-patient-radiology.service';

@Component({
  selector: 'hpms-edit-in-patient-radiology',
  templateUrl: './edit-in-patient-radiology.component.html',
  styleUrls: ['./edit-in-patient-radiology.component.scss'],
  providers: [InPatientRadiologyService]
})
export class EditInPatientRadiologyComponent implements OnInit, AfterViewInit {
  @Input() bookingId: number;
  @Input() patientId: number;
  data: InPatientRadiology = <InPatientRadiology>{};
  selectedDoctorValue: string;
  selectedReportDate: any;
  formGroup: UntypedFormGroup;
  htmlString: string;
  displayEditor = false;

  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();

  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private inPatientRadiologyService: InPatientRadiologyService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.displayEditor = true;
    }, 500);
  }
  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedReportDate = this.data.reportdate ? new Date(this.data.reportdate) : undefined;
    this.formGroup.controls['patientid'].setValue(this?.patientId);
    this.formGroup.controls['reportname'].setValue(this.data?.reportname);
    this.htmlString = this.data?.findings;
    this.formGroup.controls['findings'].setValue(this.data?.findings);
    this.formGroup.controls['reportdate'].setValue(this.data?.reportdate);
    this.formGroup.controls['isavailable'].setValue(this.data?.isavailable);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientRadiologyMapForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onHtmlOutput($event) {
    if ($event) {
      this.formGroup.controls['findings'].setValue($event);
    }
  }
  reportDateOnChange($event) {
    this.selectedReportDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['reportdate'].setValue($event);
    }
  }
  onSubmit(data: InPatientRadiology) {
    data.iprid = this.data?.iprid || 0;
    data.patientid = this.patientId;
    data.bookingid = this.bookingId;
    if (!this.formGroup.valid) {
      return;
    }
    this.inPatientRadiologyService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.iprid > 0) {
      this.editDataForm();
    }
  }
}
