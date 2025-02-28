import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { OnGoingCriticalTreatments } from 'app-hpms/app-in-patient-management/model/on-going-critical-treatments.model';
import { OnGoingCriticalTreatmentsService } from 'app-hpms/app-in-patient-management/Services/on-going-critical-treatments.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-edit-on-going-critical-treatments',
  templateUrl: './edit-on-going-critical-treatments.component.html',
  styleUrls: ['./edit-on-going-critical-treatments.component.scss']
})
export class EditOnGoingCriticalTreatmentsComponent implements OnInit {
  formGroup: UntypedFormGroup;
  isActive = true;
  data: OnGoingCriticalTreatments = <OnGoingCriticalTreatments>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private onGoingCriticalTreatmentsService: OnGoingCriticalTreatmentsService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.critialIllness);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.isActive = this.data?.isActive;
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['description'].setValue(this.data?.description);
    this.formGroup.controls['isActive'].setValue(this.data?.isActive);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getOnGoingTreatment();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: OnGoingCriticalTreatments) {
    if (this.data?.id > 0) {
      data.id = this.data.id;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.onGoingCriticalTreatmentsService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
}
