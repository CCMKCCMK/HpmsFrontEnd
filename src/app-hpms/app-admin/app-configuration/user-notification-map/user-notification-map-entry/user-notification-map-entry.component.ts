import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { UserNotificationMap } from '../model/user-notification-map.model';
import { UserNotificationMapService } from '../services/user-notification-map.service';
import { NotificationConfigService } from '../../notification-config/services/notification-config.service';
import { forkJoin } from 'rxjs';
import { DoctorRegistration } from 'app-hpms/app-admin/admin/user-registration/DoctorRegistration';
import { NotificationConfig } from '../../notification-config/model/notification-config.model';
import { Extension } from '@shared/extensions/extension';

@Component({
  selector: 'hpms-user-notification-map-entry',
  templateUrl: './user-notification-map-entry.component.html',
  styleUrls: ['./user-notification-map-entry.component.scss'],
  providers: [UserNotificationMapService, NotificationConfigService]
})
export class UserNotificationMapEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: UserNotificationMap = <UserNotificationMap>{};
  selectedUserId: string;
  selectedNotificationId: number;
  applicationUsers: DoctorRegistration[] = [];
  allNotifications: NotificationConfig[] = [];
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private userNotificationMapService: UserNotificationMapService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.configSettings);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedUserId = this.data?.loginEmailId;
    this.selectedNotificationId = this.data?.ncid;
    this.formGroup.controls['loginEmailId'].setValue(this.selectedUserId);
    this.formGroup.controls['ncid'].setValue(this.selectedNotificationId);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getUserNotificationMapForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: UserNotificationMap) {
    if (this.data && this.data.mapid > 0) {
      data.mapid = this.data.mapid;
    }
    if (!this.formGroup.valid || !this.isValidForm) {
      return;
    }
    this.userNotificationMapService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    forkJoin([this.userNotificationMapService.applicationUsers, this.userNotificationMapService.allNotifications]).subscribe(responses => {
      if (responses && responses.length > 0) {
        this.applicationUsers = Extension.isValidObject(responses[0]) ? responses[0] : undefined;
        this.allNotifications = Extension.isValidObject(responses[1]) ? responses[1] : undefined;
      }
    });
    if (this.data && this.data.mapid > 0) {
      this.editDataForm();
    }
  }
  private get isValidForm(): boolean {
    if (this.formGroup.controls['loginEmailId'].value === '') {
      this.formGroup.controls['loginEmailId'].setErrors({ incorrect: true });
      return false;
    }
    if (this.formGroup.controls['ncid'].value === '-1') {
      this.formGroup.controls['ncid'].setErrors({ incorrect: true });
      return false;
    }
    return true;
  }
}
