import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { NotificationConfigService } from '../services/notification-config.service';
import { NotificationConfig } from '../model/notification-config.model';
import { AllowedNotifications } from '../constants/allowed-notifications.enum';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';

@Component({
  selector: 'hpms-notification-entry',
  templateUrl: './notification-entry.component.html',
  styleUrls: ['./notification-entry.component.scss'],
  providers: [NotificationConfigService]
})
export class NotificationEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: NotificationConfig = <NotificationConfig>{};
  notificationNames: string[] = [
    AllowedNotifications.NotifyDischargeBill,
    AllowedNotifications.NotifyIntrimBill,
    AllowedNotifications.NotifyNewMedicinesToPharmacy,
    AllowedNotifications.NotifyPharmacyBillDetails,
    AllowedNotifications.NotifyStockUpdate,
    AllowedNotifications.PatientBookingQueue,
    AllowedNotifications.PatientBookingToDoctor,
    AllowedNotifications.PrescriptionToPharmacy
  ];
  selectedNotification: string = '';
  isenabled: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private schedulerConfigService: NotificationConfigService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.configSettings);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  onNotificationNameChange() {}
  editDataForm() {
    this.selectedNotification = this.data?.notificationname;
    this.formGroup.controls['notificationname'].setValue(this.data?.notificationname);
    this.formGroup.controls['notes'].setValue(this.data?.notes);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getNotificationConfigForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: NotificationConfig) {
    if (this.data && this.data.ncid > 0) {
      data.ncid = this.data.ncid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.schedulerConfigService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data && this.data.ncid > 0) {
      this.editDataForm();
    }
  }
}
