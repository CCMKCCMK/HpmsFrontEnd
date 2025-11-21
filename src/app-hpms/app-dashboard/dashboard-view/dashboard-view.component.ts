import { Component, OnInit } from '@angular/core';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { HelperService } from '@shared/services/helper.service';
import { PermissionService } from 'app-hpms/services/permission.service';
import { forkJoin, of } from 'rxjs';
import { ApplicationDashboardDetail } from '../model/application-dashboard-detail';
import { ApplicationDashboardWidget } from '../model/application-dashboard-widget';
import { DashboardService } from '../services/dashboard.service';
import { WidgetTable } from '../model/widget-table';

@Component({
  selector: 'hpms-dashboard-view',
  templateUrl: './dashboard-view.component.html',
  styleUrls: ['./dashboard-view.component.scss']
})
export class DashboardViewComponent implements OnInit {
  availableBedInfo: ApplicationDashboardWidget;
  scheduledSurgeyInfo: ApplicationDashboardWidget;
  filterDate: string;
  private expiredMedicineInfos: ApplicationDashboardDetail[] = [];
  private newAdmissionsInfos: ApplicationDashboardDetail[] = [];
  private mtpInfos: ApplicationDashboardDetail[] = [];
  private _loadWidgets = false;
  private medicalBillInfo: ApplicationDashboardDetail[] = [];
  private labBillInfo: ApplicationDashboardDetail[] = [];
  private inPatientInfo: ApplicationDashboardDetail[] = [];
  private outPatientInfo: ApplicationDashboardDetail[] = [];
  private columnDefinition = [
    { name: 'rowId', displayName: 'No' },
    { name: 'name', displayName: 'Name' },
    { name: 'description', displayName: 'Description' }
  ];
  constructor(
    private dashboardService: DashboardService,
    private helperService: HelperService,
    private permissionService: PermissionService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}

  get getWidth(): any {
    return this.helperService.getWidth;
  }
  get loadDashBoard(): boolean {
    return this._loadWidgets;
  }
  get isDoctor(): boolean {
    return !this.isSpecialUser && this.permissionService.isDoctor;
  }
  get isAdmin(): boolean {
    return !this.isSpecialUser && this.permissionService.isAdmin;
  }

  get isPatient(): boolean {
    return !this.isSpecialUser && this.permissionService.isPatient;
  }
  get isNurseOrReceiption(): boolean {
    return !this.isSpecialUser && (this.permissionService.isStaffNurse || this.permissionService.isReception);
  }
  get isSpecialUser(): boolean {
    return this.helperService.isSpecialUser;
  }
  get expiredMedicineList(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.expiredMedicineInfos
    };
  }

  get newAdmissionList(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.newAdmissionsInfos
    };
  }

  get mtpInfoList(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.mtpInfos
    };
  }
  get inPatientInfoTable(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.inPatientInfo
    };
  }

  get outPatientInfoTable(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.outPatientInfo
    };
  }

  get labBillInfoTable(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.labBillInfo
    };
  }

  get medicalBillInfoTable(): WidgetTable {
    return {
      columnDefinition: this.columnDefinition,
      data: this.medicalBillInfo
    };
  }
  ngOnInit(): void {
    this.filterDate = this.dateFieldHelperService.formatDateValueToEst(new Date(), 'MM-DD-yyyy');
    this.loadDashboardWidget();
  }
  dateFilterChange($event) {
    this.filterDate = this.dateFieldHelperService.formatDateValueToEst($event, 'MM-DD-yyyy');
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
    forkJoin(dashboardApis).subscribe(responseArray => {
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
