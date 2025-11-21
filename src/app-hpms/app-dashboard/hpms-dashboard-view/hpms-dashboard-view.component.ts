import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { ApplicationDashboardWidget, PatientCategoryResponse, RegisteredPatientsResponse } from '../model/application-dashboard-widget';
import { PatientBooking } from 'app-hpms/app-in-patient-management/patient-management/view-bookings/online-booking/models/patient-booking';
import { forkJoin } from 'rxjs';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PieChartConfig } from '@shared/app-chart/model/pie-chart-config.model';
import { ColumnChartConfig } from '@shared/app-chart/model/column-chart-config.model';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-hpms-dashboard-view',
  templateUrl: './hpms-dashboard-view.component.html',
  styleUrls: ['./hpms-dashboard-view.component.scss'],
  providers: [DashboardService]
})
export class HpmsDashboardViewComponent implements OnInit {
  patientCategoryResponse: PatientCategoryResponse[] = [];
  registeredPatientsResponse: RegisteredPatientsResponse[] = [];
  ogPatientCount: number;
  availableBedInfo: ApplicationDashboardWidget = <ApplicationDashboardWidget>{};
  inPatients: PatientBooking[] = [];
  outPatients: PatientBooking[] = [];
  filterDate: string;
  private _loadWidgets = false;
  private _patientCategoryChartConfig: PieChartConfig;
  private _registerPatientChartConfig: ColumnChartConfig;
  constructor(
    private helperService: HelperService,
    private dashboardService: DashboardService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}

  ngOnInit(): void {
    this.filterDate = this.dateFieldHelperService.formatDateValueToEst(new Date(), 'MM-DD-yyyy');
    this.loadDashboardWidget();
  }
  get loadWidgets(): boolean {
    return this._loadWidgets && !this.opOnlyFeature;
  }
  get opOnlyFeature(): boolean {
    return this.helperService.appGeneralSettings?.opOnlyFeature;
  }
  dateFilterChange($event) {
    this.filterDate = this.dateFieldHelperService.formatDateValueToEst($event, 'MM-DD-yyyy');
    this.loadDashboardWidget();
  }
  get hasPieChart(): boolean {
    return this.patientCategoryResponse?.length > 0;
  }
  get hasColumnChart(): boolean {
    return this.registeredPatientsResponse?.length > 0;
  }
  get patientCategoryChartConfig() {
    return this._patientCategoryChartConfig;
  }
  get registerPatientChartConfig() {
    return this._registerPatientChartConfig;
  }

  private loadDashboardWidget() {
    this._loadWidgets = false;
    let dashboardApis = [
      this.dashboardService.getInPatientInfo(this.filterDate),
      this.dashboardService.getOutPatientInfo(this.filterDate),
      this.dashboardService.getAvailableBedInfo(),
      this.dashboardService.getOgPatient(this.filterDate),
      this.dashboardService.getRegisteredPatients(),
      this.dashboardService.getPatientByCategory(this.filterDate)
    ];
    forkJoin(dashboardApis).subscribe(responseArray => {
      this.inPatients = responseArray[0];
      this.outPatients = responseArray[1];
      this.availableBedInfo = responseArray[2];
      this.ogPatientCount = responseArray[3];
      this.registeredPatientsResponse = responseArray[4];
      this.patientCategoryResponse = responseArray[5];
      this.initChart();
      this._loadWidgets = true;
    });
  }
  private initChart() {
    if (this.patientCategoryResponse?.length > 0) {
      const labels = this.patientCategoryResponse.map(x => x.categoryName);
      const series = this.patientCategoryResponse.map(x => x.count);
      this._patientCategoryChartConfig = { labels: labels, series: series };
    }
    if (this.registeredPatientsResponse?.length > 0) {
      const categories = this.registeredPatientsResponse.map(x => x.year);
      const data = this.registeredPatientsResponse.map(x => x.count);
      this._registerPatientChartConfig = {
        categories: categories,
        data: data,
        name: 'RegisteredPatient',
        titleText: 'Registered Patients By Year'
      };
    }
  }
}
