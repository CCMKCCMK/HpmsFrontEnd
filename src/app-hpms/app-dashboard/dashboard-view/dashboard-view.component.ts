import { Component, OnInit } from '@angular/core';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { HelperService } from '@shared/services/helper.service';
import { PermissionService } from 'app-hpms/services/permission.service';
import { forkJoin, of } from 'rxjs';
import { ApplicationDashboardDetail } from '../model/application-dashboard-detail';
import { ApplicationDashboardWidget } from '../model/application-dashboard-widget';
import { DashboardService } from '../services/dashboard.service';

@Component({
  selector: 'hpms-dashboard-view',
  templateUrl: './dashboard-view.component.html',
  styleUrls: ['./dashboard-view.component.scss']
})
export class DashboardViewComponent implements OnInit {
  inPatientInfo: ApplicationDashboardWidget;
  outPatientInfo: ApplicationDashboardWidget;
  availableBedInfo: ApplicationDashboardWidget;
  medicalBillInfo: ApplicationDashboardWidget;
  labBillInfo: ApplicationDashboardWidget;
  scheduledSurgeyInfo: ApplicationDashboardWidget;
  filterDate: string;
  private expiredMedicineInfos: ApplicationDashboardDetail[] = [];
  private newAdmissionsInfos: ApplicationDashboardDetail[] = [];
  private mtpInfos: ApplicationDashboardDetail[] = [];
  private _loadWidgets = false;
  constructor(
    private dashboardService: DashboardService,
    private helperService: HelperService,
    private permissionService: PermissionService,
    private fieldHelperService: FieldHelperService
  ) {}

  get getWidth(): any {
    return this.helperService.getWidth;
  }
  get loadDashBoard(): boolean {
    return this._loadWidgets;
  }
  get isDoctor(): boolean {
    return this.permissionService.isDoctor;
  }
  get isAdmin(): boolean {
    return this.permissionService.isAdmin;
  }
  get isStaffNurse(): boolean {
    return this.permissionService.isStaffNurse;
  }
  get isPatient(): boolean {
    return this.permissionService.isPatient;
  }
  get isSpecialUser(): boolean {
    return this.helperService.isSpecialUser;
  }
  get expiredMedicineList(): string[] {
    if (!this.expiredMedicineInfos.hasOwnProperty('length') || this.expiredMedicineInfos?.length <= 0) {
      return [];
    }
    const expiredMedicines = [];
    this.expiredMedicineInfos.forEach(item => {
      expiredMedicines.push(`${item.name} ${item.description}`);
    });
    return expiredMedicines;
  }

  get newAdmissionList(): string[] {
    if (!this.newAdmissionsInfos.hasOwnProperty('length') || this.newAdmissionsInfos?.length <= 0) {
      return [];
    }
    const newAdmissionList = [];
    this.newAdmissionsInfos.forEach(item => {
      newAdmissionList.push(`${item.name} ${item.description}`);
    });
    return newAdmissionList;
  }

  get mtpInfoList(): string[] {
    if (!this.mtpInfos.hasOwnProperty('length') || this.mtpInfos?.length <= 0) {
      return [];
    }
    const newAdmissionList = [];
    this.mtpInfos.forEach(item => {
      newAdmissionList.push(`${item.name} ${item.description}`);
    });
    return newAdmissionList;
  }
  ngOnInit(): void {
    this.filterDate = this.fieldHelperService.formatDateValue(new Date());
    this.loadDashboardWidget();
  }
  dateFilterChange($event) {
    this.filterDate = this.fieldHelperService.formatDateValue($event);
    this.loadDashboardWidget();
  }
  private loadDashboardWidget() {
    this._loadWidgets = false;
    let dashboardApis = [
      this.dashboardService.getInPatientInfo(this.filterDate),
      this.dashboardService.getOutPatientInfo(this.filterDate),
      this.dashboardService.getAvailableBedInfo(),
      this.dashboardService.getLabBillingInfo(this.filterDate),
      this.dashboardService.getMedicalBillingInfo(this.filterDate),
      this.dashboardService.getScheduledSurgeyInfo(this.filterDate)
    ];
    if (this.isPatient) {
      dashboardApis = [
        of(<ApplicationDashboardWidget>{}),
        of(<ApplicationDashboardWidget>{}),
        of(<ApplicationDashboardWidget>{}),
        this.dashboardService.getLabBillingInfo(this.filterDate),
        this.dashboardService.getMedicalBillingInfo(this.filterDate),
        of(<ApplicationDashboardWidget>{})
      ];
    }
    forkJoin([
      this.dashboardService.getInPatientInfo(this.filterDate),
      this.dashboardService.getOutPatientInfo(this.filterDate),
      this.dashboardService.getAvailableBedInfo(),
      this.dashboardService.getLabBillingInfo(this.filterDate),
      this.dashboardService.getMedicalBillingInfo(this.filterDate),
      this.dashboardService.getScheduledSurgeyInfo(this.filterDate)
    ]).subscribe(responseArray => {
      this.inPatientInfo = responseArray[0];
      this.outPatientInfo = responseArray[1];
      this.availableBedInfo = responseArray[2];
      this.labBillInfo = responseArray[3];
      this.medicalBillInfo = responseArray[4];
      this.scheduledSurgeyInfo = responseArray[5];
      this.initListWidgets();
    });
  }
  private initListWidgets() {
    if (this.isDoctor || this.isAdmin) {
      this._loadWidgets = true;
      return;
    }
    const expiryMedicineApi = this.isDoctor ? of([]) : this.dashboardService.getExpiredMedicineInfo(this.filterDate);
    forkJoin([
      this.dashboardService.getNewAdmissionsInfo(this.filterDate),
      expiryMedicineApi,
      this.dashboardService.getMtpInfo(this.filterDate)
    ]).subscribe(responseArray => {
      this.newAdmissionsInfos = responseArray[0];
      this.expiredMedicineInfos = responseArray[1];
      this.mtpInfos = responseArray[2];
      this._loadWidgets = true;
    });
  }
}
