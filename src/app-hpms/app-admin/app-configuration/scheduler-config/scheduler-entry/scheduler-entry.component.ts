import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { SchedulerConfigService } from '../services/scheduler-config.service';
import { SchedulerConfig } from '../model/scheduler-config.model';

@Component({
  selector: 'hpms-scheduler-entry',
  templateUrl: './scheduler-entry.component.html',
  styleUrls: ['./scheduler-entry.component.scss'],
  providers: [SchedulerConfigService]
})
export class SchedulerEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: SchedulerConfig = <SchedulerConfig>{};
  isenabled: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private schedulerConfigService: SchedulerConfigService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.configSettings);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['schedulername'].setValue(this.data?.schedulername);
    this.formGroup.controls['tomailid'].setValue(this.data?.tomailid);
    this.formGroup.controls['ccmailid'].setValue(this.data?.ccmailid);
    this.formGroup.controls['bccmailid'].setValue(this.data?.bccmailid);
    this.formGroup.controls['mailsubject'].setValue(this.data?.mailsubject);
    this.isenabled = this.data?.isenabled;
    this.formGroup.controls['isenabled'].setValue(this.isenabled);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getSchedulerConfigForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: SchedulerConfig) {
    if (this.data && this.data.shid > 0) {
      data.shid = this.data.shid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.schedulerConfigService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data && this.data.shid > 0) {
      this.editDataForm();
    }
  }
}
